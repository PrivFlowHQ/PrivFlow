import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SettingsStackScreenProps } from '../../navigation/types';

type Props = SettingsStackScreenProps<'SettingsList'>;

/**
 * SettingsList Screen - Main settings list
 */
export function SettingsListScreen({ navigation }: Props) {
  const settingsOptions = [
    { key: 'security', title: 'Security', screen: 'SecuritySettings' as const },
    { key: 'privacy', title: 'Privacy', screen: 'PrivacySettings' as const },
    {
      key: 'notifications',
      title: 'Notifications',
      screen: 'NotificationSettings' as const,
    },
    { key: 'account', title: 'Account', screen: 'AccountSettings' as const },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      {settingsOptions.map(option => (
        <TouchableOpacity
          key={option.key}
          style={styles.settingItem}
          onPress={() => navigation.navigate(option.screen)}
        >
          <Text style={styles.settingText}>{option.title}</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.footer}>
        <Text style={styles.version}>PrivFlow v0.0.1</Text>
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
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginBottom: 12,
  },
  settingText: {
    fontSize: 16,
    fontWeight: '600',
  },
  arrow: {
    fontSize: 24,
    color: '#666',
  },
  footer: {
    marginTop: 32,
    alignItems: 'center',
  },
  version: {
    fontSize: 12,
    color: '#999',
  },
});
