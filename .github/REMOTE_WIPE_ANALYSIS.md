# Remote Wipe & Account Lockout Analysis

**Document Type:** Technical Analysis (Local Reference)  
**Created:** November 7, 2025  
**Status:** Analysis complete → Issues created (#71, #72)  
**Related Documents:** 
- `SECURITY_ARCHITECTURE.md` - Overall security design and emergency response section
- Issue #71 - Remote Device Wipe implementation specification
- Issue #72 - Account Security & Audit features specification

**Purpose:** Deep analysis and architectural design for emergency response capabilities. This document informed the creation of Issues #71 and #72. Keep for reference when implementing those features.

---

## Question 1: Remote Data Wipe

### Should We Allow It? **YES - ABSOLUTELY CRITICAL!**

#### Why It's Essential

**Scenario: Device Stolen, User Realizes Later**
```
Timeline:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
10:00 AM - Device stolen from purse
10:30 AM - User doesn't notice yet
11:00 AM - Thief trying to guess PIN
12:00 PM - User realizes device is gone 💡
12:01 PM - User logs into PrivFlow web portal
12:02 PM - User clicks "WIPE MY DEVICE" 🔴
12:03 PM - Remote wipe command sent
12:04 PM - Device receives command (if online)
12:05 PM - ALL DATA DELETED ✅
```

**This is STANDARD in our threat model:**
- Find My iPhone has remote wipe
- Google Find My Device has remote wipe
- Microsoft Intune has remote wipe
- All enterprise MDM solutions have this

**For domestic abuse victims, this is LIFE-SAVING:**
- Partner steals phone
- Victim escapes, gets to safety
- Victim remotely wipes evidence of escape plan
- Abuser finds nothing

---

### Current Status: Do We Have It?

**Issue #70 mentions "remote wipe" but doesn't fully implement it.**

Let me check what's documented...

#### Issue #70 Coverage:
- ✅ AUTO-wipe on tamper detection (local, automatic)
- ⚠️ "Remote wipe capability" (mentioned in doc, not specified)
- ❌ **Manual remote wipe trigger (USER-INITIATED) - NOT DOCUMENTED**

#### CRITICAL GAP: We Need NEW Issue for Remote Wipe!

---

### Remote Wipe Design (Proposed)

#### Architecture Option A: Cloud-Based Command (Requires Issue #65)

```
┌─────────────────────────────────────────────────┐
│ User's Computer (Safe Location)                 │
├─────────────────────────────────────────────────┤
│ 1. User logs into PrivFlow web portal           │
│    https://privflow.app/account                 │
│ 2. Enters master password (authentication)      │
│ 3. Sees device list:                            │
│    • iPhone 13 (last seen: 2 min ago) ⚠️        │
│ 4. Clicks "Wipe This Device"                    │
│ 5. Types "DELETE MY DATA" to confirm            │
│ 6. Wipe command sent to cloud                   │
└────────────┬────────────────────────────────────┘
             │
             │ HTTPS (encrypted command)
             ▼
┌─────────────────────────────────────────────────┐
│ PrivFlow Cloud Backend (Firebase/API)           │
├─────────────────────────────────────────────────┤
│ 1. Receives wipe command                        │
│ 2. Validates user authentication                │
│ 3. Creates wipe token (signed, timestamped)     │
│ 4. Stores in pending_commands table:            │
│    {                                            │
│      userId: "abc123",                          │
│      deviceId: "iphone-xyz",                    │
│      command: "WIPE_ALL_DATA",                  │
│      timestamp: "2025-11-07T14:30:00Z",         │
│      expires: "2025-11-14T14:30:00Z" // 7 days  │
│    }                                            │
└────────────┬────────────────────────────────────┘
             │
             │ Device polls every 5 minutes
             ▼
┌─────────────────────────────────────────────────┐
│ Stolen Device (Still Online)                    │
├─────────────────────────────────────────────────┤
│ Background Service Running:                     │
│ - Checks for commands every 5 min              │
│ - Even when app is closed                      │
│ - Even when device is locked                   │
│                                                 │
│ 1. Device polls: "Any commands for me?"        │
│ 2. Backend responds: "Yes - WIPE command"      │
│ 3. Device validates signature                  │
│ 4. Device shows notification: "Wiping in 30s"  │
│ 5. **NUCLEAR OPTION:**                         │
│    - Delete all Realm data ✅                  │
│    - Delete encryption keys ✅                 │
│    - Clear app cache ✅                        │
│    - Clear keychain entries ✅                 │
│    - Self-uninstall (if possible) ✅           │
│ 6. Send confirmation: "Wipe complete"          │
└─────────────────────────────────────────────────┘
```

**Pros:**
- ✅ Works even when device is locked
- ✅ Works when app is closed (background service)
- ✅ User has control (web portal)
- ✅ Can wipe multiple devices
- ✅ Standard approach (Find My iPhone model)

**Cons:**
- ❌ Requires cloud backup (Issue #65)
- ❌ Requires device to be online
- ❌ Thief can put device in airplane mode (blocks wipe)
- ❌ If device is offline for 7 days, command expires

---

#### Architecture Option B: Offline-First with Trigger Phrase

```
For users in OFFLINE-ONLY MODE (Issue #67):

┌─────────────────────────────────────────────────┐
│ Device Setup (During Onboarding)                │
├─────────────────────────────────────────────────┤
│ User sets "Duress Password":                    │
│ • Real password: "MySecretPass123"              │
│ • Duress password: "FakePass456"                │
│                                                 │
│ If duress password entered:                     │
│ → Instantly wipe all data                       │
│ → Show fake "wrong password" message            │
│ → Thief thinks they failed, tries again         │
│ → But data is already gone ✅                   │
└─────────────────────────────────────────────────┘
```

**Pros:**
- ✅ Works offline (no cloud needed)
- ✅ Instant (no delay)
- ✅ User retains control under duress
- ✅ Plausible deniability (thief thinks password wrong)

**Cons:**
- ❌ User must remember TWO passwords
- ❌ If thief knows duress trick, they'll avoid it
- ❌ Accidental wipe if user forgets which is which

---

### Recommended Approach: BOTH!

**Tier 1: Remote Wipe (Cloud-Based) - Issue #65 dependency**
- Standard mode users
- User-initiated via web portal
- Requires device online
- 95% effective

**Tier 2: Duress Password (Offline) - Issue #67 enhancement**
- Offline-only mode users
- Instant local wipe
- Works even offline
- 100% effective (if used correctly)

**Tier 3: Auto-Wipe on Tamper - Issue #70**
- Automatic, no user action needed
- Triggers on root/jailbreak/hooking
- Last line of defense

---

## Question 2: Account Lockout / Freeze

### Should We Allow User to Lock Their Account? **YES - ALSO CRITICAL!**

#### Why It's Essential

**Scenario: User Feels Compromised**
```
User thinks: "My partner might have accessed my account"
User wants: "Freeze everything until I figure out what happened"

Options:
1. Lock account → No one can access (including user)
2. Reset password → Invalidates stolen session
3. Log out all devices → Forces re-authentication
4. Review audit log → See what was accessed
```

---

### Account Lockout Design (Proposed)

#### Feature 1: Emergency Account Lock

```
┌─────────────────────────────────────────────────┐
│ Web Portal: Emergency Actions                   │
├─────────────────────────────────────────────────┤
│ If you believe your account is compromised:     │
│                                                 │
│ [🔒 Lock My Account]                           │
│ • Logs out all devices immediately             │
│ • Disables all access (including yours)        │
│ • Requires email verification to unlock        │
│                                                 │
│ [🔑 Reset Master Password]                     │
│ • Requires email verification                  │
│ • Invalidates all existing sessions            │
│ • Re-encrypts backup with new password         │
│                                                 │
│ [🚪 Log Out All Devices]                       │
│ • Forces re-authentication everywhere          │
│ • Does NOT lock account                        │
│ • Fastest option (no email verification)       │
│                                                 │
│ [📜 View Audit Log]                            │
│ • See all login attempts                       │
│ • See all data access (if logged)             │
│ • Export security report                       │
└─────────────────────────────────────────────────┘
```

#### Feature 2: Audit Log (Trust But Verify)

```
┌─────────────────────────────────────────────────┐
│ Account Activity Log                            │
├─────────────────────────────────────────────────┤
│ Nov 7, 2025  2:30 PM  Login (iPhone 13)  ✅     │
│ Nov 7, 2025  2:35 PM  Viewed Calendar    ✅     │
│ Nov 7, 2025  8:00 PM  Login (Unknown)    ⚠️     │
│ Nov 7, 2025  8:05 PM  Exported Data      🔴     │
│                                                 │
│ ⚠️ Suspicious activity detected on Nov 7        │
│    Location: Unknown device, unusual time       │
│    Actions: Data export (not typical pattern)   │
│                                                 │
│ Recommended Actions:                            │
│ • Change master password immediately           │
│ • Enable app-level biometric (Issue #23)       │
│ • Review exported data (if you didn't do this) │
└─────────────────────────────────────────────────┘
```

**Privacy Consideration:**
- Audit logs are metadata (not content)
- Stored encrypted on cloud
- User can delete anytime
- Optional feature (can disable)

#### Feature 3: Trusted Devices

```
┌─────────────────────────────────────────────────┐
│ Manage Devices                                  │
├─────────────────────────────────────────────────┤
│ Your Devices:                                   │
│                                                 │
│ 1. iPhone 13 Pro                                │
│    Last active: 2 minutes ago                   │
│    Added: Oct 15, 2025                          │
│    [✓ Trusted]  [Remove]                       │
│                                                 │
│ 2. iPad Air (Unknown Location) ⚠️               │
│    Last active: 2 hours ago                     │
│    Added: Nov 7, 2025 (TODAY!)                  │
│    [Mark as Trusted]  [🔴 Remove & Wipe]       │
│                                                 │
│ Settings:                                       │
│ ☑️ Require approval for new devices            │
│ ☑️ Alert me when new device logs in            │
│ ☐ Auto-lock after 30 days inactive             │
└─────────────────────────────────────────────────┘
```

---

## What Do We Currently Have?

### Check Existing Issues:

