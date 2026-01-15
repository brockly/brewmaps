import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, TouchableOpacity, Linking, Platform } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { typography, spacing, borderRadius } from '../theme';
import { PrimaryButton } from './PrimaryButton';
import { CoffeeShop } from '../types';
import { useSavedShops } from '../context/SavedShopsContext';
import * as Haptics from 'expo-haptics';

const { height } = Dimensions.get('window');
const SHEET_HEIGHT = 300;

interface ShopDetailsSheetProps {
  shop: CoffeeShop | null;
  onClose: () => void;
}

export const ShopDetailsSheet: React.FC<ShopDetailsSheetProps> = ({ shop, onClose }) => {
  const { colors } = useTheme();
  const { isSaved, toggleSaved } = useSavedShops();
  const slideAnim = useRef(new Animated.Value(SHEET_HEIGHT)).current;

  useEffect(() => {
    if (shop) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        damping: 20,
        mass: 1,
        stiffness: 100,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: SHEET_HEIGHT,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [shop]);

  if (!shop) return null;

  const saved = isSaved(shop.id);

  const handleSave = async () => {
    await Haptics.selectionAsync();
    await toggleSaved(shop);
  };

  const handleNavigate = () => {
    const scheme = Platform.select({ ios: 'maps:', android: 'geo:' });
    const latLng = `${shop.latitude},${shop.longitude}`;
    const label = shop.name;
    const url = Platform.select({
      ios: `${scheme}?q=${label}&ll=${latLng}`,
      android: `${scheme}0,0?q=${latLng}(${label})`,
    });

    if (url) {
      Linking.openURL(url);
    }
  };

  return (
    <Animated.View
      style={[
        styles.sheet,
        {
          backgroundColor: colors.surface,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View style={styles.handleContainer}>
        <View style={[styles.handle, { backgroundColor: colors.separator }]} />
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={[styles.closeText, { color: colors.textSecondary }]}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>{shop.name}</Text>
          <View style={styles.ratingContainer}>
            <Text style={[styles.rating, { color: colors.accent }]}>
              {shop.rating ? `${shop.rating.toFixed(1)} ★` : 'New'}
            </Text>
            {shop.distance !== undefined && (
              <Text style={[styles.distance, { color: colors.textSecondary }]}>
                • {shop.distance.toFixed(1)} mi
              </Text>
            )}
          </View>
        </View>

        <Text style={[styles.address, { color: colors.textSecondary }]}>{shop.address}</Text>

        <View style={styles.actions}>
          <PrimaryButton
            title="Directions"
            onPress={handleNavigate}
            style={styles.primaryButton}
          />
          <TouchableOpacity
            style={[styles.saveButton, { borderColor: colors.separator }]}
            onPress={handleSave}
          >
            <Text style={{ fontSize: 24 }}>{saved ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: SHEET_HEIGHT,
    borderTopLeftRadius: borderRadius.card,
    borderTopRightRadius: borderRadius.card,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    paddingBottom: 40, // For home indicator
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    position: 'relative',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  closeButton: {
    position: 'absolute',
    right: spacing.lg,
    top: spacing.md,
    padding: spacing.xs,
  },
  closeText: {
    fontSize: 20,
    fontWeight: '600',
  },
  content: {
    padding: spacing.lg,
    flex: 1,
  },
  header: {
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.title,
    marginBottom: spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    ...typography.headline,
    marginRight: spacing.sm,
  },
  distance: {
    ...typography.body,
  },
  address: {
    ...typography.body,
    marginBottom: spacing.xl,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  primaryButton: {
    flex: 1,
    marginRight: spacing.md,
  },
  saveButton: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.button,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
