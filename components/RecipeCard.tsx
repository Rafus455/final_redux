import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Colors, Radius } from '../constants/Colors';
import { Meal } from '../utils/types';
import { FavoriteButton } from './FavoriteButton';

interface RecipeCardProps {
  meal: Meal;
  onPress: (meal: Meal) => void;
}

export function RecipeCard({ meal, onPress }: RecipeCardProps) {
  return (
    <Pressable style={styles.card} onPress={() => onPress(meal)}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
        {meal.strCategory ? (
          <View style={styles.categoryTag}>
            <Text style={styles.categoryText}>{meal.strCategory}</Text>
          </View>
        ) : null}
        <FavoriteButton meal={meal} style={styles.favButton} />
      </View>

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {meal.strMeal}
        </Text>
        <Text style={styles.area}>📍 {meal.strArea || 'International'}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    flex: 1,
    margin: 4,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 1.4,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  categoryTag: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(0,0,0,0.65)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.pill,
  },
  categoryText: {
    color: Colors.accent2,
    fontSize: 9,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  favButton: {
    position: 'absolute',
    top: 6,
    right: 6,
  },
  body: {
    padding: 8,
  },
  title: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  area: {
    color: Colors.muted,
    fontSize: 11,
  },
});