import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { CustomTabBar } from '../components/CustomTabBar';
import { MapScreen, SavedScreen, SettingsScreen } from '../screens';
import { useTheme } from '../theme/useTheme';
import { typography } from '../theme';
import { supportsLiquidGlassUI } from '../utils/capabilities';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const HomeTabs = () => {
  const { colors } = useTheme();
  const isLiquidGlass = supportsLiquidGlassUI();

  return (
    <Tab.Navigator
      tabBar={isLiquidGlass ? (props) => <CustomTabBar {...props} /> : undefined}
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: typography.largeTitle,
        // Standard Tab Bar Options (Fallback)
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'square';
          if (route.name === 'Home') {
            iconName = focused ? 'cafe' : 'cafe-outline';
          } else if (route.name === 'Saved') {
            iconName = focused ? 'heart' : 'heart-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        // Conditional Styling
        tabBarStyle: isLiquidGlass ? {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: 'transparent',
          elevation: 0,
          borderTopWidth: 0,
        } : {
          backgroundColor: colors.surface,
          borderTopColor: colors.separator,
          borderTopWidth: 0.5,
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={MapScreen}
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="Saved" 
        component={SavedScreen}
        options={{ title: 'Saved' }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator: React.FC = () => {
  const { colors } = useTheme();

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Root" 
          component={HomeTabs} 
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
