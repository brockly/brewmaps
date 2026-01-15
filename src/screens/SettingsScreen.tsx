import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { useTheme } from '../theme/useTheme';
import { typography, spacing } from '../theme';
import { Card } from '../components/Card';
import { SettingRow } from '../components/SettingRow';

interface SettingsScreenProps {
  onClose?: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onClose }) => {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      {/* Header with Done button */}
      <View style={[styles.header, { borderBottomColor: colors.separator }]}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Settings</Text>
        {onClose && (
          <TouchableOpacity onPress={onClose} style={styles.doneButton}>
            <Text style={[styles.doneButtonText, { color: colors.accent }]}>Done</Text>
          </TouchableOpacity>
        )}
      </View>

      <BottomSheetScrollView 
        contentContainerStyle={styles.scrollContent}
      >
        {/* Discovery Section */}
        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Discovery</Text>
          <SettingRow title="Search Radius" value="5 miles" />
          <View style={[styles.separator, { backgroundColor: colors.separator }]} />
          <SettingRow title="Open Now Only" value="Off" />
        </Card>

        {/* Map Section */}
        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Map</Text>
          <SettingRow title="Map Style" value="Standard" />
          <View style={[styles.separator, { backgroundColor: colors.separator }]} />
          <SettingRow title="Show My Location" value="On" />
        </Card>

        {/* App Preferences Section */}
        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>App Preferences</Text>
          <SettingRow title="Default Navigation" value="Apple Maps" />
          <View style={[styles.separator, { backgroundColor: colors.separator }]} />
          <SettingRow title="Units" value="Miles" />
          <View style={[styles.separator, { backgroundColor: colors.separator }]} />
          <SettingRow title="Theme" value={isDark ? 'Dark' : 'Light'} />
        </Card>

        {/* Data & Privacy Section */}
        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Data & Privacy</Text>
          <SettingRow title="Location Permission" value="While Using" />
          <View style={[styles.separator, { backgroundColor: colors.separator }]} />
          <SettingRow title="Clear Saved Locations" />
        </Card>

        {/* About Section */}
        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>About</Text>
          <SettingRow title="Version" value="1.0.0" />
          <View style={[styles.separator, { backgroundColor: colors.separator }]} />
          <SettingRow title="Privacy Policy" />
          <View style={[styles.separator, { backgroundColor: colors.separator }]} />
          <SettingRow title="Send Feedback" />
          <View style={[styles.separator, { backgroundColor: colors.separator }]} />
          <SettingRow title="Rate BrewMaps" />
        </Card>
      </BottomSheetScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: spacing.lg,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.5,
  },
  title: {
    ...typography.title,
    fontSize: 28,
  },
  doneButton: {
    padding: spacing.xs,
  },
  doneButtonText: {
    ...typography.body,
    fontWeight: '600',
    fontSize: 17,
  },
  scrollContent: {
    paddingBottom: 100,
    paddingTop: spacing.md,
  },
  section: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.headline,
    marginBottom: spacing.md,
    marginLeft: spacing.xs,
  },
  separator: {
    height: 1,
    marginHorizontal: spacing.lg,
  },
});
