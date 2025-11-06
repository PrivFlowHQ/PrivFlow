# DataCove → Privflow Rename Plan

**Branch:** `feature/sid-shar-dev/datacove-to-privflow-rename`
**Date:** November 5, 2025
**Partner:** Human-AI Founder Collaboration 🤝

---

## Rename Mapping

| Old | New |
|-----|-----|
| DataCove | Privflow |
| Datacove | Privflow |
| datacove | privflow |
| DATACOVE | PRIVFLOW |
| DatacoveApp | PrivflowApp |
| DataCoveHQ | PrivflowHQ |
| com.datacoveapp | com.privflow.app |

---

## Checklist - Files to Update

### 📁 Repository & Organization (Manual - GitHub)

- [ ] Repository name: DataCove → Privflow
- [ ] Organization name: DataCoveHQ → PrivflowHQ
- [ ] Update repository description
- [ ] Update GitHub topics/tags

### 📝 Root Documentation

- [x] README.md
- [x] CONTRIBUTING.md
- [x] check-domains.js (cleanup after rename)

### 🏗️ Strategic Documentation

- [ ] AI_ARCHITECTURE.md
- [ ] EMPOWERMENT_PROMISE.md
- [ ] ENTERPRISE_STRATEGY.md

### 📱 Mobile App (DatacoveApp → PrivflowApp)

- [ ] Folder rename: DatacoveApp/ → PrivflowApp/
- [ ] package.json - name
- [ ] package-lock.json - name
- [ ] app.json - name & displayName
- [ ] README.md
- [ ] DEVELOPMENT.md
- [ ] setup.sh
- [ ] onboard.sh
- [ ] onboard.bat

### 🍎 iOS Specific

- [ ] Podfile - target name
- [ ] project.pbxproj - ALL occurrences
- [ ] DatacoveApp.xcscheme
- [ ] Info.plist - bundle display name
- [ ] AppDelegate.swift - module name
- [ ] LaunchScreen.storyboard - text
- [ ] Folder rename: ios/DatacoveApp/ → ios/PrivflowApp/
- [ ] Xcode project rename: DatacoveApp.xcodeproj → PrivflowApp.xcodeproj

### 🤖 Android Specific

- [ ] settings.gradle - rootProject.name
- [ ] app/build.gradle - namespace & applicationId
- [ ] strings.xml - app_name
- [ ] MainActivity.kt - package & component name
- [ ] MainApplication.kt - package
- [ ] Folder rename: android/app/src/main/java/com/datacoveapp/ → com/privflow/app/

### 🔧 Backend API

- [ ] Folder rename: Datacove.Api/ → Privflow.Api/
- [ ] Datacove.Api.csproj → Privflow.Api.csproj
- [ ] Datacove.Api.http file
- [ ] Namespace updates in C# files

### 📦 Source Code

- [ ] src/models/index.ts - comment
- [ ] src/utils/logger.ts - comment
- [ ] src/database.ts - comments

### ⚙️ CI/CD & GitHub

- [ ] .github/workflows/pr-validation.yml - paths & commands
- [ ] .github/BRANCH_PROTECTION.md - URLs

### 🧪 Tests

- [ ] Update test file references
- [ ] Update mock references

---

## Post-Rename Tasks

### ✅ Validation

- [ ] Run `npm run lint` in PrivflowApp/
- [ ] Run `npm run lint:md:fix` for markdown
- [ ] Run `npm test` to verify tests pass
- [ ] Build Android: `cd android && ./gradlew assembleDebug`
- [ ] Build iOS: verify Xcode project opens
- [ ] Verify git status shows expected changes

### 📋 GitHub Updates (After Merge)

- [ ] Update repository name on GitHub
- [ ] Update organization name on GitHub
- [ ] Update issue templates
- [ ] Update PR templates
- [ ] Verify all issue links still work

### 🌐 Domain & Email Setup

- [ ] Configure DNS for privflow.ai
- [ ] Set up Microsoft 365 email (<sidharth@privflow.ai>)
- [ ] Create email aliases (hello@, support@, dev@)
- [ ] Configure redirects for other domains

### 📱 App Store Preparation

- [ ] Update bundle identifiers in Apple Developer
- [ ] Update bundle identifiers in Google Play Console
- [ ] Prepare new app store listings
- [ ] Update screenshots/metadata with new branding

---

## Execution Order

1. ✅ Create branch
2. ✅ Search and catalog all occurrences
3. 📝 Update root documentation files
4. 📝 Update strategic documentation
5. 📱 Rename mobile app folder structure
6. 📱 Update all mobile app configuration
7. 🔧 Rename backend API folder structure
8. ⚙️ Update CI/CD configuration
9. ✅ Run all linters and validators
10. ✅ Test builds (Android & iOS)
11. 💾 Commit with detailed message
12. 🚀 Push and create PR
13. 👀 Review and merge
14. 🌐 GitHub repo/org rename
15. 📧 Domain & email setup

---

## Notes

- Folder renames will be done with `git mv` to preserve history
- All file content changes will be done programmatically
- iOS Xcode project is complex - requires careful handling
- Android package structure requires folder moves
- Will validate with linters after each major section
- Strategic docs need careful review for context

---

## Success Criteria

✅ All 166+ occurrences updated
✅ All linters pass (ESLint, markdownlint, TypeScript)
✅ Android builds successfully
✅ iOS project opens in Xcode without errors
✅ All tests pass
✅ Git history preserved
✅ No broken links in documentation
✅ Ready for GitHub repo rename

---

Let's make history, partner! 🚀
