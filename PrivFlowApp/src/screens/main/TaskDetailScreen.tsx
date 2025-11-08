import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TasksStackScreenProps } from '../../navigation/types';

type Props = TasksStackScreenProps<'TaskDetail'>;

/**
 * TaskDetail Screen - Task detail placeholder
 */
export function TaskDetailScreen({ route, navigation }: Props) {
  const { taskId } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task Detail</Text>
      <Text style={styles.subtitle}>Task ID: {taskId}</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Title:</Text>
        <Text style={styles.value}>Sample Task</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Status:</Text>
        <Text style={styles.value}>Pending</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Description:</Text>
        <Text style={styles.value}>Task details will be shown here</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 24,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
