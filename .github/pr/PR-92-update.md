## Update: Validation, tests, and RN warning suppression

This PR has been updated with the following changes to stabilize quality gates and reduce CI noise:

### What changed
- Lint/format cleanup and type hygiene across tests:
  - Removed unused state from `BiometricPrompt` and tightened typing (replaced `any[]` for Alert buttons with typed structures).
  - Reworked `navigationUtils.test.ts` to use real `NavigationState` objects (no `any` casts), improving type safety.
- Jest setup improvements:
  - Suppressed non-actionable React Native warnings in `src/__tests__/setup.js`:
    - `InteractionManager has been deprecated` (from react-navigation internals in tests)
    - `was not wrapped in act(...)` noise emitted by react-navigation’s internal state updates
  - Keeps test output readable while preserving all assertions and failure signals.

### Current validation status
- Lint: PASS
- Type-check: PASS
- Tests: PASS — 192/192 tests
- Latest commit: 5db11fe (test: silence RN warnings; chore: lint + typing fixes)

### Summary (context retained)
- P0 Bug #1 (Navigation reset): uses `navigationRef.resetRoot()` and adds integration tests.
- P0 Bug #2 (BiometricPrompt errors): fail-secure handling for AppState flows; lifecycle tests stabilized under edge cases (rapid transitions, retry exhaustion, mid-session lockout).
- P0 Bug #3 (Metro bundler CI): validation checks included for iOS/Android bundles.

Addresses #91 (P0 items complete; other non-P0 priorities may remain).