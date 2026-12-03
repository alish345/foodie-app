import React, { useCallback, useEffect, useState } from 'react';
import { View, Platform, Alert, BackHandler, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/HomeScreen';
import RecipeDetailScreen from './src/RecipeDetailScreen';
import MyRecipesScreen from './src/MyRecipesScreen';
import RecipeFormScreen from './src/RecipeFormScreen';
import FavoritesScreen from './src/FavoritesScreen';
import { loadFavorites, saveFavorites, loadMyRecipes, saveMyRecipes } from './src/storage';
import { colors } from './src/theme';

// Key that identifies a recipe in favorites (API recipes and my recipes can share ids)
const keyOf = (recipe) => `${recipe.source}-${recipe.id}`;

// Short summary that is stored in favorites
const summaryOf = (recipe) => ({
  id: recipe.id,
  title: recipe.title,
  image: recipe.image,
  category: recipe.category,
  source: recipe.source,
});

export default function App() {
  // Simple navigation stack: the last item is the screen on top
  const [stack, setStack] = useState([{ name: 'Home' }]);
  const [selectedCategory, setSelectedCategory] = useState('Beef');
  const [favorites, setFavorites] = useState([]);
  const [myRecipes, setMyRecipes] = useState([]);

  // Load saved data when the app starts
  useEffect(() => {
    loadFavorites().then(setFavorites);
    loadMyRecipes().then(setMyRecipes);
  }, []);

  const push = (name, params = {}) => setStack((s) => [...s, { name, params }]);

  const goBack = useCallback(() => {
    let handled = false;
    setStack((s) => {
      if (s.length > 1) {
        handled = true;
        return s.slice(0, -1);
      }
      return s;
    });
    return handled;
  }, []);

  // Android hardware back button goes to the previous screen
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) {
        goBack();
        return true;
      }
      return false;
    });
    return () => subscription.remove();
  }, [stack.length, goBack]);

  // ----- Favorites -----
  const isFavorite = (recipe) => favorites.some((f) => keyOf(f) === keyOf(recipe));

  const toggleFavorite = (recipe) => {
    setFavorites((current) => {
      const exists = current.some((f) => keyOf(f) === keyOf(recipe));
      const updated = exists
        ? current.filter((f) => keyOf(f) !== keyOf(recipe))
        : [...current, summaryOf(recipe)];
      saveFavorites(updated);
      return updated;
    });
  };

  // ----- My recipes -----
  const saveRecipe = (recipe) => {
    setMyRecipes((current) => {
      const exists = current.some((r) => r.id === recipe.id);
      const updated = exists
        ? current.map((r) => (r.id === recipe.id ? recipe : r))
        : [recipe, ...current];
      saveMyRecipes(updated);
      return updated;
    });
    // Keep the favorite entry up to date if this recipe was saved there
    setFavorites((current) => {
      const updated = current.map((f) => (keyOf(f) === keyOf(recipe) ? summaryOf(recipe) : f));
      saveFavorites(updated);
      return updated;
    });
    goBack();
  };

  const deleteRecipe = (recipe) => {
    const remove = () => {
      setMyRecipes((current) => {
        const updated = current.filter((r) => r.id !== recipe.id);
        saveMyRecipes(updated);
        return updated;
      });
      setFavorites((current) => {
        const updated = current.filter((f) => keyOf(f) !== keyOf(recipe));
        saveFavorites(updated);
        return updated;
      });
    };

    const message = `Delete "${recipe.title}"? This cannot be undone.`;
    if (Platform.OS === 'web') {
      // Alert with buttons is not available on the web
      if (window.confirm(message)) remove();
    } else {
      Alert.alert('Delete recipe', message, [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: remove },
      ]);
    }
  };

  // ----- Screens -----
  const current = stack[stack.length - 1];
  let screen;

  switch (current.name) {
    case 'RecipeDetail':
      screen = (
        <RecipeDetailScreen
          key={keyOf(current.params.recipe)}
          recipeRef={current.params.recipe}
          myRecipes={myRecipes}
          onBack={goBack}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      );
      break;
    case 'MyRecipes':
      screen = (
        <MyRecipesScreen
          myRecipes={myRecipes}
          onBack={goBack}
          onAddNew={() => push('RecipeForm')}
          onOpenRecipe={(recipe) => push('RecipeDetail', { recipe })}
          onEdit={(recipe) => push('RecipeForm', { recipe })}
          onDelete={deleteRecipe}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      );
      break;
    case 'RecipeForm':
      screen = (
        <RecipeFormScreen
          key={current.params.recipe ? current.params.recipe.id : 'new'}
          recipe={current.params.recipe}
          onBack={goBack}
          onSave={saveRecipe}
        />
      );
      break;
    case 'Favorites':
      screen = (
        <FavoritesScreen
          favorites={favorites}
          onBack={goBack}
          onOpenRecipe={(recipe) => push('RecipeDetail', { recipe })}
          onToggleFavorite={toggleFavorite}
        />
      );
      break;
    default:
      screen = (
        <HomeScreen
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenRecipe={(recipe) => push('RecipeDetail', { recipe })}
          onOpenMyFood={() => push('MyRecipes')}
          onOpenFavorites={() => push('Favorites')}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      );
  }

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      {screen}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
});
