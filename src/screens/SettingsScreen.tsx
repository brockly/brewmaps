import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { typography, spacing } from '../theme';
import { Card } from '../components/Card';
import { SettingRow } from '../components/SettingRow';

export const SettingsScreen: React.FC = () => {
  const { colors, isDark } = useTheme();

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Settings</Text>
      </View>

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
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: spacing.lg,
    paddingBottom: spacing.sm,
  },
  title: {
    ...typography.largeTitle,
  },
  section: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.headline,
    marginBottom: spacing.md,
  },
  separator: {
    height: 1,
    marginHorizontal: spacing.lg,
  },
});
