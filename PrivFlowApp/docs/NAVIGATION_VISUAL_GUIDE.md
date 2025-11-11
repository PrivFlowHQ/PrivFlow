# Navigation Architecture Visual Guide

## Navigation Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                     Root Navigator                          │
│                    (Stack Navigator)                        │
└─────────────────────────────────────────────────────────────┘
                          │
          ┌───────────────┴───────────────┐
          │                               │
    ┌─────▼──────┐                ┌──────▼──────┐
    │ Auth Stack │                │ Main Stack  │
    │  (Stack)   │                │   (Tabs)    │
    └────────────┘                └─────────────┘
          │                               │
    ┌─────┼──────┬──────────┐            │
    │     │      │          │            │
┌───▼──┐ │  ┌───▼───┐  ┌───▼────┐       │
│Biometric│  │  PIN  │  │Onboard-│       │
│  Auth   │  │ Setup │  │  ing   │       │
└─────────┘  └───────┘  └────────┘       │
                                          │
                    ┌─────────────────────┼──────────────┬─────────────┬──────────────┐
                    │                     │              │             │              │
              ┌─────▼─────┐         ┌────▼─────┐  ┌─────▼─────┐ ┌────▼──────┐ ┌─────▼─────┐
              │ Home Tab  │         │Calendar  │  │ Tasks Tab │ │ Email Tab │ │Settings   │
              │  (Stack)  │         │   Tab    │  │  (Stack)  │ │  (Stack)  │ │ Tab       │
              └───────────┘         │ (Stack)  │  └───────────┘ └───────────┘ │ (Stack)   │
                    │               └──────────┘        │             │        └───────────┘
                    │                    │              │             │              │
              ┌─────▼─────┐         ┌────┴─────┐  ┌─────┴─────┐ ┌────┴─────┐ ┌─────┴─────┐
              │   Home    │         │Calendar  │  │Task List  │ │Email List│ │ Settings  │
              │ Dashboard │         │   List   │  │           │ │          │ │           │
              └───────────┘         └──────────┘  └───────────┘ └──────────┘ └───────────┘
                                          │              │             │              │
                                    ┌─────▼─────┐  ┌─────▼─────┐ ┌────▼─────┐       │
                                    │  Event    │  │   Task    │ │  Email   │       │
                                    │  Detail   │  │  Detail   │ │  Detail  │       │
                                    └───────────┘  └───────────┘ └──────────┘       │
                                                                                     │
                    ┌────────────────────────────────────────────────────────────────┘
                    │
    ┌───────────────┼────────────┬──────────────┬──────────────┬──────────────┐
    │               │            │              │              │              │
┌───▼──────┐   ┌───▼──────┐ ┌──▼──────┐  ┌────▼─────┐   ┌────▼──────┐  ┌───▼─────┐
│ Privacy  │   │Appearance│ │Notifica-│  │ Account  │   │  About    │  │  ...    │
│ Settings │   │          │ │  tions  │  │          │   │           │  │         │
└──────────┘   └──────────┘ └─────────┘  └──────────┘   └───────────┘  └─────────┘


                    ┌─────────────────────────────────────────────┐
                    │        Modal Screens (Overlay)              │
                    ├─────────────────────────────────────────────┤
                    │  • Add Task Modal                           │
                    │  • Calendar Event Modal                     │
                    │  • (Future modals)                          │
                    └─────────────────────────────────────────────┘
```

## Tab Bar (Bottom Navigation)

```
┌──────────────────────────────────────────────────────────────────┐
│                         Tab Bar                                  │
├────────┬────────┬────────┬────────┬────────────────────────────┤
│  🏠   │  📅   │  ✓    │  ✉️   │  ⚙️                         │
│ Home  │Calendar│ Tasks │ Email  │ Settings                     │
└────────┴────────┴────────┴────────┴───────────────────────────┘
```

## User Flow Examples

### Viewing a Task
```
Home Tab → Task List → Task Detail
   ↓         ↓            ↓
[Tap]   [Tap task]   [View details]
```

### Creating a Task
```
Any Screen → Add Task Modal → Save → Task Detail
     ↓            ↓            ↓          ↓
[Tap +]    [Fill form]    [Submit]  [View created]
```

### Settings Flow
```
Settings Tab → Privacy Settings
     ↓              ↓
[Navigate]    [Change options]
                   ↓
              [Go back]
```

### Authentication Flow
```
App Launch → Biometric Auth → Main App
     ↓            ↓              ↓
[Check auth] [Authenticate] [Access granted]
```

## Deep Link Examples

```
privflow://home
  └─> Opens Home screen

privflow://tasks/abc123
  └─> Opens Task Detail for task abc123

privflow://calendar/event/xyz789
  └─> Opens Calendar Event Detail for event xyz789

privflow://settings/privacy
  └─> Opens Privacy Settings

https://privflow.app/email/message456
  └─> Opens Email Detail for message456
```

## Navigation Patterns

### Stack Navigation (Nested Screens)
```
Screen A → Screen B → Screen C
   ↓         ↓          ↓
[Navigate] [Navigate] [Back]
                        ↓
Screen A ← Screen B ←───┘
```

### Tab Navigation (Peer Screens)
```
Home ←→ Calendar ←→ Tasks ←→ Email ←→ Settings
  ↓        ↓         ↓        ↓          ↓
[Switch tabs freely without losing state]
```

### Modal Navigation (Temporary Screens)
```
Current Screen
     ↓
  [Action]
     ↓
Modal Screen (overlays current)
     ↓
  [Save/Cancel]
     ↓
Back to Current Screen
```

## State Persistence

```
App Session 1:
  Home → Calendar → Task Detail (id: 123)
                         ↓
                    [App closed]

App Session 2:
  [App opened] → Restores to: Task Detail (id: 123)
                                    ↓
                              [Continue from where left off]
```

## Component Hierarchy

```
App.tsx
  └─ SafeAreaProvider
      └─ ThemeProvider
          └─ StatusBar
          └─ ErrorBoundary
              └─ BiometricPrompt
                  └─ RootNavigator
                      └─ NavigationContainer
                          └─ Root Stack Navigator
                              ├─ Auth Stack
                              ├─ Main Tab Navigator
                              └─ Modal Screens
          └─ PrivacyBlur
```

## Screen Relationship Matrix

```
              Home  Calendar  Tasks  Email  Settings  Modals
─────────────┼──────┼────────┼──────┼──────┼─────────┼──────
Home         │  -   │  Tab   │ Tab  │ Tab  │  Tab    │ Modal
Calendar     │ Tab  │   -    │ Tab  │ Tab  │  Tab    │ Modal
Tasks        │ Tab  │  Tab   │  -   │ Tab  │  Tab    │ Modal
Email        │ Tab  │  Tab   │ Tab  │  -   │  Tab    │ Modal
Settings     │ Tab  │  Tab   │ Tab  │ Tab  │   -     │ Modal

Legend:
  Tab   = Switch via bottom tab navigation
  Modal = Can open modal from any screen
  -     = Current screen
```

## Back Button Behavior

### Android Hardware Back
```
Task Detail → [Back] → Task List
Task List → [Back] → Still in app (exit from Home only)
Modal → [Back] → Previous screen (modal closes)
Settings > Privacy → [Back] → Settings
```

### iOS Swipe Back Gesture
```
Task Detail → [Swipe from left edge] → Task List
Email Detail → [Swipe from left edge] → Email List
```

## Navigation State Structure

```json
{
  "routes": [
    {
      "name": "Main",
      "state": {
        "index": 2,
        "routes": [
          { "name": "HomeTab" },
          { "name": "CalendarTab" },
          {
            "name": "TasksTab",
            "state": {
              "index": 1,
              "routes": [
                { "name": "TaskList" },
                { "name": "TaskDetail", "params": { "taskId": "123" } }
              ]
            }
          }
        ]
      }
    }
  ]
}
```
