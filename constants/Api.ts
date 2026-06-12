export const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const ENDPOINTS = {
  search: (query: string) => `${API_BASE_URL}/search.php?s=${encodeURIComponent(query)}`,
  lookup: (id: string) => `${API_BASE_URL}/lookup.php?i=${id}`,
};

export const INGREDIENT_THUMB = (name: string) =>
  `https://www.themealdb.com/images/ingredients/${encodeURIComponent(name)}-Small.png`;
