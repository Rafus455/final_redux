import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ENDPOINTS } from '../../constants/Api';
import { Meal } from '../../utils/types';

interface RecipesState {
  results: Meal[];
  query: string;
  loading: boolean;
  error: string | null;
}

const initialState: RecipesState = {
  results: [],
  query: '',
  loading: false,
  error: null,
};

// Thunk asynchrone : appel à l'API REST TheMealDB
export const searchRecipes = createAsyncThunk<Meal[], string>(
  'recipes/search',
  async (query, { rejectWithValue }) => {
    try {
      const response = await fetch(ENDPOINTS.search(query));
      if (!response.ok) {
        throw new Error('Network error');
      }
      const data = await response.json();
      return data.meals ?? [];
    } catch (err) {
      return rejectWithValue('Impossible de charger les recettes. Vérifiez votre connexion.');
    }
  }
);

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    clearResults: (state) => {
      state.results = [];
      state.query = '';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchRecipes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchRecipes.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(searchRecipes.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? 'Une erreur est survenue.';
      });
  },
});

export const { setQuery, clearResults } = recipesSlice.actions;
export default recipesSlice.reducer;
