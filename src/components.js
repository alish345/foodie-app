import React from 'react';
import { View, Text, Image, Pressable, StyleSheet, Platform } from 'react-native';
import Constants from 'expo-constants';
import { Ionicons } from '@expo/vector-icons';
import { colors } from './theme';

const TOP_INSET = Platform.OS === 'web' ? 0 : Constants.statusBarHeight || 0;

// Screen header with a working back button
export function Header({ title, subtitle, onBack, right }) {
  return (
    <View style={[styles.header, { paddingTop: TOP_INSET + 12 }]}>
      {onBack ? (
        <Pressable
          onPress={onBack}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={10}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
      ) : null}
      <View style={{ flex: 1 }}>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.headerSubtitle}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
}

export function HeartButton({ active, onPress, size = 24 }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={10}
      style={styles.heartButton}
      accessibilityRole="button"
      accessibilityLabel={active ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Ionicons
        name={active ? 'heart' : 'heart-outline'}
        size={size}
        color={active ? colors.danger : colors.muted}
      />
    </Pressable>
  );
}

export function RecipeCard({ recipe, isFavorite, onPress, onToggleFavorite, children }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.cardImage} />
      ) : (
        <View style={[styles.cardImage, styles.imagePlaceholder]}>
          <Ionicons name="image-outline" size={32} color={colors.muted} />
        </View>
      )}
      <View style={styles.cardBody}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {recipe.title}
          </Text>
          {recipe.category ? <Text style={styles.cardCategory}>{recipe.category}</Text> : null}
        </View>
        {onToggleFavorite ? (
          <HeartButton active={isFavorite} onPress={onToggleFavorite} />
        ) : null}
      </View>
      {children}
    </Pressable>
  );
}

export function InfoChip({ icon, label, value }) {
  return (
    <View style={styles.infoChip}>
      <Ionicons name={icon} size={20} color={colors.primary} />
      <Text style={styles.infoValue}>{value}</Text>
      <Text style={styles.infoLabel}>{label}</Text>
    </View>
  );
}

export function PrimaryButton({ title, icon, onPress, color = colors.primary, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        { backgroundColor: color, opacity: pressed ? 0.8 : 1 },
        style,
      ]}
      accessibilityRole="button"
    >
      {icon ? <Ionicons name={icon} size={18} color="#fff" style={{ marginRight: 6 }} /> : null}
      <Text style={styles.primaryButtonText}>{title}</Text>
    </Pressable>
  );
}

export function EmptyState({ icon, text }) {
  return (
    <View style={styles.empty}>
      <Ionicons name={icon} size={56} color={colors.border} />
      <Text style={styles.emptyText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: colors.background,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  headerTitle: { fontSize: 24, fontWeight: '800', color: colors.text },
  headerSubtitle: { fontSize: 14, color: colors.muted, marginTop: 2 },
  heartButton: { padding: 4 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardImage: { width: '100%', height: 170 },
  imagePlaceholder: {
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  cardTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  cardCategory: { fontSize: 13, color: colors.primary, marginTop: 4, fontWeight: '600' },
  infoChip: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    paddingVertical: 10,
    marginHorizontal: 3,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoValue: { fontSize: 14, fontWeight: '700', color: colors.text, marginTop: 4 },
  infoLabel: { fontSize: 11, color: colors.muted, marginTop: 2 },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  primaryButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  empty: { alignItems: 'center', paddingVertical: 48, paddingHorizontal: 24 },
  emptyText: { fontSize: 15, color: colors.muted, marginTop: 12, textAlign: 'center' },
});
