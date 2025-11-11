/**
 * Root Navigator
 *
 * Top-level navigator that handles:
 * - Auth flow vs Main app flow
 * - Modal screens
 * - Navigation state persistence
 * - Deep linking
 */

import React, { useEffect, useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import {
  NavigationContainer,
  type NavigationState,
} from '@react-navigation/native';
import type { RootStackParamList } from './types';
import { AuthStackNavigator } from './stacks/AuthStack';
import { MainTabNavigator } from './MainTabNavigator';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import {
  linking,
  restoreNavigationState,
  saveNavigationState,
  clearNavigationState,
} from './navigationUtils';
import { useTheme } from '../theme';

const Stack = createStackNavigator<RootStackParamList>();

/**
 * Placeholder modal components
 */
const AddTaskModal = () => (
  <PlaceholderScreen title="Add Task" description="Create a new task" />
);

const CalendarEventModal = () => (
  <PlaceholderScreen
    title="Calendar Event"
    description="View or edit calendar event"
  />
);

interface RootNavigatorProps {
  isAuthenticated?: boolean;
}

export const RootNavigator: React.FC<RootNavigatorProps> = ({
  isAuthenticated = false,
}) => {
  const { theme } = useTheme();
  const [initialState, setInitialState] = useState<
    NavigationState | undefined
  >();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const restoreState = async () => {
      try {
        const savedState = await restoreNavigationState();
        if (savedState) {
          // Validate that the restored state is compatible with current auth status
          // If user is logged out but state contains Main stack, clear it
          const stateRootName = savedState.routes?.[0]?.name;
          if (!isAuthenticated && stateRootName === 'Main') {
            console.warn(
              '[Navigation] Clearing incompatible navigation state (logged out with Main stack)',
            );
            await clearNavigationState();
            setInitialState(undefined);
          } else if (isAuthenticated && stateRootName === 'Auth') {
            console.warn(
              '[Navigation] Clearing incompatible navigation state (logged in with Auth stack)',
            );
            await clearNavigationState();
            setInitialState(undefined);
          } else {
            setInitialState(savedState);
          }
        }
      } catch (error) {
        console.warn('[Navigation] Failed to restore state:', error);
      } finally {
        setIsReady(true);
      }
    };

    restoreState();
  }, [isAuthenticated]);

  if (!isReady) {
    return null; // Or a loading screen
  }

  return (
    <NavigationContainer
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      linking={linking as any} // Type casting to avoid complex type issues with nested navigators
      initialState={initialState}
      onStateChange={saveNavigationState}
      theme={{
        dark: theme.mode === 'dark',
        colors: {
          primary: theme.colors.primary,
          background: theme.colors.background,
          card: theme.colors.surface,
          text: theme.colors.text,
          border: theme.colors.border,
          notification: theme.colors.error,
        },
      }}
    >
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          presentation: 'card',
        }}
      >
        {!isAuthenticated ? (
          // Auth flow
          <Stack.Screen name="Auth" component={AuthStackNavigator} />
        ) : (
          // Main app flow
          <>
            <Stack.Screen name="Main" component={MainTabNavigator} />
            {/* Modal screens */}
            <Stack.Group
              screenOptions={{
                presentation: 'modal',
                headerShown: true,
                headerStyle: {
                  backgroundColor: theme.colors.surface,
                },
                headerTintColor: theme.colors.text,
              }}
            >
              <Stack.Screen
                name="AddTaskModal"
                component={AddTaskModal}
                options={{ title: 'Add Task' }}
              />
              <Stack.Screen
                name="CalendarEventModal"
                component={CalendarEventModal}
                options={{ title: 'Calendar Event' }}
              />
            </Stack.Group>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
