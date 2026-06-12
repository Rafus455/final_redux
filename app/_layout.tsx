import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { StatusBar } from 'expo-status-bar';
import { store, loadFavoritesFromStorage } from '../redux/store';
import { Colors } from '../constants/Colors';

export default function RootLayout() {
  useEffect(() => {
    // Restaure les favoris sauvegardés au lancement de l'app
    loadFavoritesFromStorage();
  }, []);

  return (
    <Provider store={store}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.bg },
          headerTintColor: Colors.text,
          contentStyle: { backgroundColor: Colors.bg },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="recipe/[id]"
          options={{ title: '', headerShown: false }}
        />
      </Stack>
    </Provider>
  );
}
