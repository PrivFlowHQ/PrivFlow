# Development Workflow Guide

## What We're Building (Phase 1)

Datacove is solving the **data fragmentation crisis** - the problem where your calendar, emails, and tasks are scattered across apps with no visibility into patterns. Our Phase 1 goal is to build:

- **Calendar Integration** - Aggregate events from Google Calendar, Apple Calendar, Outlook
- **Email Integration** - Metadata-only tracking (privacy-first)
- **Tasks Integration** - Unified view across Todoist, Apple Reminders, Notion
- **AI Insights** - Pattern recognition to surface conflicts, suggest optimizations, and help you take control

See [ONBOARDING.md](./docs/ONBOARDING.md) for our mission and CCCE principles (Clarity, Control, Confidence, Empowerment).

---

## Quick Commands Reference

### 🔍 **Type Checking** (Fast - 10 seconds)

```powershell
npm run type-check
```

- Validates TypeScript types
- Catches compilation errors
- No files generated
- **Why it matters:** Ensures CCCE Confidence - type safety prevents runtime errors

### 🧹 **Linting** (Fast - 10 seconds)

```powershell
npm run lint          # Check for issues
npm run lint:fix      # Auto-fix issues
```

- Checks code quality
- Enforces style rules
- Catches common bugs
- **Why it matters:** Zero warnings = CCCE Confidence in code quality

### 💅 **Formatting** (Fast - 5 seconds)

```powershell
npm run format
```

- Auto-formats all code
- Consistent style
- Uses Prettier

### 🧪 **Testing** (Medium - 30-60 seconds)

```powershell
npm test                # Run all tests
npm run test:watch      # Watch mode (re-runs on file changes)
npm run test:coverage   # Generate coverage report
```

- Runs Jest unit tests
- Validates business logic
- Checks test coverage

### ✅ **Full Validation** (Medium - 1-2 minutes)

```powershell
npm run validate
```

- Runs type-check + lint + test
- **Use this before committing!**

### 📱 **Build & Run**

#### Android (requires Android Studio)

```powershell
npm run android
```

- Builds APK
- Launches on emulator/device
- Full native build (5-10 minutes first time)

#### iOS (requires macOS + Xcode)

```powershell
npm run ios
```

- Builds iOS app
- Launches on simulator/device
- **Currently blocked - Issue #6**

---

## Recommended Pre-Commit Workflow

```powershell
# 1. Check types
npm run type-check

# 2. Auto-fix lint issues
npm run lint:fix

# 3. Format code
npm run format

# 4. Run tests
npm test

# OR run all at once:
npm run validate

# 5. If all pass, commit!
git add .
git commit -m "your message"
```

---

## VS Code Extensions to Install

1. **ESLint** (`dbaeumer.vscode-eslint`)
   - Shows lint errors inline
   - Auto-fixes on save

2. **Prettier** (`esbenp.prettier-vscode`)
   - Formats code on save
   - Consistent styling

3. **React Native Tools** (`msjsdiag.vscode-react-native`)
   - Debug React Native apps
   - IntelliSense for RN APIs

4. **TypeScript Importer** (`pmneo.tsimporter`)
   - Auto-imports types
   - Organizes imports

---

## Current Status

### ✅ Configured

- TypeScript compilation
- ESLint with TypeScript rules
- Prettier formatting
- Jest testing framework
- Realm database

### ⏳ Pending

- iOS native setup (blocked on macOS - Issue #6)

### 📝 Scripts Added

- `npm run type-check` - TypeScript validation
- `npm run lint:fix` - Auto-fix lint issues
- `npm run format` - Format code with Prettier
- `npm run test:watch` - Watch mode for tests
- `npm run test:coverage` - Coverage report
- `npm run validate` - Run all checks

---

## Troubleshooting

### "Module not found" errors

```powershell
cd DatacoveApp
npm install
```

### Lint errors in config files

- Config files (*.config.js) are ignored by ESLint
- Check `.eslintignore` if you see unexpected errors

### Tests fail with Realm errors

- Realm requires additional setup for Jest (mocking or test environment)
- We'll configure this when we run tests

---

## iOS Build Workaround (Without Mac)

### Option 1: GitHub Actions (CI/CD)

- Set up GitHub Actions workflow with macOS runner
- Builds on push/PR
- Can't test locally but validates code

### Option 2: Borrow/Rent Mac

- MacInCloud (cloud Mac rental)
- Borrow a Mac temporarily for setup
- Run `pod install` once, commit Podfile.lock

### Option 3: Wait

- Keep Issue #6 open
- Android build validates most logic
- Get Mac access later
