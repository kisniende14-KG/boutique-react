# Mini-boutique React

Application web de e-commerce permettant de parcourir un catalogue de produits, de filtrer par nom ou catégorie, et de gérer un panier d'achat interactif avec calcul automatique du total.

## Installation et lancement

```bash
npm install
npm run dev
```

## Comparaison entre l'atelier 1 (TypeScript natif) et l'atelier 2 (React)

### 1. Combien de fois écriviez-vous `afficherPanier()` ou `afficherCatalogue()` dans l'atelier 1 ? Et dans l'atelier 2 ?
* **Dans l'atelier 1 :** Il fallait appeler manuellement `afficherCatalogue()` et `afficherPanier()` après chaque action de l'utilisateur (au chargement de la page, lors de la saisie dans la recherche, au changement de catégorie, à l'ajout d'un produit et au retrait d'un produit — soit environ 5 à 6 fois).
* **Dans l'atelier 2 :** **0 fois.** Avec React, on ne déclenche jamais le réaffichage manuellement : on modifie uniquement l'état (`setPanier`, `setRecherche`, `setCategorie`), et React met automatiquement l'interface à jour.

### 2. Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?
* Les fichiers de logique métier pure et de données sont identiques : **`types.ts`**, **`catalogue.ts`**, **`panier.ts`** et **`outils.ts`**.
* **Pourquoi :** Ces fichiers ne manipulent pas l'affichage (pas de DOM ni de JSX). Ils ne contiennent que des structures de données et des fonctions pures (calcul du total, ajout/retrait d'un article, formatage du prix), qui sont totalement indépendantes de la bibliothèque utilisée pour l'interface.

### 3. Un avantage de React ressenti et une difficulté rencontrée
* **Avantage :** Le découpage en composants réutilisables (`Catalogue`, `Panier`, `BarreFiltres`, `CarteProduit`) rend le code beaucoup plus lisible et évite toute manipulation fastidieuse du DOM (`document.createElement`, `innerHTML`, etc.).
* **Difficulté :** Comprendre la circulation des données entre composants (faire descendre les données par les props et faire remonter les actions via des fonctions `onAjouter`, `onRetirer`), ainsi que le typage strict avec TypeScript.