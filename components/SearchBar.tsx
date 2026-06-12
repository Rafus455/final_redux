import React, { useState } from 'react';
import { View, TextInput, Pressable, Text, StyleSheet } from 'react-native';
import { Colors, Radius } from '../constants/Colors';

interface SearchBarProps {
  initialValue?: string;
  loading?: boolean;
  onSearch: (query: string) => void;
}

export function SearchBar({ initialValue = '', loading = false, onSearch }: SearchBarProps) {
  const [value, setValue] = useState(initialValue);

  function handleSubmit() {
    const trimmed = value.trim();
    if (trimmed.length === 0) return;
    onSearch(trimmed);
  }

  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={setValue}
        placeholder="Poulet, pasta, sushi…"
        placeholderTextColor={Colors.muted}
        style={styles.input}
        returnKeyType="search"
        onSubmitEditing={handleSubmit}
        autoCorrect={false}
      />
      <Pressable
        style={[styles.button, (loading || value.trim().length === 0) && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={loading || value.trim().length === 0}
      >
        <Text style={styles.buttonText}>{loading ? 'Recherche…' : 'Chercher'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: Colors.text,
    fontSize: 16,
  },
  button: {
    backgroundColor: Colors.accent,
    borderRadius: Radius.md,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
});
