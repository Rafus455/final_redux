import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { useAppSelector } from '../redux/hooks';
import { RecipeCard } from '../components/RecipeCard';
import { StateMessage } from '../components/StateMessage';
import { Meal } from '../utils/types';

export default function FavoritesScreen() {
  const router = useRouter();
  const favorites = useAppSelector((state) => state.favorites.items);

  function openDetail(meal: Meal) {
    router.push(`/recipe/${meal.idMeal}`);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mes favoris</Text>
        {favorites.length > 0 && (
          <Text style={styles.count}>
            {favorites.length} recette{favorites.length > 1 ? 's' : ''}
          </Text>
        )}
      </View>

      {favorites.length === 0 ? (
        <StateMessage
          icon="❤️"
          title="Aucun favori pour l'instant"
          subtitle="Recherchez des recettes et ajoutez-les à vos favoris en appuyant sur 🤍"
        />
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.idMeal}
          numColumns={2}
          renderItem={({ item }) => <RecipeCard meal={item} onPress={openDetail} />}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 12,
    paddingTop: 24,
    paddingBottom: 16,
  },
  title: {
    color: Colors.text,
    fontSize: 26,
    fontWeight: 'bold',
  },
  count: {
    color: Colors.muted,
    fontSize: 14,
  },
  list: {
    paddingBottom: 24,
  },
});
