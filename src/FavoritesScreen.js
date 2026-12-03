import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Header, RecipeCard, EmptyState } from './components';
import { colors } from './theme';

export default function FavoritesScreen({ favorites, onBack, onOpenRecipe, onToggleFavorite }) {
  return (
    <View style={styles.container}>
      <Header
        title="Favorites"
        subtitle={`${favorites.length} saved recipe${favorites.length === 1 ? '' : 's'}`}
        onBack={onBack}
      />
      <FlatList
        data={favorites}
        keyExtractor={(item) => `${item.source}-${item.id}`}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState icon="heart-outline" text="No favorites yet. Tap the heart on any recipe to save it here." />
        }
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            isFavorite
            onPress={() => onOpenRecipe(item)}
            onToggleFavorite={() => onToggleFavorite(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 16, paddingBottom: 32 },
});
