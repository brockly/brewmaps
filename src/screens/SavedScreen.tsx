import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { typography, spacing } from '../theme';
import { Card } from '../components/Card';
import { useSavedShops } from '../context/SavedShopsContext';
import { ShopDetailsSheet } from '../components/ShopDetailsSheet';
import { CoffeeShop } from '../types';

export const SavedScreen: React.FC = () => {
  const { colors } = useTheme();
  const { savedShops } = useSavedShops();
  const [selectedShop, setSelectedShop] = React.useState<CoffeeShop | null>(null);

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Saved</Text>
      </View>
      
      {savedShops.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={[styles.emptyTitle, { color: colors.textSecondary }]}>
            No saved coffee shops yet
          </Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
            Tap the heart icon on any coffee shop to save it here
          </Text>
        </View>
      ) : (
        <FlatList
          data={savedShops}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => setSelectedShop(item)}>
              <Card style={styles.shopCard}>
                <View style={styles.cardHeader}>
                  <Text style={[styles.shopName, { color: colors.textPrimary }]}>
                    {item.name}
                  </Text>
                  {item.rating && (
                    <Text style={[styles.rating, { color: colors.accent }]}>
                      {item.rating.toFixed(1)} ★
                    </Text>
                  )}
                </View>
                <Text style={[styles.shopAddress, { color: colors.textSecondary }]}>
                  {item.address}
                </Text>
              </Card>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      )}

      <ShopDetailsSheet 
        shop={selectedShop} 
        onClose={() => setSelectedShop(null)} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: spacing.lg,
    paddingBottom: spacing.sm,
  },
  title: {
    ...typography.largeTitle,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyTitle: {
    ...typography.headline,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body,
    textAlign: 'center',
  },
  list: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  shopCard: {
    marginBottom: spacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  shopName: {
    ...typography.headline,
    flex: 1,
    marginRight: spacing.sm,
  },
  rating: {
    ...typography.subheadline,
    fontWeight: '600',
  },
  shopAddress: {
    ...typography.callout,
  },
});
