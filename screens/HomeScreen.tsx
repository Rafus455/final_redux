import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { searchRecipes } from '../redux/slices/recipesSlice';
import { SearchBar } from '../components/SearchBar';
import { RecipeCard } from '../components/RecipeCard';
import { StateMessage, LoadingState } from '../components/StateMessage';
import { Meal } from '../utils/types';

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { results, loading, error, query } = useAppSelector((state) => state.recipes);

  function handleSearch(text: string) {
    dispatch(searchRecipes(text));
  }

  function openDetail(meal: Meal) {
    router.push(`/recipe/${meal.idMeal}`);
  }

  const hasSearched = query !== '';

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>Trouve ta recette</Text>
        <SearchBar initialValue={query} loading={loading} onSearch={handleSearch} />
      </View>

      {loading && <LoadingState />}

      {!loading && error && (
        <StateMessage icon="⚠️" title="Erreur de chargement" subtitle={error} />
      )}

      {!loading && !error && hasSearched && results.length === 0 && (
        <StateMessage
          icon="🍽️"
          title="Aucun résultat"
          subtitle={`Aucune recette trouvée pour "${query}". Essayez un autre mot-clé.`}
        />
      )}

      {!loading && !error && !hasSearched && (
        <StateMessage
          icon="🔍"
          title="Lancez une recherche"
          subtitle="Entrez un ingrédient, un plat ou une cuisine pour commencer."
        />
      )}

      {!loading && !error && results.length > 0 && (
        <>
          <Text style={styles.resultsMeta}>
            {results.length} recette{results.length > 1 ? 's' : ''} pour « {query} »
          </Text>
          <FlatList
            data={results}
            keyExtractor={(item) => item.idMeal}
            numColumns={2}
            renderItem={({ item }) => <RecipeCard meal={item} onPress={openDetail} />}
            contentContainerStyle={styles.list}
          />
        </>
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
  hero: {
    paddingTop: 24,
    paddingBottom: 16,
    gap: 12,
  },
  eyebrow: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  title: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: Colors.muted,
    fontSize: 14,
    marginBottom: 4,
  },
  resultsMeta: {
    color: Colors.muted,
    fontSize: 13,
    marginBottom: 8,
  },
  list: {
    paddingBottom: 24,
  },
});
