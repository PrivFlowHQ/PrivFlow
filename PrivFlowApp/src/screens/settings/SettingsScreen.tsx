/**
 * Settings Screen
 * Main settings screen (placeholder)
 */

import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
} from 'react-native';
import type { SettingsStackScreenProps } from '../../navigation/types';
import { useTheme } from '../../theme';
import { seedDevData } from '../../dev/seed';
import { initializeDatabase, clearDatabase } from '../../database';
import logger from '../../utils/logger';
import { Toast } from '../../components/shell/Toast';

export const SettingsScreen: React.FC<
  SettingsStackScreenProps<'Settings'>
> = () => {
  const { theme, themeMode, toggleTheme } = useTheme();

  const [isSeeding, setIsSeeding] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    type?: 'success' | 'error' | 'warning' | 'info';
  }>({ visible: false, message: '' });

  const isDark = themeMode === 'dark';

  return (
    <>
      <ScrollView
        style={{ flex: 1, backgroundColor: theme.colors.background }}
        contentContainerStyle={styles.container}
      >
        <Text style={[styles.title, { color: theme.colors.text }]}>
          Settings
        </Text>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.colors.text }]}>
            Theme
          </Text>
          <View style={styles.row}>
            <Text
              style={[styles.themeText, { color: theme.colors.textSecondary }]}
            >
              {isDark ? 'Dark mode' : 'Light mode'}
            </Text>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ true: theme.colors.primary, false: '#ccc' }}
            />
          </View>
        </View>

        <Text
          style={[styles.helperText, { color: theme.colors.textSecondary }]}
        >
          Theme can also follow system appearance in future versions.
        </Text>

        {__DEV__ && (
          <View style={styles.devSection}>
            <Text style={[styles.sectionLabel, { color: theme.colors.text }]}>
              Developer tools
            </Text>
            <TouchableOpacity
              style={[
                styles.seedButton,
                { backgroundColor: theme.colors.primary },
              ]}
              disabled={isSeeding}
              onPress={async () => {
                try {
                  setIsSeeding(true);
                  await seedDevData();
                  logger.info('Dev data seeded from Settings screen');
                  setToast({
                    visible: true,
                    message: 'Demo data seeded',
                    type: 'success',
                  });
                } catch (error) {
                  logger.warn('Dev data seeding failed from Settings screen', {
                    error,
                  });
                  setToast({
                    visible: true,
                    message: 'Seeding failed',
                    type: 'error',
                  });
                } finally {
                  setIsSeeding(false);
                }
              }}
            >
              <Text style={styles.seedButtonText}>
                {isSeeding ? 'Seeding demo data…' : 'Seed demo data'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.clearButton,
                {
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.surface,
                },
              ]}
              disabled={isClearing}
              onPress={async () => {
                try {
                  setIsClearing(true);
                  await initializeDatabase();
                  clearDatabase();
                  logger.info('Dev data cleared from Settings screen');
                  setToast({
                    visible: true,
                    message: 'All local data cleared',
                    type: 'info',
                  });
                } catch (error) {
                  logger.warn('Dev data clearing failed from Settings screen', {
                    error,
                  });
                  setToast({
                    visible: true,
                    message: 'Clear failed',
                    type: 'error',
                  });
                } finally {
                  setIsClearing(false);
                }
              }}
            >
              <Text
                style={[styles.clearButtonText, { color: theme.colors.text }]}
              >
                {isClearing ? 'Clearing data…' : 'Clear dev data'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast({ visible: false, message: '' })}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingBottom: 48,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 24,
  },
  section: {
    paddingVertical: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e0e0e0',
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  themeText: {
    fontSize: 16,
  },
  helperText: {
    marginTop: 12,
    fontSize: 12,
  },
  devSection: {
    marginTop: 32,
  },
  seedButton: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  clearButton: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
  },
  clearButtonText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  seedButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
});
