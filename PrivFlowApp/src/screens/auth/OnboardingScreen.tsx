import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AuthStackScreenProps } from '../../navigation/types';

type Props = AuthStackScreenProps<'Onboarding'>;

/**
 * Onboarding Screen - Placeholder for app onboarding
 * This will be fully implemented in future phases
 */
export function OnboardingScreen({ navigation }: Props) {
  const handleGetStarted = () => {
    navigation.navigate('BiometricAuth');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to PrivFlow</Text>
      <Text style={styles.subtitle}>Your Privacy-First AI Chief of Staff</Text>
      <Text style={styles.description}>
        Manage your tasks, calendar, and emails with complete privacy and
        security
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginBottom: 32,
    maxWidth: 300,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
