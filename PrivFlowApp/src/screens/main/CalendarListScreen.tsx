import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { CalendarStackScreenProps } from '../../navigation/types';

type Props = CalendarStackScreenProps<'CalendarList'>;

/**
 * CalendarList Screen - Calendar view placeholder
 */
export function CalendarListScreen({ navigation }: Props) {
  const mockEvents = [
    { id: '1', title: 'Team Meeting', time: '10:00 AM' },
    { id: '2', title: 'Project Review', time: '2:00 PM' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calendar</Text>
      <FlatList
        data={mockEvents}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.eventItem}
            onPress={() =>
              navigation.navigate('CalendarEventDetail', { eventId: item.id })
            }
          >
            <Text style={styles.eventTitle}>{item.title}</Text>
            <Text style={styles.eventTime}>{item.time}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No calendar events</Text>
        }
      />
    </View>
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
  eventItem: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginBottom: 12,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  eventTime: {
    fontSize: 14,
    color: '#666',
  },
  emptyText: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginTop: 32,
  },
});
