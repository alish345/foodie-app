import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fetchRecipeById } from './api';
import { Header, HeartButton, InfoChip, EmptyState, PrimaryButton } from './components';
import { colors } from './theme';

export default function RecipeDetailScreen({
  recipeRef,
  myRecipes,
  onBack,
  isFavorite,
  onToggleFavorite,
}) {
  const isMine = recipeRef.source === 'mine';
  const myRecipe = isMine ? myRecipes.find((r) => r.id === recipeRef.id) : null;

  const [apiRecipe, setApiRecipe] = useState(null);
  const [loading, setLoading] = useState(!isMine);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isMine) return;
    let active = true;
    setLoading(true);
    fetchRecipeById(recipeRef.id)
      .then((data) => active && setApiRecipe(data))
      .catch(() => active && setError('Could not load this recipe.'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [recipeRef.id, isMine]);

  const recipe = isMine ? myRecipe : apiRecipe;
  const favorite = isFavorite(recipeRef);
  // Always use the id and source of the opened recipe for favorites
  const toggle = () =>
    onToggleFavorite({ ...recipeRef, ...(recipe || {}), id: recipeRef.id, source: recipeRef.source });

  return (
    <View style={styles.container}>
      <Header
        title={recipe ? recipe.title : recipeRef.title}
        onBack={onBack}
        right={<HeartButton active={favorite} onPress={toggle} size={28} />}
      />
      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 60 }} />
      ) : !recipe ? (
        <EmptyState icon="alert-circle-outline" text={error || 'This recipe no longer exists.'} />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {recipe.image ? (
            <Image source={{ uri: recipe.image }} style={styles.image} />
          ) : (
            <View style={[styles.image, styles.placeholder]}>
              <Ionicons name="image-outline" size={48} color={colors.muted} />
            </View>
          )}

          <Text style={styles.title}>{recipe.title}</Text>
          <Text style={styles.meta}>
            {isMine ? 'My recipe' : [recipe.category, recipe.area].filter(Boolean).join(' · ')}
          </Text>

          {!isMine && (
            <View style={styles.infoRow}>
              <InfoChip icon="time-outline" label="Prep time" value={`${recipe.prepTime} min`} />
              <InfoChip icon="people-outline" label="Servings" value={recipe.servings} />
              <InfoChip icon="flame-outline" label="Calories" value={`${recipe.calories} kcal`} />
              <InfoChip icon="speedometer-outline" label="Difficulty" value={recipe.difficulty} />
            </View>
          )}

          <PrimaryButton
            title={favorite ? 'Remove from Favorites' : 'Add to Favorites'}
            icon={favorite ? 'heart-dislike' : 'heart'}
            color={favorite ? colors.muted : colors.danger}
            onPress={toggle}
            style={{ marginTop: 16 }}
          />

          <Text style={styles.sectionTitle}>Ingredients</Text>
          {recipe.ingredients.map((item, index) => (
            <View key={`${item}-${index}`} style={styles.ingredientRow}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={styles.ingredientText}>{item}</Text>
            </View>
          ))}

          <Text style={styles.sectionTitle}>Instructions</Text>
          {recipe.steps.map((step, index) => (
            <View key={`${index}`} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 16, paddingBottom: 40 },
  image: { width: '100%', height: 240, borderRadius: 18 },
  placeholder: { backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, marginTop: 16 },
  meta: { fontSize: 14, color: colors.primary, fontWeight: '600', marginTop: 4 },
  infoRow: { flexDirection: 'row', marginTop: 16, marginHorizontal: -3 },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: 24, marginBottom: 10 },
  ingredientRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  ingredientText: { fontSize: 16, color: colors.text, marginLeft: 10, flex: 1 },
  stepRow: { flexDirection: 'row', marginBottom: 14 },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  stepNumberText: { color: '#fff', fontWeight: '800' },
  stepText: { flex: 1, fontSize: 16, lineHeight: 23, color: colors.text },
});
