# CLAUDE.md

Ce fichier guide Claude (Claude Code) lorsqu'il travaille sur le dépôt RecetteBox.

## Vue d'ensemble

App mobile Expo + Redux Toolkit consommant l'API TheMealDB. Voir `README.md`
pour la description fonctionnelle complète et `AGENTS.md` pour les conventions
de code détaillées.

## Commandes utiles

- `npm run start` — démarre le serveur de développement Expo
- `npm run web` — lance la version web (utile pour debug rapide)
- `npx tsc --noEmit` — vérification des types

## Arborescence clé

- `app/(tabs)/index.tsx` → onglet Recherche
- `app/(tabs)/favorites.tsx` → onglet Favoris
- `app/recipe/[id].tsx` → détail d'une recette
- `redux/slices/recipesSlice.ts` → recherche + états loading/error
- `redux/slices/favoritesSlice.ts` → gestion des favoris
- `redux/store.ts` → configuration store + persistance AsyncStorage

## Quand tu modifies le state Redux

1. Modifier le slice concerné dans `redux/slices/`.
2. Mettre à jour les hooks typés si nécessaire (`redux/hooks.ts`).
3. Vérifier que `redux/store.ts` reste cohérent (persistance, hydratation).

## Style de code

- Composants fonctionnels + hooks uniquement.
- Pas de `any` sauf nécessité réelle, typer via `utils/types.ts`.
- Respecter la palette définie dans `constants/Colors.ts`.
