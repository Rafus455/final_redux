import React, { useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Colors, Radius } from '../constants/Colors';
import { INGREDIENT_THUMB } from '../constants/Api';
import { Ingredient } from '../utils/types';

export function IngredientItem({ name, measure }: Ingredient) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.chip}>
      {!imageFailed ? (
        <Image
          source={{ uri: INGREDIENT_THUMB(name) }}
          style={styles.thumb}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <View style={[styles.thumb, styles.thumbFallback]} />
      )}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        {measure ? (
          <Text style={styles.measure} numberOfLines={1}>
            {measure}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.sm,
    padding: 10,
    flex: 1,
    minWidth: 150,
    margin: 5,
  },
  thumb: {
    width: 36,
    height: 36,
    borderRadius: 6,
  },
  thumbFallback: {
    backgroundColor: Colors.border,
  },
  info: {
    flexShrink: 1,
  },
  name: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  measure: {
    color: Colors.muted,
    fontSize: 12,
  },
});
