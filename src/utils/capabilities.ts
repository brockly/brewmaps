import { Platform } from 'react-native';

/**
 * Checks if the device supports the advanced Liquid Glass UI features.
 * 
 * In a real-world scenario, this would check for specific iOS versions (e.g., iOS 26+).
 * For this implementation, we default to TRUE to show off the UI, but provide
 * the logic structure to easily toggle this for "older" devices.
 */
export const supportsLiquidGlassUI = (): boolean => {
  if (Platform.OS !== 'ios') return false;

  // Logic to simulate iOS 26 check
  // In reality, current iOS is ~18. We use a threshold that passes for now
  // to demonstrate the feature, but you can change this to '26.0' to test fallback.
  const majorVersionIOS = parseInt(String(Platform.Version), 10);
  
  // MOCK: Set to 15+ to ensure it enables on your current simulator
  // Change to 26 to see the fallback behavior
  return majorVersionIOS >= 15; 
};
