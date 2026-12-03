import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  Pressable,
  Platform,
  KeyboardAvoidingView,
  StyleSheet,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { Header, PrimaryButton } from './components';
import { colors } from './theme';

// Add a new recipe or edit an existing one
export default function RecipeFormScreen({ recipe, onBack, onSave }) {
  const editing = Boolean(recipe);
  const [title, setTitle] = useState(recipe ? recipe.title : '');
  const [image, setImage] = useState(recipe ? recipe.image : '');
  const [imageUrl, setImageUrl] = useState('');
  const [ingredients, setIngredients] = useState(recipe ? recipe.ingredients.join('\n') : '');
  const [steps, setSteps] = useState(recipe ? recipe.steps.join('\n') : '');
  const [error, setError] = useState('');

  const pickImage = async () => {
    if (Platform.OS !== 'web') {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setError('Permission to access photos is required to upload an image.');
        return;
      }
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.6,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImage(result.assets[0].uri);
      setError('');
    }
  };

  const useImageUrl = () => {
    if (imageUrl.trim().startsWith('http')) {
      setImage(imageUrl.trim());
      setImageUrl('');
      setError('');
    } else {
      setError('Please enter a valid image URL starting with http.');
    }
  };

  const toList = (text) =>
    text
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

  const handleSave = () => {
    const ingredientList = toList(ingredients);
    const stepList = toList(steps);

    if (!title.trim()) return setError('Please enter the recipe name.');
    if (ingredientList.length === 0) return setError('Please add at least one ingredient.');
    if (stepList.length === 0) return setError('Please add at least one instruction step.');

    onSave({
      id: recipe ? recipe.id : `mine-${Date.now()}`,
      title: title.trim(),
      image,
      ingredients: ingredientList,
      steps: stepList,
      source: 'mine',
      category: 'My Food',
    });
  };

  return (
    <View style={styles.container}>
      <Header title={editing ? 'Edit Recipe' : 'Add New Recipe'} onBack={onBack} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.label}>Recipe Name</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. Grandma's Apple Pie"
            placeholderTextColor={colors.muted}
          />

          <Text style={styles.label}>Recipe Image</Text>
          <Pressable style={styles.imagePicker} onPress={pickImage}>
            {image ? (
              <Image source={{ uri: image }} style={styles.preview} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons name="cloud-upload-outline" size={36} color={colors.primary} />
                <Text style={styles.imageHint}>Tap to upload an image</Text>
              </View>
            )}
          </Pressable>
          <View style={styles.row}>
            <PrimaryButton
              title={image ? 'Change Image' : 'Upload Image'}
              icon="image-outline"
              onPress={pickImage}
              style={{ flex: 1 }}
            />
            {image ? (
              <PrimaryButton
                title="Remove"
                icon="close"
                color={colors.muted}
                onPress={() => setImage('')}
                style={{ marginLeft: 8 }}
              />
            ) : null}
          </View>
          <View style={[styles.row, { marginTop: 8 }]}>
            <TextInput
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              value={imageUrl}
              onChangeText={setImageUrl}
              placeholder="…or paste an image URL"
              placeholderTextColor={colors.muted}
              autoCapitalize="none"
            />
            <Pressable style={styles.smallButton} onPress={useImageUrl}>
              <Text style={styles.smallButtonText}>Use</Text>
            </Pressable>
          </View>

          <Text style={styles.label}>Ingredients (one per line)</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={ingredients}
            onChangeText={setIngredients}
            placeholder={'2 cups flour\n1 cup sugar\n3 eggs'}
            placeholderTextColor={colors.muted}
            multiline
          />

          <Text style={styles.label}>Instructions (one step per line)</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={steps}
            onChangeText={setSteps}
            placeholder={'Preheat the oven to 180°C.\nMix the dry ingredients.\nBake for 40 minutes.'}
            placeholderTextColor={colors.muted}
            multiline
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <PrimaryButton title="Save Recipe" icon="save-outline" onPress={handleSave} style={{ marginTop: 8 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 16, paddingBottom: 48 },
  label: { fontSize: 15, fontWeight: '700', color: colors.text, marginTop: 14, marginBottom: 8 },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
  },
  multiline: { minHeight: 120, textAlignVertical: 'top' },
  imagePicker: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    marginBottom: 10,
  },
  preview: { width: '100%', height: 200 },
  imagePlaceholder: {
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryLight,
  },
  imageHint: { color: colors.primary, fontWeight: '600', marginTop: 8 },
  row: { flexDirection: 'row', alignItems: 'center' },
  smallButton: {
    marginLeft: 8,
    backgroundColor: colors.text,
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: 12,
  },
  smallButtonText: { color: '#fff', fontWeight: '700' },
  error: { color: colors.danger, fontWeight: '600', marginTop: 12 },
});
