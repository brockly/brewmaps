export const colors = {
  // Semantic colors
  bg: '#F2F2F7',
  surface: '#FFFFFF',
  textPrimary: '#000000',
  textSecondary: '#3C3C43',
  separator: '#C6C6C8',
  accent: '#6F4E37',
  accentPressed: '#5E3F2C',
  danger: '#FF3B30',
} as const;

export const darkColors = {
  // Semantic colors (dark mode)
  bg: '#000000',
  surface: '#1C1C1E',
  textPrimary: '#FFFFFF',
  textSecondary: '#EBEBF5',
  separator: '#38383A',
  accent: '#6F4E37',
  accentPressed: '#5E3F2C',
  danger: '#FF453A',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
} as const;

export const borderRadius = {
  card: 16,
  button: 14,
  chip: 12,
  full: 9999,
} as const;

export const typography = {
  largeTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    lineHeight: 41,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    lineHeight: 34,
  },
  headline: {
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 22,
  },
  body: {
    fontSize: 17,
    fontWeight: '400',
    lineHeight: 22,
  },
  callout: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 21,
  },
  subheadline: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 20,
  },
  footnote: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
  },
  caption: {
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 13,
  },
} as const;

export const touchTargets = {
  min: 44,
} as const;
