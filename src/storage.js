import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'foodie:favorites';
const MY_RECIPES_KEY = 'foodie:myRecipes';

async function load(key) {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : [];
  } catch (e) {
    return [];
  }
}

async function save(key, data) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    // Saving is best effort: the app keeps working with in-memory data
  }
}

export const loadFavorites = () => load(FAVORITES_KEY);
export const saveFavorites = (data) => save(FAVORITES_KEY, data);
export const loadMyRecipes = () => load(MY_RECIPES_KEY);
export const saveMyRecipes = (data) => save(MY_RECIPES_KEY, data);
