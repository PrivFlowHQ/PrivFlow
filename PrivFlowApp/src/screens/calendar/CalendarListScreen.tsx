/**
 * Calendar List Screen
 * Shows upcoming calendar events from the local metadata store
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
import type { CalendarStackScreenProps } from '../../navigation/types';
import { useTheme } from '../../theme';
import { CalendarService } from '../../services/CalendarService';
import type { CalendarEvent } from '../../models/CalendarEvent';
import { Loading } from '../../components/ui/Loading';
import { EmptyState } from '../../components/ui/EmptyState';
import logger from '../../utils/logger';
import { InsightsService, type Insight } from '../../services/InsightsService';
import { InsightsBanner } from '../../components/insights/InsightsBanner';

export const CalendarListScreen: React.FC<
  CalendarStackScreenProps<'CalendarList'>
> = () => {
  const { theme } = useTheme();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [insights, setInsights] = useState<Insight[]>([]);

  useEffect(() => {
    let realmResults: Realm.Results<CalendarEvent> | null = null;

    try {
      logger.debug('CalendarListScreen effect starting');
      realmResults = CalendarService.getAllEventsLive();

      const updateFromResults = () => {
        try {
          if (!realmResults || typeof realmResults.length !== 'number') {
            logger.warn(
              'CalendarListScreen: realmResults not available or invalid',
            );
            return;
          }

          const snapshot = Array.from(
            realmResults as Realm.Results<CalendarEvent>,
          );
          setEvents(snapshot);
          logger.debug('CalendarListScreen updated from Realm', {
            count: snapshot.length,
          });

          // Compute insights after updating events
          try {
            const ins = InsightsService.computeCalendarInsights();
            setInsights(ins);
          } catch (e) {
            logger.debug(
              'CalendarListScreen non-fatal error in insights update',
              { error: e },
            );
          }
        } catch (innerError) {
          logger.warn('CalendarListScreen failed to build snapshot', {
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
          'CalendarListScreen: realmResults has no addListener; live updates disabled',
        );
      }
    } catch (error) {
      logger.warn('CalendarListScreen failed to load events', {
        message: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      });
      setEvents([]);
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
        logger.warn('CalendarListScreen cleanup failed', {
          message:
            cleanupError instanceof Error
              ? cleanupError.message
              : String(cleanupError),
        });
      }
    };
  }, []);

  const renderItem: ListRenderItem<CalendarEvent> = ({ item }) => {
    const startTime = item.startTime.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    const endTime = item.endTime.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    return (
      <View
        style={[
          styles.itemContainer,
          { borderBottomColor: theme.colors.border },
        ]}
      >
        <View style={styles.headerRow}>
          <Text
            style={[styles.title, { color: theme.colors.text }]}
            numberOfLines={1}
          >
            {item.title}
          </Text>
          <Text
            style={[styles.time, { color: theme.colors.textSecondary }]}
            numberOfLines={1}
          >
            {`${startTime} · ${endTime}`}
          </Text>
        </View>
        {item.location ? (
          <Text
            style={[styles.location, { color: theme.colors.textSecondary }]}
            numberOfLines={1}
          >
            {item.location}
          </Text>
        ) : null}
      </View>
    );
  };

  if (isLoading) {
    return <Loading fullScreen message="Loading calendar events..." />;
  }

  if (!events.length) {
    return (
      <EmptyState
        title="No calendar events yet"
        description="Use the Seed demo data option in Settings to generate example events."
      />
    );
  }

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <InsightsBanner items={insights} />
      <FlatList
        data={events}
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  time: {
    fontSize: 12,
  },
  location: {
    fontSize: 12,
  },
});
