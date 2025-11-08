import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SettingsStackScreenProps } from '../../navigation/types';

type Props = SettingsStackScreenProps<'AccountSettings'>;

/**
 * AccountSettings Screen - Account settings placeholder
 */
export function AccountSettingsScreen({}: Props) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Account Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile</Text>
        <Text style={styles.sectionText}>
          • Name{'\n'}• Email{'\n'}• Profile photo
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Management</Text>
        <Text style={styles.sectionText}>
          • Export data{'\n'}• Clear local data{'\n'}• Delete account
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  section: {
    marginBottom: 24,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
