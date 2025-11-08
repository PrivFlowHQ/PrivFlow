import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { EmailStackScreenProps } from '../../navigation/types';

type Props = EmailStackScreenProps<'EmailDetail'>;

/**
 * EmailDetail Screen - Email detail placeholder
 */
export function EmailDetailScreen({ route, navigation }: Props) {
  const { emailId } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Email Detail</Text>
      <Text style={styles.subtitle}>Email ID: {emailId}</Text>

      <View style={styles.section}>
        <Text style={styles.label}>From:</Text>
        <Text style={styles.value}>sender@example.com</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Subject:</Text>
        <Text style={styles.value}>Sample Email Subject</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Date:</Text>
        <Text style={styles.value}>Today, 10:30 AM</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Body:</Text>
        <Text style={styles.bodyText}>
          Email content will be displayed here. This is a placeholder for the
          email body content.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
  },
  bodyText: {
    fontSize: 16,
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 24,
    marginBottom: 24,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
