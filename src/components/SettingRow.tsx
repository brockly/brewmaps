import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { typography, spacing, touchTargets } from '../theme';

interface SettingRowProps {
  title: string;
  value?: string;
  onPress?: () => void;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

export const SettingRow: React.FC<SettingRowProps> = ({
  title,
  value,
  onPress,
  icon,
  style,
}) => {
  const { colors } = useTheme();

  const content = (
    <View style={[styles.row, style]}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
      {value && <Text style={[styles.value, { color: colors.textSecondary }]}>{value}</Text>}
      {onPress && <Text style={[styles.chevron, { color: colors.textSecondary }]}>›</Text>}
    </View>
  );

  if (onPress) {
    return <TouchableOpacity onPress={onPress}>{content}</TouchableOpacity>;
  }

  return content;
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    minHeight: touchTargets.min,
  },
  iconContainer: {
    marginRight: spacing.lg,
  },
  title: {
    ...typography.body,
    flex: 1,
  },
  value: {
    ...typography.body,
    marginRight: spacing.sm,
  },
  chevron: {
    ...typography.body,
    fontSize: 20,
    fontWeight: '300',
  },
});
