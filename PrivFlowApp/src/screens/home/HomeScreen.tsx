/**
 * Home Screen
 * Lightweight dashboard showing AI-like insights across Email, Calendar, Tasks
 */

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import type { HomeStackScreenProps } from '../../navigation/types';
import { useTheme } from '../../theme';
import { InsightsService, type Insight } from '../../services/InsightsService';
import { InsightsBanner } from '../../components/insights/InsightsBanner';
import { EmailService } from '../../services/EmailService';
import { CalendarService } from '../../services/CalendarService';
import { TaskService } from '../../services/TaskService';
import logger from '../../utils/logger';

export const HomeScreen: React.FC<HomeStackScreenProps<'Home'>> = () => {
  const { theme } = useTheme();
  const [emailInsights, setEmailInsights] = useState<Insight[]>([]);
  const [calendarInsights, setCalendarInsights] = useState<Insight[]>([]);
  const [taskInsights, setTaskInsights] = useState<Insight[]>([]);

  const [counts, setCounts] = useState({
    emails: 0,
    events: 0,
    tasks: 0,
  });

  useEffect(() => {
    try {
      setEmailInsights(InsightsService.computeEmailInsights());
      setCalendarInsights(InsightsService.computeCalendarInsights());
      setTaskInsights(InsightsService.computeTaskInsights());
      setCounts({
        emails: EmailService.getAllEmailsSnapshot().length,
        events: CalendarService.getAllEventsSnapshot().length,
        tasks: TaskService.getAllTasksSnapshot().length,
      });
    } catch (e) {
      logger.debug('HomeScreen failed to compute insights', { error: e });
    }
  }, []);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Overview</Text>

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Email
      </Text>
      <InsightsBanner items={emailInsights} />

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Calendar
      </Text>
      <InsightsBanner items={calendarInsights} />

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Tasks
      </Text>
      <InsightsBanner items={taskInsights} />

      <View
        style={[
          styles.card,
          {
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surfaceSecondary,
          },
        ]}
      >
        <Text style={[styles.cardText, { color: theme.colors.textSecondary }]}>
          Data snapshot — Emails: {counts.emails} · Events: {counts.events} ·
          Tasks: {counts.tasks}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: '700',
    margin: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  card: {
    margin: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    padding: 12,
  },
  cardText: {
    fontSize: 12,
  },
});
