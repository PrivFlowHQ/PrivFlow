# Navigation Architecture Documentation

## Overview

PrivFlow uses React Navigation v6+ for app navigation. The architecture is designed to be type-safe, maintainable, and follows React Navigation best practices.

## Navigation Structure

### Root Navigator
- **Type**: Stack Navigator
- **Purpose**: Top-level navigation that switches between Auth and Main flows
- **Features**:
  - Navigation state persistence
  - Deep linking support
  - Modal presentation
  - Theme integration

### Auth Stack
Handles authentication flows before accessing the main app.

**Screens**:
- `BiometricAuth` - Face ID/Touch ID authentication
- `PinSetup` - PIN code setup
- `Onboarding` - Welcome and onboarding flow

### Main Tab Navigator
Bottom tab navigation for the main app sections.

**Tabs**:
1. **Home** - Dashboard and overview
2. **Calendar** - Calendar events and schedule
3. **Tasks** - Task management
4. **Email** - Email inbox and messages
5. **Settings** - App settings and preferences

### Stack Navigators per Tab

Each tab has its own stack navigator for nested navigation:

#### Home Stack
- `Home` - Main dashboard

#### Calendar Stack
- `CalendarList` - Calendar view
- `CalendarEventDetail` - Event details

#### Task Stack
- `TaskList` - List of tasks
- `TaskDetail` - Task details

#### Email Stack
- `EmailList` - Email inbox
- `EmailDetail` - Email details

#### Settings Stack
- `Settings` - Main settings
- `SettingsPrivacy` - Privacy settings
- `SettingsAppearance` - Theme and display
- `SettingsNotifications` - Notification settings
- `SettingsAccount` - Account settings
- `SettingsAbout` - About the app

### Modal Screens
Presented as modals on top of the main flow:
- `AddTaskModal` - Create new task
- `CalendarEventModal` - Create/edit calendar event

## Type Safety

All navigation is fully type-safe using TypeScript.

### Navigation Props
Each screen receives typed navigation and route props:

```typescript
import type { TaskStackScreenProps } from '../navigation/types';

type Props = TaskStackScreenProps<'TaskDetail'>;

const TaskDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { taskId } = route.params; // Type-safe params
  // ...
};
```

### Navigation Actions
Navigation actions are type-checked:

```typescript
// Type-safe navigation
navigation.navigate('TaskDetail', { taskId: '123' });

// Type error - missing required param
navigation.navigate('TaskDetail'); // Error!
```

## Deep Linking

### URL Structure
- `privflow://` - App scheme
- `https://privflow.app` - Web URL

### Routes
- `privflow://auth/biometric` - Biometric auth
- `privflow://home` - Home screen
- `privflow://tasks/:taskId` - Task detail
- `privflow://calendar/event/:eventId` - Calendar event
- `privflow://email/:emailId` - Email detail
- `privflow://settings` - Settings

### Configuration
Deep linking is configured in `navigationUtils.ts` with the `linking` object.

## Navigation State Persistence

Navigation state is automatically saved and restored across app restarts.

**Storage Key**: `@PrivFlow:navigationState`

**Functions**:
- `saveNavigationState(state)` - Saves current state
- `restoreNavigationState()` - Restores saved state
- `clearNavigationState()` - Clears saved state

## Platform-Specific Features

### Android
- Hardware back button handled automatically
- Custom hook: `useAndroidBackButton`

### iOS
- Gesture-based navigation (swipe back)
- Native support from React Navigation

## App Shell Components

### LoadingOverlay
Global loading overlay that can be shown on top of any screen.

```typescript
<LoadingOverlay visible={isLoading} message="Loading data..." />
```

### Toast
Temporary notification messages at the bottom of the screen.

```typescript
<Toast
  visible={showToast}
  message="Task created successfully"
  type="success"
  duration={3000}
  onDismiss={() => setShowToast(false)}
/>
```

**Types**: `success`, `error`, `warning`, `info`

## Usage Examples

### Navigate to Screen
```typescript
navigation.navigate('TaskDetail', { taskId: '123' });
```

### Go Back
```typescript
navigation.goBack();
```

### Navigate to Nested Screen
```typescript
navigation.navigate('TasksTab', {
  screen: 'TaskDetail',
  params: { taskId: '123' }
});
```

### Open Modal
```typescript
navigation.navigate('AddTaskModal', { defaultDate: '2024-01-01' });
```

### Check if Can Go Back
```typescript
if (navigation.canGoBack()) {
  navigation.goBack();
}
```

## Adding New Screens

1. **Add screen to types**:
   ```typescript
   // In navigation/types.ts
   export type TaskStackParamList = {
     TaskList: undefined;
     TaskDetail: { taskId: string };
     TaskEdit: { taskId: string }; // New screen
   };
   ```

2. **Create screen component**:
   ```typescript
   // In screens/tasks/TaskEditScreen.tsx
   import type { TaskStackScreenProps } from '../../navigation/types';
   
   export const TaskEditScreen: React.FC<TaskStackScreenProps<'TaskEdit'>> = ({
     route,
     navigation,
   }) => {
     const { taskId } = route.params;
     // ...
   };
   ```

3. **Add to stack navigator**:
   ```typescript
   // In navigation/stacks/TaskStack.tsx
   <Stack.Screen
     name="TaskEdit"
     component={TaskEditScreen}
     options={{ title: 'Edit Task' }}
   />
   ```

4. **Add deep linking** (optional):
   ```typescript
   // In navigation/navigationUtils.ts
   TasksTab: {
     screens: {
       TaskList: 'tasks',
       TaskDetail: 'tasks/:taskId',
       TaskEdit: 'tasks/:taskId/edit', // New route
     },
   },
   ```

## Testing

Navigation is tested at multiple levels:

1. **Unit Tests**: Navigation utilities and state persistence
2. **Component Tests**: Individual screen components
3. **Integration Tests**: Full navigation flows (future)

See `src/__tests__/navigation/` for navigation tests.

## Future Enhancements

- [ ] Add email compose modal
- [ ] Implement actual auth screens (replace placeholders)
- [ ] Add animation customization per screen
- [ ] Implement navigation analytics
- [ ] Add gesture recognizers for custom interactions
- [ ] Screen-specific back button overrides
- [ ] Navigation guards for protected routes

## Best Practices

1. **Always use typed navigation props** - Ensures type safety
2. **Keep navigation logic in screens** - Don't pass navigation props down
3. **Use linking for external access** - Support deep linking from notifications
4. **Test navigation flows** - Ensure all paths work correctly
5. **Handle back button** - Ensure proper back navigation on Android
6. **Save navigation state** - For better UX across app restarts
7. **Use modals for temporary actions** - Create/edit operations
8. **Keep stacks shallow** - Avoid deeply nested navigation

## Resources

- [React Navigation Documentation](https://reactnavigation.org/)
- [TypeScript Guide](https://reactnavigation.org/docs/typescript)
- [Deep Linking Guide](https://reactnavigation.org/docs/deep-linking)
