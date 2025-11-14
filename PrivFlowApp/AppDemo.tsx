/**
 * Design System Demo
 *
 * Demonstrates all components from the design system
 */

import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import logger from './src/utils/logger';
import { ThemeProvider, useTheme } from './src/theme';
import {
  Button,
  Input,
  Card,
  Loading,
  EmptyState,
  ErrorState,
  Modal,
  ListItem,
  Badge,
} from './src/components/ui';

/**
 * Renders a themed gallery demonstrating all design system UI components.
 *
 * The component displays examples of Buttons, Inputs, Cards, ListItems, Badges,
 * Modal, Loading, EmptyState, and ErrorState using the current theme. It
 * includes a theme toggle and local modal state; interactive actions trigger
 * logging where appropriate.
 *
 * @returns The demo UI as a React element
 */
function DesignSystemDemo() {
  const { theme, toggleTheme, themeMode } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={[styles.section, { padding: theme.spacing[4] }]}>
        {/* Header */}
        <Text
          style={[
            styles.header,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize['3xl'],
              fontWeight: theme.typography.fontWeight.bold,
              marginBottom: theme.spacing[2],
            },
          ]}
        >
          PrivFlow Design System
        </Text>
        <Text
          style={[
            styles.subheader,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.typography.fontSize.base,
              marginBottom: theme.spacing[6],
            },
          ]}
        >
          A comprehensive component library
        </Text>

        {/* Theme Toggle */}
        <Button onPress={toggleTheme} variant="outlined">
          {`Current: ${themeMode} mode`}
        </Button>

        {/* Buttons Section */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.semibold,
              marginTop: theme.spacing[6],
              marginBottom: theme.spacing[3],
            },
          ]}
        >
          Buttons
        </Text>
        <View style={[styles.row, { gap: theme.spacing[2] }]}>
          <Button variant="primary" size="sm">
            Primary
          </Button>
          <Button variant="secondary" size="sm">
            Secondary
          </Button>
          <Button variant="outlined" size="sm">
            Outlined
          </Button>
          <Button variant="text" size="sm">
            Text
          </Button>
        </View>

        {/* Inputs Section */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.semibold,
              marginTop: theme.spacing[6],
              marginBottom: theme.spacing[3],
            },
          ]}
        >
          Inputs
        </Text>
        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
          helperText="We'll never share your email"
        />
        <Input label="Password" type="password" placeholder="Enter password" />

        {/* Cards Section */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.semibold,
              marginTop: theme.spacing[6],
              marginBottom: theme.spacing[3],
            },
          ]}
        >
          Cards
        </Text>

        <Card variant="task" privacyIndicator="local">
          <Card.Header title="Complete Design System" subtitle="Due today" />
          <Card.Body>
            <Text style={{ color: theme.colors.textSecondary }}>
              Implement all core components with tests
            </Text>
          </Card.Body>
          <Card.Footer>
            <Button size="sm">Mark Complete</Button>
          </Card.Footer>
        </Card>

        <View style={{ height: theme.spacing[3] }} />

        <Card variant="event" elevation="md">
          <Card.Header title="Team Meeting" subtitle="Today at 2:00 PM" />
          <Card.Body>
            <Text style={{ color: theme.colors.textSecondary }}>
              Discuss Q4 goals and roadmap
            </Text>
          </Card.Body>
        </Card>

        {/* List Items Section */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.semibold,
              marginTop: theme.spacing[6],
              marginBottom: theme.spacing[3],
            },
          ]}
        >
          List Items
        </Text>
        <View
          style={[
            styles.listContainer,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.md,
            },
          ]}
        >
          <ListItem
            title="Tasks"
            subtitle="5 pending"
            iconLeft={<Text style={styles.icon}>📋</Text>}
            badge={<Badge variant="primary">5</Badge>}
            showChevron
          />
          <ListItem
            title="Calendar"
            subtitle="3 events today"
            iconLeft={<Text style={styles.icon}>📅</Text>}
            badge={<Badge variant="info">3</Badge>}
            showChevron
          />
          <ListItem
            title="Settings"
            iconLeft={<Text style={styles.icon}>⚙️</Text>}
            badge={<Badge dot variant="success" />}
            showChevron
          />
        </View>

        {/* Badges Section */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.semibold,
              marginTop: theme.spacing[6],
              marginBottom: theme.spacing[3],
            },
          ]}
        >
          Badges
        </Text>
        <View style={[styles.row, { gap: theme.spacing[2] }]}>
          <Badge variant="primary">5</Badge>
          <Badge variant="success">New</Badge>
          <Badge variant="warning">Beta</Badge>
          <Badge variant="error">!</Badge>
          <Badge dot variant="success" />
        </View>

        {/* Modal Demo */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.semibold,
              marginTop: theme.spacing[6],
              marginBottom: theme.spacing[3],
            },
          ]}
        >
          Modal
        </Text>
        <Button onPress={() => setModalVisible(true)}>Open Modal</Button>

        <Modal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          title="Confirm Action"
        >
          <Modal.Body>
            <Text style={{ color: theme.colors.text }}>
              Are you sure you want to proceed with this action?
            </Text>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="text" onPress={() => setModalVisible(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onPress={() => {
                setModalVisible(false);
                logger.info('Modal confirmed action');
              }}
            >
              Confirm
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Loading State */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.semibold,
              marginTop: theme.spacing[6],
              marginBottom: theme.spacing[3],
            },
          ]}
        >
          Loading State
        </Text>
        <Loading message="Loading your tasks..." />

        {/* Empty State */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.semibold,
              marginTop: theme.spacing[6],
              marginBottom: theme.spacing[3],
            },
          ]}
        >
          Empty State
        </Text>
        <EmptyState
          icon="📭"
          title="No tasks yet"
          description="Create your first task to get started"
          actionText="Create Task"
          onAction={() => logger.info('Create task action invoked')}
        />

        {/* Error State */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.semibold,
              marginTop: theme.spacing[6],
              marginBottom: theme.spacing[3],
            },
          ]}
        >
          Error State
        </Text>
        <ErrorState
          title="Failed to load"
          description="Unable to connect to the server"
          onRetry={() => logger.warn('Retry action triggered after failure')}
        />

        <View style={{ height: theme.spacing[10] }} />
      </View>
    </ScrollView>
  );
}

/**
 * Root application component that provides theme context and renders the design system demo.
 *
 * @returns The app's root React element: a ThemeProvider initialized to `"auto"` wrapping the DesignSystemDemo component.
 */
export default function App() {
  return (
    <ThemeProvider initialMode="auto">
      <DesignSystemDemo />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {},
  header: {},
  subheader: {},
  sectionTitle: {},
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  listContainer: {
    overflow: 'hidden',
  },
  icon: {
    fontSize: 24,
  },
});
