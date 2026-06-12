# AGENTS.md

Instructions pour les agents IA (Claude Code, Copilot, etc.) travaillant sur ce projet.

## Contexte du projet

RecetteBox est une application Expo (React Native) + Redux Toolkit qui consomme
l'API gratuite TheMealDB pour rechercher des recettes, afficher leur détail et
gérer une liste de favoris persistée localement.

## Conventions

- **TypeScript** partout (`.ts` / `.tsx`), typage strict activé.
- **Redux Toolkit** : un slice par domaine fonctionnel (`favorites`, `recipes`).
  Ne pas écrire de reducers/actions à la main, toujours `createSlice`.
- **Expo Router** : chaque fichier dans `app/` correspond à une route.
  La logique métier des écrans vit dans `screens/`, les fichiers `app/*`
  restent de simples wrappers de routage.
- **Styles** : `StyleSheet.create`, couleurs et rayons centralisés dans
  `constants/Colors.ts` — ne pas hardcoder de couleurs ailleurs.
- **API** : toutes les URLs viennent de `constants/Api.ts`.

## Tests rapides avant de committer

```bash
npm run start -- --web   # vérifie que l'app se lance sans erreur
npx tsc --noEmit          # vérifie le typage
```

## Points d'attention

- Les favoris sont persistés via `AsyncStorage` (voir `redux/store.ts`).
  Toute modification du slice `favorites` doit rester sérialisable (pas de
  fonctions, Map, Set, etc. dans le state).
- Gérer systématiquement les 3 états d'un appel API : `loading`, `error`, `vide`.
