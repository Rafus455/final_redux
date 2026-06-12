# RecetteBox 🍽️

Application mobile de recherche de recettes, développée avec **Expo (React Native)**,
**Expo Router** et **Redux Toolkit**, consommant l'API publique **TheMealDB**.

## Fonctionnalités

- 🔍 Recherche de recettes par mot-clé (API REST TheMealDB)
- 🗂️ Affichage en grille (carte image + catégorie + zone géographique)
- 📄 Écran de détail : ingrédients, quantités et instructions de préparation
- ❤️ Ajout / suppression de favoris
- 💾 Persistance des favoris avec AsyncStorage
- ⏳ Gestion des états de chargement, d'erreur et de résultat vide
- 🧭 Navigation par onglets (Recherche / Favoris) + écran de détail empilé

## Stack technique

| Domaine        | Outil                          |
| --------------- | ------------------------------ |
| Framework       | Expo (React Native)            |
| Navigation      | Expo Router                     |
| State management| Redux Toolkit + React-Redux     |
| Persistance     | @react-native-async-storage     |
| API             | TheMealDB (REST, gratuite)       |

## Structure du projet

```
app/                 → routes (Expo Router)
  (tabs)/            → navigation par onglets (Recherche, Favoris)
  recipe/[id].tsx    → écran de détail dynamique
components/          → composants UI réutilisables
constants/           → couleurs, tokens, config API
hooks/               → hooks personnalisés (useFavorite, useColorScheme)
redux/               → store, slices (favorites, recipes)
screens/             → logique des écrans (Home, Favorites, Detail)
utils/               → types et fonctions utilitaires
```

## Lancer le projet

```bash
npm install
npm run start
```

Puis ouvrez l'app avec Expo Go (scan du QR code) ou un émulateur Android/iOS.

## Architecture Redux

- **favoritesSlice** : liste des recettes favorites (`addFavorite`, `removeFavorite`, `hydrateFavorites`)
- **recipesSlice** : résultats de recherche, requête en cours, état de chargement et erreurs,
  via un thunk asynchrone `searchRecipes`

Les favoris sont automatiquement synchronisés avec `AsyncStorage` à chaque modification du store.
