import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions, Alert, Platform } from 'react-native';
import MapView, { Marker, Region, PROVIDER_DEFAULT, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/useTheme';
import { PrimaryButton } from '../components/PrimaryButton';
import { ShopDetailsSheet } from '../components/ShopDetailsSheet';
import { searchCoffeeShops } from '../services/coffeeShops';
import { CoffeeShop } from '../types';

const { width, height } = Dimensions.get('window');
const ASPECT_RATIO = width / height;

export const MapScreen: React.FC = () => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  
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

      <View style={[styles.controlsContainer, { top: insets.top + 16 }]}>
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
