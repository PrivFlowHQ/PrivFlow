# Design System Documentation

## Overview

PrivFlow's design system provides a comprehensive set of design tokens, themes, and reusable UI components built with React Native. The system prioritizes **privacy-first** design, **clarity**, **trust**, and **efficiency**.

## Design Principles

### Privacy-First

Visual cues showing local storage, encryption status, and data control.

### Clarity

Clean, uncluttered interface with clear information hierarchy.

### Trust

Professional, secure appearance that builds user confidence.

### Efficiency

Quick access to key features with intuitive navigation.

## Design Tokens

Design tokens are the foundation of the design system. They ensure consistency across all UI elements.

### Colors

#### Primary (Trust & Security)

- Deep blue representing trust and security
- Main: `#2196F3`
- Range: 50-900 shades

#### Secondary (Intelligence & Insights)

- Purple for intelligence and insights
- Main: `#9C27B0`
- Range: 50-900 shades

#### Accent (Success & Growth)

- Green for success and growth
- Main: `#4CAF50`
- Range: 50-900 shades

#### Neutral (Text & Backgrounds)

- Grayscale for text and backgrounds
- Range: 0-1000 (white to black)

#### Semantic Colors

- **Success**: Green for positive actions
- **Warning**: Orange for cautions
- **Error**: Red for errors
- **Info**: Blue for information

#### Privacy Indicators

- **Local**: Green for local storage
- **Cloud**: Blue for cloud sync
- **Encrypted**: Purple for encrypted data

### Typography

Based on a modular scale for consistency.

#### Font Sizes

- `xs`: 12px
- `sm`: 14px
- `base`: 16px
- `lg`: 18px
- `xl`: 20px
- `2xl`: 24px
- `3xl`: 30px
- `4xl`: 36px
- `5xl`: 48px
- `6xl`: 60px

#### Font Weights

- `light`: 300
- `regular`: 400
- `medium`: 500
- `semibold`: 600
- `bold`: 700
- `extrabold`: 800

### Spacing

Based on 4pt grid system.

- `0`: 0
- `1`: 4px
- `2`: 8px
- `3`: 12px
- `4`: 16px
- `5`: 20px
- `6`: 24px
- `8`: 32px
- `10`: 40px
- `12`: 48px
- `16`: 64px
- `20`: 80px
- `24`: 96px
- `32`: 128px

### Border Radius

- `none`: 0
- `sm`: 4px
- `base`: 8px
- `md`: 12px
- `lg`: 16px
- `xl`: 24px
- `2xl`: 32px
- `full`: 9999px (circular)

### Shadows

iOS-style shadows for depth and hierarchy.

- `none`: No shadow
- `sm`: Subtle shadow
- `base`: Standard shadow
- `md`: Medium shadow
- `lg`: Large shadow
- `xl`: Extra large shadow

### Animation

Standard durations and easing.

#### Durations

- `fast`: 150ms
- `base`: 250ms
- `slow`: 350ms
- `slower`: 500ms

## Theme System

The design system supports light and dark modes with automatic system preference detection.

### Using Theme

```tsx
import { ThemeProvider, useTheme } from './src/theme';

// Wrap your app with ThemeProvider
function App() {
  return (
    <ThemeProvider initialMode="auto">
      <YourApp />
    </ThemeProvider>
  );
}

// Use theme in components
function MyComponent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.colors.text }}>Hello</Text>
    </View>
  );
}
```

## Components

### Button

Versatile button component with multiple variants and sizes.

#### Props

- `variant`: 'primary' | 'secondary' | 'text' | 'outlined'
- `size`: 'sm' | 'md' | 'lg'
- `disabled`: boolean
- `loading`: boolean
- `fullWidth`: boolean
- `iconLeft`: ReactNode
- `iconRight`: ReactNode

#### Examples

```tsx
// Primary button
<Button onPress={() => console.log('Pressed')}>
  Click Me
</Button>

// Secondary button with icon
<Button variant="secondary" iconLeft={<Text>📋</Text>}>
  With Icon
</Button>

// Loading button
<Button loading>
  Loading...
</Button>

// Disabled button
<Button disabled>
  Disabled
</Button>
```

### Input

Versatile input field component with multiple types.

#### Props

- `label`: string
- `type`: 'text' | 'password' | 'search' | 'email' | 'number'
- `size`: 'sm' | 'md' | 'lg'
- `error`: boolean
- `errorMessage`: string
- `helperText`: string
- `fullWidth`: boolean
- `iconLeft`: ReactNode
- `iconRight`: ReactNode

#### Examples

```tsx
// Text input with label
<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
/>

// Password input with error
<Input
  label="Password"
  type="password"
  error
  errorMessage="Password is required"
/>

// Search input with icon
<Input
  type="search"
  placeholder="Search tasks..."
  iconLeft={<Text>🔍</Text>}
/>
```

### Card

Versatile card component for displaying content.

#### Props

- `variant`: 'base' | 'task' | 'event' | 'email'
- `elevation`: 'none' | 'sm' | 'base' | 'md' | 'lg' | 'xl'
- `padding`: spacing key
- `bordered`: boolean
- `privacyIndicator`: 'local' | 'cloud' | 'encrypted'
- `onPress`: function

#### Subcomponents

- `Card.Header`: Title, subtitle, and action
- `Card.Body`: Main content
- `Card.Footer`: Footer with actions

#### Examples

```tsx
// Task card with privacy indicator
<Card variant="task" privacyIndicator="local">
  <Card.Header
    title="Complete design system"
    subtitle="Due today"
  />
  <Card.Body>
    <Text>Implement all components...</Text>
  </Card.Body>
  <Card.Footer>
    <Button size="sm">Complete</Button>
  </Card.Footer>
</Card>

// Event card
<Card variant="event" elevation="md">
  <Card.Header title="Team Meeting" subtitle="2:00 PM" />
  <Card.Body>
    <Text>Discuss Q4 goals</Text>
  </Card.Body>
</Card>
```

### Loading

Displays loading state with spinner and optional message.

#### Props

- `size`: 'sm' | 'md' | 'lg'
- `message`: string
- `fullScreen`: boolean
- `color`: string

#### Examples

```tsx
// Simple loading
<Loading />

// Loading with message
<Loading message="Loading tasks..." />

// Full screen loading
<Loading size="lg" fullScreen />
```

### EmptyState

Displays empty state with icon, title, and optional action.

#### Props

- `icon`: ReactNode
- `title`: string
- `description`: string
- `actionText`: string
- `onAction`: function

#### Examples

```tsx
<EmptyState
  icon="📭"
  title="No tasks yet"
  description="Create your first task to get started"
  actionText="Create Task"
  onAction={() => console.log('Create task')}
/>
```

### ErrorState

Displays error state with retry action.

#### Props

- `icon`: ReactNode
- `title`: string (default: 'Something went wrong')
- `description`: string
- `retryText`: string (default: 'Try Again')
- `onRetry`: function

#### Examples

```tsx
<ErrorState
  title="Failed to load tasks"
  description="Unable to connect to the server"
  onRetry={() => console.log('Retry')}
/>
```

### Modal

Modal/dialog component with overlay.

#### Props

- `visible`: boolean
- `onClose`: function
- `title`: string
- `dismissOnBackdrop`: boolean (default: true)
- `showCloseButton`: boolean (default: true)

#### Subcomponents

- `Modal.Header`: Title with close button
- `Modal.Body`: Main content
- `Modal.Footer`: Footer with actions

#### Examples

```tsx
<Modal visible={isOpen} onClose={() => setIsOpen(false)} title="Delete Task">
  <Modal.Body>
    <Text>Are you sure you want to delete this task?</Text>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="text" onPress={() => setIsOpen(false)}>
      Cancel
    </Button>
    <Button variant="primary" onPress={handleDelete}>
      Delete
    </Button>
  </Modal.Footer>
</Modal>
```

### ListItem

List item component for displaying content in lists.

#### Props

- `title`: string
- `subtitle`: string
- `iconLeft`: ReactNode
- `iconRight`: ReactNode
- `showChevron`: boolean
- `badge`: ReactNode
- `onPress`: function

#### Examples

```tsx
<ListItem
  title="Tasks"
  subtitle="5 pending"
  iconLeft={<Text>📋</Text>}
  showChevron
  onPress={() => console.log('Navigate to tasks')}
/>

<ListItem
  title="Settings"
  iconLeft={<Text>⚙️</Text>}
  badge={<Text style={{ color: 'red' }}>New</Text>}
  showChevron
  onPress={() => console.log('Navigate to settings')}
/>
```

### Badge

Small count and label indicator.

#### Props

- `variant`: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
- `size`: 'sm' | 'md' | 'lg'
- `dot`: boolean (indicator only, no text)

#### Examples

```tsx
// Number badge
<Badge>5</Badge>

// Status badge
<Badge variant="success">Active</Badge>

// Warning badge
<Badge variant="warning">Beta</Badge>

// Dot indicator
<Badge dot variant="success" />

// With list item
<ListItem
  title="Notifications"
  badge={<Badge variant="error">3</Badge>}
/>
```

## Accessibility

All components include accessibility support:

- **Proper roles**: Button, header, etc.
- **Labels**: All interactive elements have labels
- **States**: Disabled, selected, etc.
- **Touch targets**: Minimum 44x44 points
- **Color contrast**: WCAG AA compliant

## Best Practices

### Using Design Tokens

Always use design tokens instead of hardcoded values:

```tsx
// ✅ Good
<View style={{ padding: theme.spacing[4] }}>

// ❌ Bad
<View style={{ padding: 16 }}>
```

### Component Composition

Use component composition for complex UIs:

```tsx
<Card>
  <Card.Header title="Task" />
  <Card.Body>
    <Input label="Task Name" />
  </Card.Body>
  <Card.Footer>
    <Button>Save</Button>
  </Card.Footer>
</Card>
```

### Theme Usage

Always use theme colors:

```tsx
const { theme } = useTheme();

// ✅ Good
<Text style={{ color: theme.colors.text }}>

// ❌ Bad
<Text style={{ color: '#000' }}>
```

## Badge

Small count and label indicator.

### Props

- `variant`: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
- `size`: 'sm' | 'md' | 'lg'
- `dot`: boolean (indicator only, no text)

### Examples

```tsx
// Number badge
<Badge>5</Badge>

// Status badge
<Badge variant="success">Active</Badge>

// Warning badge
<Badge variant="warning">Beta</Badge>

// Dot indicator
<Badge dot variant="success" />

// With list item
<ListItem
  title="Notifications"
  badge={<Badge variant="error">3</Badge>}
/>
```

## Future Enhancements

- Icon library integration
- Bottom navigation component
- Top navigation/header component
- Toast notifications
- Avatar component
- Chip component
- Progress indicators
- Tabs component
- Accordion component
