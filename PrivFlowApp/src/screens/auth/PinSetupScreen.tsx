import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AuthStackScreenProps } from '../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

type Props = AuthStackScreenProps<'PinSetup'>;
type RootNavigation = NativeStackNavigationProp<RootStackParamList>;

/**
 * PinSetup Screen - Placeholder for PIN setup
 * This will be fully implemented in Phase 1 Issue #25
 */
export function PinSetupScreen({}: Props) {
  const rootNavigation = useNavigation<RootNavigation>();

  const handlePinSetup = () => {
    // Navigate to main app after PIN setup
    rootNavigation.reset({
      index: 0,
      routes: [{ name: 'Main' }],
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Set Up PIN</Text>
      <Text style={styles.subtitle}>Placeholder Screen</Text>
      <Text style={styles.description}>
        4-6 digit PIN entry with PBKDF2 key derivation will be implemented here
      </Text>

      <TouchableOpacity style={styles.button} onPress={handlePinSetup}>
        <Text style={styles.buttonText}>Simulate PIN Setup (Skip to App)</Text>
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
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginBottom: 32,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
