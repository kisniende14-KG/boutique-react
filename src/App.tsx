import { useState } from "react";
import type { LignePanier, Produit } from "./types";
import { ajouterAuPanier, nombreArticles } from "./panier";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue";

export default function App() {
  // 1. Création de l'état du panier vide au départ
  const [panier, setPanier] = useState<LignePanier[]>([]);

  // 2. Fonction qui réagit au clic sur "Ajouter"
  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  return (
    <>
      {/* 3. Calcul dynamique du nombre d'articles */}
      <Entete nombreArticles={nombreArticles(panier)} />
      
      <main className="page">
        <section>
          {/* 5. Transmission de la fonction ajouter au Catalogue */}
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>
        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}