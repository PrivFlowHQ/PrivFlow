import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SettingsStackScreenProps } from '../../navigation/types';

type Props = SettingsStackScreenProps<'PrivacySettings'>;

/**
 * PrivacySettings Screen - Privacy settings placeholder
 */
export function PrivacySettingsScreen({}: Props) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Privacy Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Screen Protection</Text>
        <Text style={styles.sectionText}>
          • Screenshot prevention{'\n'}• Background blur{'\n'}• Screen capture
          detection
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Privacy</Text>
        <Text style={styles.sectionText}>
          • Local-only storage{'\n'}• No cloud sync{'\n'}• Encrypted database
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
