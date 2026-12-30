import type { LignePanier } from "../types.ts";
import { totalPanier } from "../panier.ts";
import { formatPrix } from "../outils.ts";

interface PanierProps {
  lignes: LignePanier[];
  onRetirer: (idProduit: number) => void;
}

export function Panier({ lignes, onRetirer }: PanierProps) {
  return (
    <aside className="panier">
      <h2>Mon panier</h2>

      {lignes.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <ul>
          {lignes.map((ligne) => (
            <li key={ligne.produit.id}>
              <span>
                {ligne.quantite} x {ligne.produit.nom} :{" "}
                {formatPrix(ligne.produit.prix * ligne.quantite)}
              </span>
              <button
                type="button"
                onClick={() => onRetirer(ligne.produit.id)}
              >
                Retirer
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="total">
        Total : <strong>{formatPrix(totalPanier(lignes))}</strong>
      </p>
    </aside>
  );
}