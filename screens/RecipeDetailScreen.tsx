import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius } from '../constants/Colors';
import { ENDPOINTS } from '../constants/Api';
import { useFavorite } from '../hooks/useFavorite';
import { getIngredients } from '../utils/getIngredients';
import { IngredientItem } from '../components/IngredientItem';
import { LoadingState, StateMessage } from '../components/StateMessage';
import { Meal } from '../utils/types';

interface RecipeDetailScreenProps {
  mealId: string;
}

export default function RecipeDetailScreen({ mealId }: RecipeDetailScreenProps) {
  const router = useRouter();
  const [meal, setMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { isFavorite, toggleFavorite } = useFavorite(meal);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(ENDPOINTS.lookup(mealId))
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        const found: Meal | undefined = data.meals?.[0];
        if (found) {
          setMeal(found);
        } else {
          setError('Recette introuvable.');
        }
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setError('Impossible de charger cette recette.');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [mealId]);

  if (loading) return <LoadingState />;
  if (error || !meal) return <StateMessage icon="⚠️" title="Erreur" subtitle={error ?? 'Recette introuvable.'} />;

  const ingredients = getIngredients(meal);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>

      <Image source={{ uri: meal.strMealThumb }} style={styles.heroImage} />

      <View style={styles.metaBlock}>
        {meal.strCategory ? (
          <View style={styles.categoryTag}>
            <Text style={styles.categoryText}>{meal.strCategory}</Text>
          </View>
        ) : null}

        <Text style={styles.title}>{meal.strMeal}</Text>
        <Text style={styles.area}>📍 {meal.strArea || 'International'}</Text>

        {meal.strTags ? (
          <Text style={styles.tags}>
            🏷️ {meal.strTags.split(',').map((t) => t.trim()).join(' · ')}
          </Text>
        ) : null}

        <Pressable
          style={[styles.favButton, isFavorite && styles.favButtonActive]}
          onPress={toggleFavorite}
        >
          <Text style={styles.favButtonText}>
            {isFavorite ? '❤️ Retirer des favoris' : '🤍 Ajouter aux favoris'}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.sectionHeading}>Ingrédients ({ingredients.length})</Text>
      <View style={styles.ingredientsGrid}>
        {ingredients.map((ing) => (
          <IngredientItem key={ing.name} name={ing.name} measure={ing.measure} />
        ))}
      </View>

      <Text style={styles.sectionHeading}>Préparation</Text>
      <View style={styles.instructionsBox}>
        <Text style={styles.instructionsText}>
          {meal.strInstructions || 'Aucune instruction disponible.'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    padding: 16,
    paddingBottom: 48,
  },
  backButton: {
    paddingVertical: 8,
    marginBottom: 12,
  },
  backText: {
    color: Colors.muted,
    fontSize: 14,
  },
  heroImage: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: Radius.md,
    marginBottom: 16,
  },
  metaBlock: {
    gap: 10,
    marginBottom: 28,
  },
  categoryTag: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,193,59,0.12)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: Radius.pill,
  },
  categoryText: {
    color: Colors.accent2,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  title: {
    color: Colors.text,
    fontSize: 24,
    fontWeight: 'bold',
  },
  area: {
    color: Colors.muted,
    fontSize: 14,
  },
  tags: {
    color: Colors.muted,
    fontSize: 13,
  },
  favButton: {
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingVertical: 11,
    paddingHorizontal: 22,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  favButtonActive: {
    backgroundColor: 'rgba(255,107,53,0.12)',
    borderColor: Colors.accent,
  },
  favButtonText: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  sectionHeading: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  ingredientsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
    marginHorizontal: -5,
  },
  instructionsBox: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: 20,
  },
  instructionsText: {
    color: Colors.text,
    fontSize: 14,
    lineHeight: 24,
  },
});
