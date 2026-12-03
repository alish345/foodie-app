import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Header, RecipeCard, EmptyState, PrimaryButton } from './components';
import { colors } from './theme';

// "My Food" section: the user's own recipes
export default function MyRecipesScreen({
  myRecipes,
  onBack,
  onAddNew,
  onOpenRecipe,
  onEdit,
  onDelete,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <View style={styles.container}>
      <Header title="My Food" subtitle="My Recipes" onBack={onBack} />
      <FlatList
        data={myRecipes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <PrimaryButton
            title="Add New Recipe"
            icon="add-circle"
            onPress={onAddNew}
            style={{ marginBottom: 16 }}
          />
        }
        ListEmptyComponent={
          <EmptyState
            icon="book-outline"
            text={'You have no recipes yet.\nTap "Add New Recipe" to create your first one.'}
          />
        }
        renderItem={({ item }) => (
          <RecipeCard
            recipe={{ ...item, category: `${item.ingredients.length} ingredients · ${item.steps.length} steps` }}
            isFavorite={isFavorite(item)}
            onPress={() => onOpenRecipe(item)}
            onToggleFavorite={() => onToggleFavorite(item)}
          >
            <View style={styles.actions}>
              <Pressable style={[styles.actionButton, styles.editButton]} onPress={() => onEdit(item)}>
                <Ionicons name="create-outline" size={18} color={colors.primary} />
                <Text style={[styles.actionText, { color: colors.primary }]}>Edit</Text>
              </Pressable>
              <Pressable style={[styles.actionButton, styles.deleteButton]} onPress={() => onDelete(item)}>
                <Ionicons name="trash-outline" size={18} color={colors.danger} />
                <Text style={[styles.actionText, { color: colors.danger }]}>Delete</Text>
              </Pressable>
            </View>
          </RecipeCard>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 16, paddingBottom: 32 },
  actions: { flexDirection: 'row', paddingHorizontal: 12, paddingBottom: 12 },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  editButton: { borderColor: colors.primary, marginRight: 8 },
  deleteButton: { borderColor: colors.danger },
  actionText: { fontSize: 15, fontWeight: '700', marginLeft: 6 },
});
