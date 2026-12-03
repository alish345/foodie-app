# Foodie – Recipe App

Foodie is a recipe app built with **React Native** and **Expo**. Users can browse recipes by category, open detailed recipe pages, save favorites and manage their own recipes.

**Live web demo:** https://alish345.github.io/foodie-app/

## Features

- **Main feed** with a horizontal bar of 12+ recipe categories (Beef, Chicken, Dessert, Lamb, Pasta, Pork, Seafood, Side, Starter, Vegan, Vegetarian, Breakfast).
- **Category filter**: tapping a category loads the recipes of that category.
- **Recipe details**: image, ingredients, step-by-step instructions, preparation time, servings, calories and difficulty level.
- **Favorites**: heart icon on every recipe toggles it in and out of the Favorites section.
- **My Food**: personal recipe section with an **Add New Recipe** button.
- **Add / Edit recipe form**: recipe name, image upload (from the gallery or by URL), ingredients list, step-by-step instructions and a **Save Recipe** button.
- **My Recipes**: every recipe has **Edit** and **Delete** buttons and opens a full detail page.
- **Back button** on every inner screen (and the Android hardware back button).
- Favorites and personal recipes are saved on the device with AsyncStorage.

## Tech stack

- Expo SDK 58, React Native
- `expo-image-picker` for image upload
- `@react-native-async-storage/async-storage` for local storage
- `@expo/vector-icons` for icons
- Recipe data from the free [TheMealDB API](https://www.themealdb.com/api.php)

## Run the app

**Web (no installation):** open https://alish345.github.io/foodie-app/

**Snack Expo:** open [snack.expo.dev](https://snack.expo.dev), choose *Import git repository* and paste the URL of this repository.

**Locally:**

```bash
npm install
npx expo start
```

Then scan the QR code with the Expo Go app or press `w` to open the web version.

## Project structure

```
App.js                    navigation and app state
src/api.js                TheMealDB API requests
src/storage.js            saving favorites and my recipes
src/HomeScreen.js         main feed with categories
src/RecipeDetailScreen.js recipe details
src/FavoritesScreen.js    favorites
src/MyRecipesScreen.js    My Food / My Recipes
src/RecipeFormScreen.js   add and edit recipe
src/components.js         shared UI components
src/theme.js              colors
```
