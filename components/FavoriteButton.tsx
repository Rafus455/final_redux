import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useFavorite } from '../hooks/useFavorite';
import { Meal } from '../utils/types';

interface FavoriteButtonProps {
  meal: Meal;
  style?: StyleProp<ViewStyle>;
}

export function FavoriteButton({ meal, style }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorite(meal);

  return (
    <Pressable
      onPress={(e) => {
        // Empêche d'ouvrir le détail quand on est dans une carte cliquable
        e.stopPropagation?.();
        toggleFavorite();
      }}
      style={[styles.button, isFavorite && styles.buttonActive, style]}
      hitSlop={8}
    >
      <Text style={styles.icon}>{isFavorite ? '❤️' : '🤍'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonActive: {
    backgroundColor: 'rgba(255,107,53,0.25)',
  },
  icon: {
    fontSize: 16,
  },
});
