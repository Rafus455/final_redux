import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useAppSelector } from '../../redux/hooks';
import { Colors } from '../../constants/Colors';

export default function TabsLayout() {
  const favCount = useAppSelector((state) => state.favorites.items.length);

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: Colors.bg },
        headerTintColor: Colors.text,
        headerShadowVisible: false,
        tabBarStyle: { backgroundColor: Colors.surface, borderTopColor: Colors.border },
        tabBarActiveTintColor: Colors.accent,
        tabBarInactiveTintColor: Colors.muted,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Recherche',
          headerTitle: 'RecetteBox',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 18, color }}>🔍</Text>,
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favoris',
          headerTitle: 'Mes favoris',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 18, color }}>❤️</Text>,
          tabBarBadge: favCount > 0 ? favCount : undefined,
        }}
      />
    </Tabs>
  );
}
