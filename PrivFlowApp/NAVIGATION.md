# Navigation Architecture Documentation

## Overview

PrivFlow uses React Navigation v6 for all app navigation. The architecture is designed to be type-safe, scalable, and maintainable.

## Navigation Structure

### Root Stack Navigator

The root navigator controls the high-level flow between authentication and the main application.

```typescript
RootStackNavigator
├── Auth (AuthStackNavigator)
└── Main (MainTabNavigator)
```

**File**: `src/navigation/RootStackNavigator.tsx`

### Auth Stack Navigator

Handles the authentication flow before users can access the main app.

```typescript
AuthStackNavigator
├── Onboarding
├── BiometricAuth
└── PinSetup
```

**File**: `src/navigation/AuthStackNavigator.tsx`

**Flow**:
1. New users see Onboarding first
2. Users proceed to BiometricAuth
3. If biometric fails, fallback to PinSetup
4. After successful auth, navigate to Main app

### Main Tab Navigator

The main application interface with bottom tabs.

```typescript
MainTabNavigator (Bottom Tabs)
├── HomeTab (HomeStackNavigator)
├── CalendarTab (CalendarStackNavigator)
├── TasksTab (TasksStackNavigator)
├── EmailTab (EmailStackNavigator)
└── SettingsTab (SettingsStackNavigator)
```

**File**: `src/navigation/MainTabNavigator.tsx`

### Feature Stack Navigators

Each tab has its own stack navigator for managing screens within that feature.

#### Home Stack
```typescript
HomeStackNavigator
└── Home (Dashboard)
```

**File**: `src/navigation/HomeStackNavigator.tsx`

#### Calendar Stack
```typescript
CalendarStackNavigator
├── CalendarList
└── CalendarEventDetail (param: eventId)
```

**File**: `src/navigation/CalendarStackNavigator.tsx`

#### Tasks Stack
```typescript
TasksStackNavigator
├── TaskList
├── TaskDetail (param: taskId)
└── AddTask (Modal)
```

**File**: `src/navigation/TasksStackNavigator.tsx`

#### Email Stack
```typescript
EmailStackNavigator
├── EmailList
└── EmailDetail (param: emailId)
```

**File**: `src/navigation/EmailStackNavigator.tsx`

#### Settings Stack
```typescript
SettingsStackNavigator
├── SettingsList
├── SecuritySettings
├── PrivacySettings
├── NotificationSettings
└── AccountSettings
```

**File**: `src/navigation/SettingsStackNavigator.tsx`

## Type Safety

All navigation is fully typed using TypeScript. Types are defined in `src/navigation/types.ts`.

### Example Usage

```typescript
import { HomeStackScreenProps } from '../../navigation/types';

type Props = HomeStackScreenProps<'Home'>;

function HomeScreen({ navigation }: Props) {
  // navigation is fully typed
  navigation.navigate('CalendarTab');
}
```

### Screen Props Helpers

For each navigator, there are screen props helpers:

- `RootStackScreenProps<ScreenName>`
- `AuthStackScreenProps<ScreenName>`
- `MainTabScreenProps<ScreenName>`
- `HomeStackScreenProps<ScreenName>`
- `CalendarStackScreenProps<ScreenName>`
- `TasksStackScreenProps<ScreenName>`
- `EmailStackScreenProps<ScreenName>`
- `SettingsStackScreenProps<ScreenName>`

## Deep Linking

### Supported Schemes

- `privflow://` - Custom URL scheme
- `https://privflow.app` - Web URLs

### Route Examples

```
Auth Flow:
privflow://onboarding
privflow://auth/biometric
privflow://auth/pin

Main App:
privflow://home
privflow://calendar
privflow://calendar/event/123
privflow://tasks
privflow://tasks/456
privflow://tasks/add
privflow://email
privflow://email/789
privflow://settings
privflow://settings/security
privflow://settings/privacy
privflow://settings/notifications
privflow://settings/account
```

### Configuration

Deep linking is configured in `src/navigation/navigationConfig.ts`.

## Navigation State Persistence

Navigation state is automatically persisted to AsyncStorage and restored on app restart.

### Key Features

- Automatic save on state change
- Automatic restore on app start
- Graceful error handling
- Can be cleared when needed

### API

```typescript
import {
  saveNavigationState,
  restoreNavigationState,
  clearNavigationState,
} from './navigation/navigationConfig';

// Save (happens automatically)
await saveNavigationState(state);

// Restore (happens automatically on app start)
const state = await restoreNavigationState();

// Clear (useful for logout)
await clearNavigationState();
```

## Modal Screens

Some screens are presented as modals for a better UX.

### Current Modals

- `AddTask` - Slide up modal for adding new tasks

### Creating a Modal

```typescript
<Stack.Screen
  name="ModalScreen"
  component={ModalScreenComponent}
  options={{
    presentation: 'transparentModal',
    headerShown: false,
    animation: 'slide_from_bottom',
  }}
/>
```

## App Shell Components

### LoadingOverlay

Global loading indicator that can be shown from anywhere.

```typescript
import { LoadingOverlay } from './components/LoadingOverlay';

<LoadingOverlay visible={isLoading} message="Loading..." />
```

### Toast Notifications

Global toast system with 4 types.

```typescript
import { useToast } from './contexts/ToastContext';

const { showToast } = useToast();

showToast({
  message: 'Task created successfully!',
  type: 'success',
  duration: 3000,
});
```

**Types**: `'success' | 'error' | 'warning' | 'info'`

## Gesture Navigation

### iOS

- Native swipe back gesture enabled automatically
- Works on all stack navigators

### Android

- Hardware back button supported
- Follows Android navigation patterns

## Adding New Screens

### 1. Add Type Definition

```typescript
// src/navigation/types.ts
export type YourStackParamList = {
  ScreenName: { paramName: string }; // with params
  AnotherScreen: undefined; // no params
};
```

### 2. Create Screen Component

```typescript
// src/screens/feature/YourScreen.tsx
import { YourStackScreenProps } from '../../navigation/types';

type Props = YourStackScreenProps<'ScreenName'>;

export function YourScreen({ route, navigation }: Props) {
  const { paramName } = route.params;
  // ...
}
```

### 3. Add to Navigator

```typescript
// src/navigation/YourStackNavigator.tsx
<Stack.Screen name="ScreenName" component={YourScreen} />
```

### 4. Add Deep Link (optional)

```typescript
// src/navigation/navigationConfig.ts
screens: {
  ScreenName: 'path/:paramName',
}
```

## Testing Navigation

Navigation is tested in `src/__tests__/navigation/`.

### Example Test

```typescript
import { saveNavigationState } from '../../navigation/navigationConfig';

it('should save navigation state', async () => {
  const mockState = { index: 0, routes: [{ name: 'Home' }] };
  await saveNavigationState(mockState);
  expect(AsyncStorage.setItem).toHaveBeenCalled();
});
```

## Best Practices

1. **Always use TypeScript types** for navigation
2. **Keep navigators focused** - one responsibility per navigator
3. **Use stack navigators** for related screens
4. **Use modals** for temporary overlays
5. **Handle back button** gracefully
6. **Test navigation flows** in integration tests
7. **Document new routes** in deep linking config
8. **Use navigation guards** for protected routes (coming soon)

## Future Enhancements

- [ ] Replace emoji icons with vector icons (react-native-vector-icons)
- [ ] Add navigation performance monitoring
- [ ] Implement navigation guards for protected routes
- [ ] Add navigation analytics
- [ ] Create navigation animations library
- [ ] Add skeleton screens during navigation
- [ ] Implement shared element transitions

## Troubleshooting

### Common Issues

**Issue**: TypeScript errors on navigation prop
**Solution**: Make sure you're using the correct screen props type

**Issue**: Deep link not working
**Solution**: Check that the route is defined in navigationConfig.ts

**Issue**: Navigation state not persisting
**Solution**: Check AsyncStorage permissions and availability

**Issue**: Back button not working
**Solution**: Ensure react-native-gesture-handler is properly linked

## Resources

- [React Navigation Documentation](https://reactnavigation.org/)
- [TypeScript Guide](https://reactnavigation.org/docs/typescript/)
- [Deep Linking Guide](https://reactnavigation.org/docs/deep-linking/)
- [State Persistence](https://reactnavigation.org/docs/state-persistence/)
