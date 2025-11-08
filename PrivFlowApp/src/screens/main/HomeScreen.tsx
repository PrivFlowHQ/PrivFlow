import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { HomeStackScreenProps } from '../../navigation/types';

type Props = HomeStackScreenProps<'Home'>;

/**
 * Home/Dashboard Screen - Main landing screen after authentication
 */
export function HomeScreen({}: Props) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>Welcome to PrivFlow</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Overview</Text>
          <Text style={styles.sectionContent}>
            • No upcoming tasks{'\n'}• No calendar events{'\n'}• No new emails
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <Text style={styles.sectionContent}>
            Navigate using the bottom tabs to:{'\n'}• View your calendar{'\n'}•
            Manage tasks{'\n'}• Check emails{'\n'}• Adjust settings
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
