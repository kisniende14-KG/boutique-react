import type { Produit, Tri, LignePanier } from "./types.ts";
export function formatPrix(prix: number): string {
  return new Intl.NumberFormat("fr-SN", {
    style: "currency",
    currency: "XOF",
  }).format(prix);
}
export function trierProduits(produits: Produit[], tri: Tri): Produit[] {
  switch (tri) {
    case "prix-croissant":
      return produits.toSorted((a, b) => a.prix - b.prix);
    case "prix-decroissant":
      return produits.toSorted((a, b) => b.prix - a.prix);
    case "nom":
      return produits.toSorted((a, b) => a.nom.localeCompare(b.nom, "fr"));
    case "aucun":
      return produits;
  }
}

export function estTri(valeur: string): valeur is Tri {
  return ["aucun", "prix-croissant", "prix-decroissant", "nom"].includes(valeur);
}
// Transformer le panier en texte JSON
export function panierVersTexte(panier: LignePanier[]): string {
  const donnees = panier.map((ligne) => ({
    id: ligne.produit.id,
    quantite: ligne.quantite,
  }));

  return JSON.stringify(donnees);
}

// Transformer le texte JSON en panier
export function texteVersPanier(
  texte: string | null,
  catalogue: Produit[]
): LignePanier[] {

  if (!texte) return [];

  try {
    const donnees: unknown = JSON.parse(texte);

    if (!Array.isArray(donnees)) return [];

    const panier: LignePanier[] = [];

    for (const ligne of donnees) {
      if (typeof ligne !== "object" || ligne === null) continue;

      const element = ligne as Record<string, unknown>;

      const id = element.id;
      const quantite = element.quantite;

      if (
        typeof id !== "number" ||
        typeof quantite !== "number" ||
        !Number.isInteger(quantite) ||
        quantite <= 0
      ) continue;

      const produit = catalogue.find((p) => p.id === id);

      if (!produit || produit.stock <= 0) continue;

      panier.push({
        produit,
        quantite: Math.min(quantite, produit.stock),
      });
    }

    return panier;

  } catch {
    return [];
  }
}