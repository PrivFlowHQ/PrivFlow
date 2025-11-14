/**
 * Root Navigator
 *
 * Top-level navigator that handles:
 * - Auth flow vs Main app flow
 * - Modal screens
 * - Navigation state persistence
 * - Deep linking
 */

/* eslint-disable prettier/prettier */
import React, { useEffect, useMemo, useState } from 'react';
import { AppState } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  NavigationContainer,
  type NavigationState,
  useNavigationContainerRef,
} from '@react-navigation/native';
import type { RootStackParamList } from './types';
import { AuthStackNavigator } from './stacks/AuthStack';
import { MainTabNavigator } from './MainTabNavigator';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import logger from '../utils/logger';
import { LoadingOverlay } from '../components/shell';
import {
  linking,
  restoreNavigationState,
  saveNavigationState,
  clearNavigationState,
} from './navigationUtils';
import { useTheme } from '../theme';
import debounce from '../utils/debounce';
import SecurityEvents from '../utils/securityEvents';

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
  const navigationRef = useNavigationContainerRef();
  const [initialState, setInitialState] = useState<
    NavigationState | undefined
  >();
  const [isReady, setIsReady] = useState(false);

  // Restore navigation state on mount only
  useEffect(() => {
    const restoreState = async () => {
      try {
        const savedState = await restoreNavigationState();
        if (savedState) {
          setInitialState(savedState);
          SecurityEvents.emitEvent('navigation.restore');
        }
      } catch (error) {
        logger.warn('Failed to restore state', { error });
      } finally {
        setIsReady(true);
      }
    };

    restoreState();
  }, []);

  // Clear incompatible state when auth status changes
  useEffect(() => {
    if (!isReady || !navigationRef.isReady()) return;

    const checkAndClearIncompatibleState = async () => {
      if (initialState) {
        const stateRootName = initialState.routes?.[0]?.name;
        if (
          (!isAuthenticated && stateRootName === 'Main') ||
          (isAuthenticated && stateRootName === 'Auth')
        ) {
          logger.warn('Clearing incompatible navigation state');
          SecurityEvents.emitEvent('navigation.incompatibleCleared', {
            stateRootName,
            target: isAuthenticated ? 'Main' : 'Auth',
          });
          await clearNavigationState();
          // Use resetRoot instead of setInitialState to properly reset navigation
          navigationRef.resetRoot({
            index: 0,
            routes: [{ name: isAuthenticated ? 'Main' : 'Auth' }],
          });
          // Clear initialState to prevent redundant reset attempts on effect re-runs
          setInitialState(undefined);
        }
      }
    };

    checkAndClearIncompatibleState();
  }, [isAuthenticated, isReady, initialState, navigationRef]);

  const debouncedSave = useMemo(() => debounce(saveNavigationState, 800), []);

  // Flush debounced navigation state when app goes to background or on unmount
  useEffect(() => {
    const sub = AppState.addEventListener('change', state => {
      if (state === 'background') {
        debouncedSave.flush();
      }
    });
    return () => {
      sub.remove();
      debouncedSave.flush();
    };
  }, [debouncedSave]);

  if (!isReady) {
    return <LoadingOverlay visible={true} message="Initializing..." />;
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      linking={linking as any} // Type casting to avoid complex type issues with nested navigators
      initialState={initialState}
      onStateChange={debouncedSave}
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
        fonts: {
          regular: {
            fontFamily: 'System',
            fontWeight: '400',
          },
          medium: {
            fontFamily: 'System',
            fontWeight: '500',
          },
          bold: {
            fontFamily: 'System',
            fontWeight: '700',
          },
          heavy: {
            fontFamily: 'System',
            fontWeight: '800',
          },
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
