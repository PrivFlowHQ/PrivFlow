# Component API Consistency Guidelines

## Overview

This document ensures all PrivFlow UI components follow consistent patterns for props, naming conventions, and behaviors.

## Naming Conventions

### Prop Names

**Interactive Props:**
- ✅ Use `onPress` for all press handlers (React Native standard)
- ❌ Don't use `onClick` (web-only)
- ✅ Use `onClose` for dismissing components
- ✅ Use `onAction` for generic actions in feedback components

**Visual Variants:**
- ✅ Use `variant` for component style variants
- ✅ Use `size` for component size variants ('sm', 'md', 'lg')
- ✅ Use `elevation` for shadow levels
- ❌ Don't use `type` (conflicts with HTML input type)

**State Props:**
- ✅ Use `disabled` for disabled state (boolean)
- ✅ Use `loading` for loading state (boolean)
- ✅ Use `error` for error state (boolean)
- ✅ Use `errorMessage` for error text (string)

**Content Props:**
- ✅ Use `children` for main content
- ✅ Use `title` for primary text
- ✅ Use `subtitle` for secondary text
- ✅ Use `description` for descriptive text
- ✅ Use `label` for form field labels

**Icon Props:**
- ✅ Use `icon` for single icon
- ✅ Use `iconLeft` and `iconRight` for positioned icons
- ✅ Accept ReactNode to support custom icons

### Accessibility Props

All interactive components must support:
- `testID` - for automated testing
- `accessibilityLabel` - for screen readers
- `accessibilityHint` - for additional context (optional)

## Size Standards

All components with size variants must use:
- `sm` (small): Minimum 32px height
- `md` (medium): Minimum 44px height (WCAG recommended)
- `lg` (large): Minimum 52px height

**Default:** Always use `md` as the default size.

## Variant Standards

### Button Variants
- `primary` - Main call-to-action (filled, high contrast)
- `secondary` - Secondary actions (filled, medium contrast)
- `outlined` - Less prominent actions (border only)
- `text` - Lowest prominence (text only, no background)

### Card Variants
- `base` - Default card (neutral)
- `task` - Task-specific styling (accent border)
- `event` - Event-specific styling (primary border)
- `email` - Email-specific styling (secondary border)

### Badge Variants
- `primary` - Default badge
- `secondary` - Alternative style
- `success` - Positive status
- `warning` - Caution status
- `error` - Error/alert status
- `info` - Informational status

## State Management

### Disabled State
All interactive components must:
- Accept `disabled` prop (boolean)
- Apply 50% opacity when disabled
- Prevent interaction when disabled
- Announce disabled state to screen readers

### Loading State
Components with async actions must:
- Accept `loading` prop (boolean)
- Show ActivityIndicator when loading
- Prevent interaction when loading
- Announce busy state to screen readers

### Error State
Form components must:
- Accept `error` prop (boolean)
- Accept `errorMessage` prop (string)
- Display error message below field
- Use error color from theme
- Clear error on focus (optional)

## Privacy Indicators

Components displaying user data must support:
- `privacyIndicator` prop with values:
  - `'local'` - Green indicator (data stored locally)
  - `'cloud'` - Blue indicator (data synced to cloud)
  - `'encrypted'` - Purple indicator (data encrypted)
- Visual indicator as 4px left border
- Works in both light and dark themes

**Components with privacy indicators:**
- Card
- ListItem (future)
- Any component displaying user data

## Composition Pattern

Components with complex structure use subcomponents:

### Card
```tsx
<Card>
  <Card.Header title="..." subtitle="..." action={<Button />} />
  <Card.Body>Content</Card.Body>
  <Card.Footer>Actions</Card.Footer>
</Card>
```

### Modal
```tsx
<Modal visible={true} onClose={() => {}}>
  <Modal.Header title="..." />
  <Modal.Body>Content</Modal.Body>
  <Modal.Footer>Actions</Modal.Footer>
</Modal>
```

## Theme Integration

All components must:
- Import and use `useTheme` hook
- Use theme colors instead of hardcoded values
- Use theme spacing instead of hardcoded numbers
- Support both light and dark modes
- Use theme typography for text

**Example:**
```tsx
const { theme } = useTheme();
<View style={{ 
  backgroundColor: theme.colors.surface,
  padding: theme.spacing[4]
}}>
```

## Testing Requirements

Each component must have tests for:
1. **Rendering** - Component renders without crashing
2. **Props** - All props work as expected
3. **Variants** - All variants render correctly
4. **Sizes** - All sizes render correctly
5. **States** - Disabled, loading, error states
6. **Interaction** - onPress handlers work
7. **Accessibility** - ARIA roles, labels, states
8. **Theme** - Works in light and dark mode

## Documentation Requirements

Each component must have:
1. **JSDoc comment** with description
2. **Props interface** with all props documented
3. **Usage examples** in JSDoc
4. **Examples in DESIGN_SYSTEM.md**

## Checklist for New Components

When creating a new component:

- [ ] Follow naming conventions (variant, size, onPress)
- [ ] Support standard sizes (sm, md, lg) if interactive
- [ ] Implement disabled state with 50% opacity
- [ ] Implement loading state if async
- [ ] Add accessibility props (testID, accessibilityLabel)
- [ ] Use theme for all colors and spacing
- [ ] Support light and dark modes
- [ ] Add privacy indicator if displays user data
- [ ] Write comprehensive tests (min 5 tests)
- [ ] Document in DESIGN_SYSTEM.md
- [ ] Add usage examples in JSDoc

## Examples

### Good Example (Button)
```tsx
<Button 
  variant="primary"  // ✅ Consistent naming
  size="md"          // ✅ Standard sizes
  onPress={handlePress}  // ✅ React Native convention
  disabled={isDisabled}  // ✅ Standard state
  loading={isLoading}    // ✅ Standard state
  accessibilityLabel="Submit form"  // ✅ Accessibility
>
  Submit
</Button>
```

### Bad Example
```tsx
<Button 
  type="primary"     // ❌ Should be 'variant'
  buttonSize="medium"  // ❌ Should be 'size="md"'
  onClick={handlePress}  // ❌ Should be 'onPress'
  isDisabled={true}  // ❌ Should be 'disabled'
>
  Submit
</Button>
```

## Migration Guide

If updating existing components:
1. Add size variants if missing
2. Ensure onPress (not onClick)
3. Add accessibility props
4. Use theme consistently
5. Add privacy indicators if needed
6. Update tests
7. Update documentation
