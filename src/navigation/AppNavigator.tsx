import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { MapScreen, SavedScreen, SettingsScreen } from '../screens';
import { useTheme } from '../theme/useTheme';
import { typography } from '../theme';

const Tab = createBottomTabNavigator();

export const AppNavigator: React.FC = () => {
  const { colors, isDark } = useTheme();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            const icons = {
              Home: focused ? '🏠' : '📍',
              Saved: focused ? '❤️' : '🤍',
              Settings: focused ? '⚙️' : '⚙️',
            };
            return <Text style={{ fontSize: size }}>{icons[route.name as keyof typeof icons]}</Text>;
          },
          tabBarActiveTintColor: colors.accent,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            position: 'absolute',
            backgroundColor: 'transparent',
            borderTopWidth: 0,
            elevation: 0,
          },
          tabBarBackground: () => (
            <BlurView
              tint={isDark ? 'systemChromeMaterialDark' : 'systemChromeMaterialLight'} 
              intensity={100}
              style={StyleSheet.absoluteFill}
            />
          ),
          headerStyle: {
            backgroundColor: colors.surface,
          },
          headerTintColor: colors.textPrimary,
          headerTitleStyle: typography.largeTitle,
        })}
      >
        <Tab.Screen 
          name="Home" 
          component={MapScreen}
          options={{ title: 'Home', headerShown: false }}
        />
        <Tab.Screen 
          name="Saved" 
          component={SavedScreen}
          options={{ title: 'Saved' }}
        />
        <Tab.Screen 
          name="Settings" 
          component={SettingsScreen}
          options={{ title: 'Settings' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
