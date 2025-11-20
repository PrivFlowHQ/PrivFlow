/**
 * Email List Screen
 * Shows list of emails from local metadata store
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  type ListRenderItem,
} from 'react-native';
import Realm from 'realm';
import type { EmailStackScreenProps } from '../../navigation/types';
import { useTheme } from '../../theme';
import { EmailService } from '../../services/EmailService';
import type { EmailMetadata } from '../../models/EmailMetadata';
import { Loading } from '../../components/ui/Loading';
import { EmptyState } from '../../components/ui/EmptyState';
import logger from '../../utils/logger';
import { InsightsService, type Insight } from '../../services/InsightsService';
import { InsightsBanner } from '../../components/insights/InsightsBanner';

export const EmailListScreen: React.FC<
  EmailStackScreenProps<'EmailList'>
> = () => {
  const { theme } = useTheme();
  const [emails, setEmails] = useState<EmailMetadata[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [insights, setInsights] = useState<Insight[]>([]);

  useEffect(() => {
    let realmResults: Realm.Results<EmailMetadata> | null = null;

    try {
      logger.debug('EmailListScreen effect starting');
      realmResults = EmailService.getAllEmails();

      const updateFromResults = () => {
        try {
          if (!realmResults || typeof realmResults.length !== 'number') {
            logger.warn(
              'EmailListScreen: realmResults not available or invalid',
            );
            return;
          }

          const snapshot = Array.from(
            realmResults as Realm.Results<EmailMetadata>,
          );
          setEmails(snapshot);
          logger.debug('EmailListScreen updated from Realm', {
            count: snapshot.length,
          });
          try {
            setInsights(InsightsService.computeEmailInsights());
          } catch (e) {
            logger.debug('EmailListScreen non-fatal error in insights update', {
              error: e,
            });
          }
        } catch (innerError) {
          logger.warn('EmailListScreen failed to build snapshot', {
            message:
              innerError instanceof Error
                ? innerError.message
                : String(innerError),
          });
        }
      };

      // Initial load
      updateFromResults();

      // Subscribe to live changes when supported
      if (realmResults && 'addListener' in realmResults) {
        realmResults.addListener(updateFromResults);
      } else {
        logger.warn(
          'EmailListScreen: realmResults has no addListener; live updates disabled',
        );
      }
    } catch (error) {
      logger.warn('EmailListScreen failed to load emails', {
        message: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      });
      setEmails([]);
    } finally {
      setIsLoading(false);
    }

    return () => {
      try {
        if (!realmResults) return;

        const anyResults: any = realmResults;

        if (typeof anyResults.isValid === 'function' && !anyResults.isValid()) {
          return;
        }

        if (typeof anyResults.removeAllListeners === 'function') {
          anyResults.removeAllListeners();
        }
      } catch (cleanupError) {
        logger.warn('EmailListScreen cleanup failed', {
          message:
            cleanupError instanceof Error
              ? cleanupError.message
              : String(cleanupError),
        });
      }
    };
  }, []);

  const renderItem: ListRenderItem<EmailMetadata> = ({ item }) => {
    const isUnread = !item.isRead;

    return (
      <View
        style={[
          styles.itemContainer,
          { borderBottomColor: theme.colors.border },
        ]}
      >
        <View style={styles.itemHeaderRow}>
          <Text
            style={[
              styles.from,
              {
                color: theme.colors.text,
                fontWeight: isUnread ? '700' : '500',
              },
            ]}
            numberOfLines={1}
          >
            {item.from}
          </Text>
          <Text
            style={[styles.time, { color: theme.colors.textSecondary }]}
            numberOfLines={1}
          >
            {item.timestamp.toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        </View>
        <Text
          style={[
            styles.subject,
            {
              color: theme.colors.text,
              fontWeight: isUnread ? '700' : '500',
            },
          ]}
          numberOfLines={1}
        >
          {item.subject}
        </Text>
        <Text
          style={[styles.snippet, { color: theme.colors.textSecondary }]}
          numberOfLines={1}
        >
          {item.isStarred ? '★ ' : ''}
          {(item.labels ?? []).join(', ')}
        </Text>
      </View>
    );
  };

  if (isLoading) {
    return <Loading fullScreen message="Loading email metadata..." />;
  }

  if (!emails.length) {
    return (
      <EmptyState
        title="No email metadata yet"
        description="Use the Seed demo data option in Settings to generate example messages."
      />
    );
  }

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <InsightsBanner items={insights} />
      <FlatList
        data={emails}
        keyExtractor={item => item._id.toHexString()}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  itemContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  itemHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  from: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  time: {
    fontSize: 12,
  },
  subject: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  snippet: {
    fontSize: 12,
  },
});
