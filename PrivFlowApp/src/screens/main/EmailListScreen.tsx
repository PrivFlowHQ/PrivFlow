import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { EmailStackScreenProps } from '../../navigation/types';

type Props = EmailStackScreenProps<'EmailList'>;

/**
 * EmailList Screen - Email/Inbox list placeholder
 */
export function EmailListScreen({ navigation }: Props) {
  const mockEmails = [
    { id: '1', subject: 'Weekly Report', sender: 'team@example.com' },
    { id: '2', subject: 'Project Update', sender: 'manager@example.com' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inbox</Text>

      <FlatList
        data={mockEmails}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.emailItem}
            onPress={() =>
              navigation.navigate('EmailDetail', { emailId: item.id })
            }
          >
            <Text style={styles.emailSubject}>{item.subject}</Text>
            <Text style={styles.emailSender}>{item.sender}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No emails</Text>}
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
  emailItem: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginBottom: 12,
  },
  emailSubject: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  emailSender: {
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
