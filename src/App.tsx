import { useState } from "react";
import type { LignePanier, Produit } from "./types.ts";
import { ajouterAuPanier, retirerDuPanier, nombreArticles } from "./panier.ts";
import { Entete } from "./components/Entete.tsx";
import { BarreFiltres } from "./components/BarreFiltres.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { Panier } from "./components/Panier.tsx";
import { catalogue } from "./catalogue.ts";

export default function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState<string>("");
  const [categorie, setCategorie] = useState<string>("toutes");

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = catalogue.filter((p) => {
    const bonneCategorie = categorie === "toutes" || p.categorie === categorie;
    const bonNom = p.nom.toLowerCase().includes(texte);
    return bonneCategorie && bonNom;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
          <BarreFiltres
            recherche={recherche}
            categorie={categorie}
            onRechercheChange={setRecherche}
            onCategorieChange={setCategorie}
          />
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}