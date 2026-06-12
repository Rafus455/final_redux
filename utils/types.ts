export interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
  strTags?: string;
  [key: string]: string | undefined; // strIngredient1..20, strMeasure1..20
}

export interface Ingredient {
  name: string;
  measure: string;
}
