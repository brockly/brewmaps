import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { SavedShopsProvider } from './src/context/SavedShopsContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <SavedShopsProvider>
        <AppNavigator />
        <StatusBar style="light" />
      </SavedShopsProvider>
    </SafeAreaProvider>
  );
}
