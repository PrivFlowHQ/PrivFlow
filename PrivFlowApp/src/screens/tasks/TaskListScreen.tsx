/**
 * Task List Screen
 * Shows tasks with lightweight AI insights banner
 */

import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import type { TaskStackScreenProps } from '../../navigation/types';
import { useTheme } from '../../theme';
import { TaskService } from '../../services/TaskService';
import type { Task } from '../../models/Task';
import { InsightsService, type Insight } from '../../services/InsightsService';
import { InsightsBanner } from '../../components/insights/InsightsBanner';
import logger from '../../utils/logger';

export const TaskListScreen: React.FC<
  TaskStackScreenProps<'TaskList'>
> = () => {
  const { theme } = useTheme();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [insights, setInsights] = useState<Insight[]>([]);

  useEffect(() => {
    let results: Realm.Results<Task> | null = null;
    try {
      logger.debug('TaskListScreen effect starting');
      results = TaskService.getAllTasksLive();
      const update = () => {
        const snapshot = Array.from(results as Realm.Results<Task>);
        setTasks(snapshot);
        try {
          logger.debug('TaskListScreen updated from Realm', {
            count: snapshot.length,
          });
        } catch (e) {
          logger.debug('TaskListScreen non-fatal error in logging', {
            error: e,
          });
        }
        try {
          setInsights(InsightsService.computeTaskInsights());
        } catch (e) {
          logger.debug('TaskListScreen non-fatal error in insights update', {
            error: e,
          });
        }
      };
      update();
      if (results && 'addListener' in results) {
        (results as any).addListener(update);
      }
    } catch (e) {
      logger.debug('TaskListScreen failed to load tasks', { error: e });
      setTasks([]);
    }
    return () => {
      try {
        const anyRes: any = results;
        if (anyRes && typeof anyRes.removeAllListeners === 'function') {
          anyRes.removeAllListeners();
        }
      } catch (e) {
        logger.debug('TaskListScreen cleanup failed', { error: e });
      }
    };
  }, []);

  const renderItem = ({ item }: { item: Task }) => (
    <View style={[styles.item, { borderBottomColor: theme.colors.border }]}>
      <View style={styles.row}>
        <Text
          style={[styles.title, { color: theme.colors.text }]}
          numberOfLines={1}
        >
          {item.title}
        </Text>
        <Text style={[styles.meta, { color: theme.colors.textSecondary }]}>
          {item.priority ? `P${item.priority}` : 'P4'}
        </Text>
      </View>
      {item.dueDate ? (
        <Text style={[styles.meta, { color: theme.colors.textSecondary }]}>
          Due {item.dueDate.toLocaleDateString()}
        </Text>
      ) : null}
    </View>
  );

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <InsightsBanner items={insights} />
      <FlatList
        data={tasks}
        keyExtractor={t => t._id.toHexString()}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  item: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  meta: { fontSize: 12 },
});
