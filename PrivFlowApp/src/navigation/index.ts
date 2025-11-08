/**
 * Navigation exports
 * Central export point for all navigation-related components and utilities
 */

export { AppNavigation } from './AppNavigation';
export { RootStackNavigator } from './RootStackNavigator';
export { AuthStackNavigator } from './AuthStackNavigator';
export { MainTabNavigator } from './MainTabNavigator';
export { HomeStackNavigator } from './HomeStackNavigator';
export { CalendarStackNavigator } from './CalendarStackNavigator';
export { TasksStackNavigator } from './TasksStackNavigator';
export { EmailStackNavigator } from './EmailStackNavigator';
export { SettingsStackNavigator } from './SettingsStackNavigator';

export {
  linking,
  saveNavigationState,
  restoreNavigationState,
  clearNavigationState,
} from './navigationConfig';

export * from './types';
