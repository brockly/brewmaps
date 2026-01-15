import { useColorScheme } from 'react-native';
import { colors, darkColors } from './index';

export const useTheme = () => {
  const colorScheme = useColorScheme();
  const themeColors = colorScheme === 'dark' ? darkColors : colors;
  
  return {
    colors: themeColors,
    isDark: colorScheme === 'dark',
  };
};
