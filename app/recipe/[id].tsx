import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import RecipeDetailScreen from '../../screens/RecipeDetailScreen';

export default function RecipeDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <RecipeDetailScreen mealId={id} />;
}
