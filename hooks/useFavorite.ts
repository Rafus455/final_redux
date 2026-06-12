import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { addFavorite, removeFavorite } from '../redux/slices/favoritesSlice';
import { Meal } from '../utils/types';

// Hook réutilisable : sait si une recette est en favoris et permet de la basculer
export function useFavorite(meal: Meal | null | undefined) {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites.items);

  const isFavorite = !!meal && favorites.some((m) => m.idMeal === meal.idMeal);

  function toggleFavorite() {
    if (!meal) return;
    if (isFavorite) {
      dispatch(removeFavorite(meal.idMeal));
    } else {
      dispatch(addFavorite(meal));
    }
  }

  return { isFavorite, toggleFavorite };
}
