import { Meal, Ingredient } from './types';

// TheMealDB renvoie les ingrédients sous forme de 20 champs
// strIngredient1..20 / strMeasure1..20. On les transforme en tableau exploitable.
export function getIngredients(meal: Meal): Ingredient[] {
  const list: Ingredient[] = [];

  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (name && name.trim().length > 0) {
      list.push({
        name: name.trim(),
        measure: measure?.trim() ?? '',
      });
    }
  }

  return list;
}
