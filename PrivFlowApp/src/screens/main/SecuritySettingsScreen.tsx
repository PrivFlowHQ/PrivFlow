import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SettingsStackScreenProps } from '../../navigation/types';

type Props = SettingsStackScreenProps<'SecuritySettings'>;

/**
 * SecuritySettings Screen - Security settings placeholder
 */
export function SecuritySettingsScreen({}: Props) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Security Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Authentication</Text>
        <Text style={styles.sectionText}>
          • Biometric authentication{'\n'}• PIN protection{'\n'}• Auto-lock
          settings
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Encryption</Text>
        <Text style={styles.sectionText}>
          • AES-256 encryption enabled{'\n'}• Secure key storage{'\n'}•
          End-to-end encryption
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
