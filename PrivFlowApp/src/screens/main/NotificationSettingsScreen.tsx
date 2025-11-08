import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SettingsStackScreenProps } from '../../navigation/types';

type Props = SettingsStackScreenProps<'NotificationSettings'>;

/**
 * NotificationSettings Screen - Notification settings placeholder
 */
export function NotificationSettingsScreen({}: Props) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Notification Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Task Notifications</Text>
        <Text style={styles.sectionText}>
          • Due date reminders{'\n'}• Task completion alerts{'\n'}• Priority
          task notifications
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Calendar Notifications</Text>
        <Text style={styles.sectionText}>
          • Event reminders{'\n'}• 15 minutes before{'\n'}• 1 hour before
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Email Notifications</Text>
        <Text style={styles.sectionText}>
          • New email alerts{'\n'}• VIP sender notifications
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
