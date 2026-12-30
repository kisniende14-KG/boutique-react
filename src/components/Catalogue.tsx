import type { Produit } from "../types";
import { CarteProduit } from "./CarteProduit";
interface CatalogueProps {
  produits: Produit[];
  onAjouter: (produit: Produit) => void; // Ajout de la prop
}

export function Catalogue({ produits, onAjouter }: CatalogueProps) {
  return (
    <div className="catalogue">
      {produits.map((produit) => (
        <CarteProduit 
          key={produit.id} 
          produit={produit} 
          onAjouter={onAjouter} // Transmission à l'enfant
        />
      ))}
    </div>
  );
}