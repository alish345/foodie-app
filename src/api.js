// Recipes come from the free TheMealDB API (https://www.themealdb.com)
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Categories that are hidden from the feed
const EXCLUDED_CATEGORIES = ['Goat', 'Miscellaneous'];

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export async function fetchCategories() {
  const response = await fetch(`${BASE_URL}/categories.php`);
  const json = await response.json();
  return json.categories
    .filter((c) => !EXCLUDED_CATEGORIES.includes(c.strCategory))
    .map((c) => ({
      id: c.idCategory,
      name: c.strCategory,
      image: c.strCategoryThumb,
    }));
}

export async function fetchRecipesByCategory(category) {
  const response = await fetch(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`
  );
  const json = await response.json();
  return (json.meals || []).map((m) => ({
    id: m.idMeal,
    title: m.strMeal,
    image: m.strMealThumb,
    category,
    source: 'api',
  }));
}

export async function fetchRecipeById(id) {
  const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
  const json = await response.json();
  const meal = json.meals && json.meals[0];
  if (!meal) {
    throw new Error('Recipe not found');
  }

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = (meal[`strIngredient${i}`] || '').trim();
    const measure = (meal[`strMeasure${i}`] || '').trim();
    if (ingredient) {
      ingredients.push(measure ? `${measure} ${ingredient}` : ingredient);
    }
  }

  return {
    id: meal.idMeal,
    title: meal.strMeal,
    image: meal.strMealThumb,
    category: meal.strCategory,
    area: meal.strArea,
    ingredients,
    steps: parseSteps(meal.strInstructions || ''),
    source: 'api',
    ...buildRecipeInfo(meal.idMeal),
  };
}

// Splits the instruction text from the API into clean steps
function parseSteps(text) {
  let steps = text
    .split(/\r?\n+/)
    .map((line) => line.replace(/^\s*(step\s*\d+\s*[:.)-]?|\d+\s*[.)-])\s*/i, '').trim())
    .filter((line) => line.length > 3 && !/^step\s*\d*$/i.test(line));

  if (steps.length < 2) {
    steps = text
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 3);
  }
  return steps;
}

// The API has no cooking time, servings, calories or difficulty,
// so they are derived from the recipe id (always the same for one recipe).
function buildRecipeInfo(id) {
  const n = Number(id) || 0;
  return {
    prepTime: 15 + (n % 8) * 5, // minutes
    servings: 2 + (n % 5),
    calories: 250 + (n % 11) * 45, // kcal per serving
    difficulty: DIFFICULTIES[n % 3],
  };
}
