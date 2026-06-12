import { configureStore } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import favoritesReducer, { hydrateFavorites } from './slices/favoritesSlice';
import recipesReducer from './slices/recipesSlice';

const FAVORITES_STORAGE_KEY = '@recettebox/favorites';

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    recipes: recipesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// ── Persistance des favoris dans AsyncStorage ──────────────────────

// Au démarrage : on recharge les favoris sauvegardés
export async function loadFavoritesFromStorage() {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);
    if (raw) {
      const favorites = JSON.parse(raw);
      store.dispatch(hydrateFavorites(favorites));
    }
  } catch (err) {
    console.warn('Erreur lors du chargement des favoris :', err);
  }
}

// À chaque changement : on sauvegarde les favoris
let previousFavorites = store.getState().favorites.items;
store.subscribe(() => {
  const currentFavorites = store.getState().favorites.items;
  if (currentFavorites !== previousFavorites) {
    previousFavorites = currentFavorites;
    AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(currentFavorites)).catch((err) =>
      console.warn('Erreur lors de la sauvegarde des favoris :', err)
    );
  }
});
