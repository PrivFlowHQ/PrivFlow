import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AuthStackScreenProps } from '../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

type Props = AuthStackScreenProps<'BiometricAuth'>;
type RootNavigation = NativeStackNavigationProp<RootStackParamList>;

/**
 * BiometricAuth Screen - Placeholder for biometric authentication
 * This will be fully implemented in Phase 1 Issue #23
 */
export function BiometricAuthScreen({ navigation }: Props) {
  const rootNavigation = useNavigation<RootNavigation>();

  const handleBiometricSuccess = () => {
    // Navigate to main app after successful authentication
    rootNavigation.reset({
      index: 0,
      routes: [{ name: 'Main' }],
    });
  };

  const handlePinFallback = () => {
    navigation.navigate('PinSetup');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Biometric Authentication</Text>
      <Text style={styles.subtitle}>Placeholder Screen</Text>
      <Text style={styles.description}>
        Face ID / Touch ID / Fingerprint authentication will be implemented here
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleBiometricSuccess}>
        <Text style={styles.buttonText}>Simulate Success (Skip to App)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={handlePinFallback}
      >
        <Text style={styles.buttonText}>Use PIN Instead</Text>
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
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: '#666',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
