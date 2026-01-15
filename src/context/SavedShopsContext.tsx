import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CoffeeShop } from '../types';

interface SavedShopsContextType {
  savedShops: CoffeeShop[];
  isSaved: (id: string) => boolean;
  toggleSaved: (shop: CoffeeShop) => Promise<void>;
}

const SavedShopsContext = createContext<SavedShopsContextType | undefined>(undefined);

export const SavedShopsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedShops, setSavedShops] = useState<CoffeeShop[]>([]);

  useEffect(() => {
    loadSavedShops();
  }, []);

  const loadSavedShops = async () => {
    try {
      const stored = await AsyncStorage.getItem('savedShops');
      if (stored) {
        setSavedShops(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load saved shops:', error);
    }
  };

  const isSaved = (id: string) => {
    return savedShops.some((shop) => shop.id === id);
  };

  const toggleSaved = async (shop: CoffeeShop) => {
    try {
      let newSavedShops: CoffeeShop[];
      if (isSaved(shop.id)) {
        newSavedShops = savedShops.filter((s) => s.id !== shop.id);
      } else {
        newSavedShops = [...savedShops, { ...shop, saved: true }];
      }
      
      setSavedShops(newSavedShops);
      await AsyncStorage.setItem('savedShops', JSON.stringify(newSavedShops));
    } catch (error) {
      console.error('Failed to update saved shops:', error);
    }
  };

  return (
    <SavedShopsContext.Provider value={{ savedShops, isSaved, toggleSaved }}>
      {children}
    </SavedShopsContext.Provider>
  );
};

export const useSavedShops = () => {
  const context = useContext(SavedShopsContext);
  if (!context) {
    throw new Error('useSavedShops must be used within a SavedShopsProvider');
  }
  return context;
};
