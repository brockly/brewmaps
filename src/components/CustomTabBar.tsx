import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Dimensions, Animated, Easing } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../theme/useTheme';
import { spacing, typography } from '../theme';

export const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  const { colors, isDark } = useTheme();
  const [layoutWidth, setLayoutWidth] = React.useState(0);
  const translateX = useRef(new Animated.Value(0)).current;

  // Calculate tab width dynamically based on measured container width
  // Subtract 12 for padding (6 left + 6 right)
  const tabWidth = layoutWidth > 0 ? (layoutWidth - 12) / 2 : 0;

  // Animate the pill when the index changes
  useEffect(() => {
    if (tabWidth > 0) {
      Animated.spring(translateX, {
        toValue: state.index * tabWidth,
        useNativeDriver: true,
        damping: 15,
        mass: 1,
        stiffness: 120,
      }).start();
    }
  }, [state.index, tabWidth]);

  return (
    <View style={styles.container}>
      {/* Left Capsule - Tabs */}
      <View style={[styles.capsuleContainer, { shadowColor: isDark ? '#000' : '#888' }]}>
        <BlurView
          intensity={80}
          tint={isDark ? 'systemChromeMaterialDark' : 'systemChromeMaterialLight'}
          style={styles.capsule}
          onLayout={(e) => setLayoutWidth(e.nativeEvent.layout.width)}
        >
          {/* Animated Active Pill Background */}
          {tabWidth > 0 && (
            <Animated.View
              style={[
                styles.activePill,
                {
                  backgroundColor: isDark ? 'rgba(255,255,255,0.15)' : '#FFFFFF',
                  width: tabWidth,
                  transform: [{ translateX }],
                },
              ]}
            />
          )}

          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;
            
            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                navigation.navigate(route.name);
              }
            };

            let iconName: keyof typeof Ionicons.glyphMap;
            
            if (route.name === 'Home') {
              iconName = isFocused ? 'cafe' : 'cafe-outline';
            } else if (route.name === 'Saved') {
              iconName = isFocused ? 'heart' : 'heart-outline';
            } else {
              iconName = 'square';
            }

            return (
              <TouchableOpacity
                key={route.key}
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                accessibilityLabel={options.tabBarAccessibilityLabel}
                onPress={onPress}
                style={styles.tabItem}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={iconName}
                  size={20}
                  color={isFocused ? colors.accent : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.label,
                    { color: isFocused ? colors.accent : colors.textSecondary },
                  ]}
                >
                  {route.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </BlurView>
      </View>

      {/* Right Circle - Search */}
      <TouchableOpacity
        style={[styles.searchButton, { backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF' }]}
        onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            navigation.navigate('Home');
        }}
        activeOpacity={0.8}
      >
        <Ionicons name="search" size={24} color={colors.textPrimary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 34,
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 64,
  },
  capsuleContainer: {
    flex: 1,
    marginRight: 16,
    borderRadius: 32,
    overflow: 'hidden',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  capsule: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 64,
    paddingHorizontal: 6, // Padding for the pill to sit inside
  },
  activePill: {
    position: 'absolute',
    top: 6,
    bottom: 6,
    left: 6,
    borderRadius: 26,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    zIndex: 1, // Ensure touchable is above pill
  },
  label: {
    ...typography.caption,
    fontSize: 10,
    marginTop: 2,
    fontWeight: '600',
  },
  searchButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
});
