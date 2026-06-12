import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Meal } from '../../utils/types';

interface FavoritesState {
  items: Meal[];
}

const initialState: FavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Meal>) => {
      const exists = state.items.some((m) => m.idMeal === action.payload.idMeal);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((m) => m.idMeal !== action.payload);
    },
    // Utilisé pour restaurer les favoris depuis AsyncStorage au démarrage
    hydrateFavorites: (state, action: PayloadAction<Meal[]>) => {
      state.items = action.payload;
    },
  },
});

export const { addFavorite, removeFavorite, hydrateFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
