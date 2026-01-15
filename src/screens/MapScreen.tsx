import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet, Dimensions, Alert, Platform, Text, TouchableOpacity } from 'react-native';
import MapView, { Marker, Region, PROVIDER_DEFAULT, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/useTheme';
import { PrimaryButton } from '../components/PrimaryButton';
import { ShopDetailsSheet } from '../components/ShopDetailsSheet';
import { SettingsSheet, SettingsSheetRef } from '../components/SettingsSheet';
import { searchCoffeeShops } from '../services/coffeeShops';
import { CoffeeShop, RootStackParamList } from '../types';
import { typography, spacing } from '../theme';

const { width, height } = Dimensions.get('window');
const ASPECT_RATIO = width / height;

type MapScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const MapScreen: React.FC = () => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<MapScreenNavigationProp>();
  const settingsSheetRef = useRef<SettingsSheetRef>(null);
  
  const [region, setRegion] = useState<Region | null>(null);
  const [shops, setShops] = useState<CoffeeShop[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);

  const selectedShop = shops.find(s => s.id === selectedShopId) || null;

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Allow location access to find coffee shops nearby.');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const initialRegion = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05 * ASPECT_RATIO,
      };
      setRegion(initialRegion);
      handleSearch(initialRegion.latitude, initialRegion.longitude);
    } catch (error) {
      Alert.alert('Error', 'Could not fetch location');
    }
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const handleSearch = async (lat: number, lng: number) => {
    setLoading(true);
    try {
      const results = await searchCoffeeShops(lat, lng);
      setShops(results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const onSearchArea = () => {
    if (region) {
      handleSearch(region.latitude, region.longitude);
    }
  };

  const handleOpenSettings = () => {
    console.log('Settings button pressed');
    if (settingsSheetRef.current) {
      console.log('Presenting Settings Sheet');
      settingsSheetRef.current.present();
    } else {
      console.error('Settings Sheet ref is null');
    }
  };

  if (!region) {
    return <View style={[styles.container, { backgroundColor: colors.bg }]} />;
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : PROVIDER_DEFAULT}
        initialRegion={region}
        onRegionChangeComplete={setRegion}
        showsUserLocation
        showsMyLocationButton={false}
        tintColor={colors.accent}
        onPress={() => setSelectedShopId(null)}
      >
        {shops.map((shop) => (
          <Marker
            key={shop.id}
            coordinate={{
              latitude: shop.latitude,
              longitude: shop.longitude,
            }}
            title={shop.name}
            // description={shop.rating ? `${shop.rating} ★` : undefined} // Removing default callout to use custom sheet
            pinColor={shop.id === selectedShopId ? colors.accentPressed : colors.accent}
            onPress={(e) => {
              e.stopPropagation(); // Prevent map press event
              setSelectedShopId(shop.id);
            }}
          />
        ))}
      </MapView>

      {/* Header */}
      <View 
        style={[styles.header, { top: insets.top, backgroundColor: 'transparent' }]}
        pointerEvents="box-none"
      >
        <View style={styles.logoContainer}>
          <Text style={[styles.logoText, { color: colors.textPrimary }]}>BrewMaps</Text>
        </View>
        <TouchableOpacity 
          onPress={handleOpenSettings}
          style={[styles.settingsButton, { backgroundColor: colors.surface }]}
        >
          <Ionicons name="settings-outline" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <View 
        style={[styles.controlsContainer, { top: insets.top + 60 }]}
        pointerEvents="box-none"
      >
        <PrimaryButton
          title={loading ? 'Searching...' : 'Search this area'}
          onPress={onSearchArea}
          disabled={loading}
          style={styles.searchButton}
        />
      </View>

      <ShopDetailsSheet 
        shop={selectedShop} 
        onClose={() => setSelectedShopId(null)} 
      />

      <SettingsSheet ref={settingsSheetRef} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  header: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    zIndex: 20,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    ...typography.title,
    fontSize: 24,
    fontWeight: '800', // Extra bold for logo feel
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  controlsContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  searchButton: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    minWidth: 160,
  },
});
