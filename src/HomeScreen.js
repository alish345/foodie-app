import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fetchCategories, fetchRecipesByCategory } from './api';
import { Header, RecipeCard, EmptyState, PrimaryButton } from './components';
import { colors } from './theme';

export default function HomeScreen({
  selectedCategory,
  onSelectCategory,
  onOpenRecipe,
  onOpenMyFood,
  onOpenFavorites,
  isFavorite,
  onToggleFavorite,
}) {
  const [categories, setCategories] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingRecipes, setLoadingRecipes] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // Load the list of categories once
  useEffect(() => {
    let active = true;
    setLoadingCategories(true);
    fetchCategories()
      .then((data) => active && setCategories(data))
      .catch(() => active && setError('Could not load categories.'))
      .finally(() => active && setLoadingCategories(false));
    return () => {
      active = false;
    };
  }, [reloadKey]);

  // Load recipes every time a different category is selected
  useEffect(() => {
    let active = true;
    setLoadingRecipes(true);
    setError(null);
    fetchRecipesByCategory(selectedCategory)
      .then((data) => active && setRecipes(data))
      .catch(() => active && setError('Could not load recipes. Check your internet connection.'))
      .finally(() => active && setLoadingRecipes(false));
    return () => {
      active = false;
    };
  }, [selectedCategory, reloadKey]);

  const renderHeader = () => (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryBar}
      >
        <SpecialChip icon="restaurant" label="My Food" onPress={onOpenMyFood} />
        <SpecialChip icon="heart" label="Favorites" onPress={onOpenFavorites} />
        {loadingCategories ? (
          <ActivityIndicator color={colors.primary} style={{ marginLeft: 16 }} />
        ) : (
          categories.map((category) => {
            const selected = category.name === selectedCategory;
            return (
              <Pressable
                key={category.id}
                onPress={() => onSelectCategory(category.name)}
                style={[styles.categoryChip, selected && styles.categoryChipSelected]}
              >
                <Image source={{ uri: category.image }} style={styles.categoryImage} />
                <Text style={[styles.categoryLabel, selected && styles.categoryLabelSelected]}>
                  {category.name}
                </Text>
              </Pressable>
            );
          })
        )}
      </ScrollView>
      <Text style={styles.sectionTitle}>{selectedCategory} recipes</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header title="Foodie" subtitle="Discover, cook and save recipes" />
      {error ? (
        <View style={{ padding: 16 }}>
          {renderHeader()}
          <EmptyState icon="cloud-offline-outline" text={error} />
          <PrimaryButton title="Try again" icon="refresh" onPress={() => setReloadKey((k) => k + 1)} />
        </View>
      ) : (
        <FlatList
          data={loadingRecipes ? [] : recipes}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={
            loadingRecipes ? (
              <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} />
            ) : (
              <EmptyState icon="fast-food-outline" text="No recipes in this category." />
            )
          }
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <RecipeCard
              recipe={item}
              isFavorite={isFavorite(item)}
              onPress={() => onOpenRecipe(item)}
              onToggleFavorite={() => onToggleFavorite(item)}
            />
          )}
        />
      )}
    </View>
  );
}

function SpecialChip({ icon, label, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.categoryChip, styles.specialChip]}>
      <View style={styles.specialIcon}>
        <Ionicons name={icon} size={26} color="#fff" />
      </View>
      <Text style={[styles.categoryLabel, { color: colors.primary }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 16, paddingBottom: 32 },
  categoryBar: { paddingVertical: 8, paddingRight: 8 },
  categoryChip: {
    alignItems: 'center',
    width: 86,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryChipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  specialChip: { borderColor: colors.primary, borderStyle: 'dashed' },
  specialIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryImage: { width: 48, height: 48, resizeMode: 'contain' },
  categoryLabel: { fontSize: 12, fontWeight: '700', color: colors.text, marginTop: 6 },
  categoryLabelSelected: { color: '#fff' },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    marginTop: 12,
    marginBottom: 12,
  },
});
