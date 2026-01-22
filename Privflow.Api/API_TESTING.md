# API Testing Guide

## Endpoints

### 1. Health Check
**GET** `/health`

**Expected Response (200 OK):**
```json
{
  "status": "ok",
  "service": "Privflow.Api",
  "version": "0.1.0-mvp",
  "environment": "Development"
}
```

**Test with curl:**
```bash
curl http://localhost:5159/health
```

---

### 2. Create Encrypted Item
**POST** `/api/v1/encrypted-items`

**Request Body:**
```json
{
  "userId": "test-user-123",
  "ciphertext": "U2FsdGVkX1+encrypted-data-here",
  "type": "task"
}
```

**Expected Response (201 Created):**
```json
{
  "id": "generated-guid",
  "userId": "test-user-123",
  "ciphertext": "U2FsdGVkX1+encrypted-data-here",
  "type": "task",
  "createdAt": "2025-12-03T...",
  "updatedAt": "2025-12-03T..."
}
```

**Test with curl:**
```bash
curl -X POST http://localhost:5159/api/v1/encrypted-items \
  -H "Content-Type: application/json" \
  -d '{"userId":"test-user-123","ciphertext":"U2FsdGVkX1+encrypted-data","type":"task"}'
```

**Test with PowerShell:**
```powershell
$body = @{
    userId = "test-user-123"
    ciphertext = "U2FsdGVkX1+encrypted-data"
    type = "task"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5159/api/v1/encrypted-items" `
  -Method POST `
  -ContentType "application/json" `
  -Body $body
```

---

### 3. Get Encrypted Items
**GET** `/api/v1/encrypted-items?userId={userId}&type={type}`

**Query Parameters:**
- `userId` (required): User identifier
- `type` (optional): Item type filter (task, calendar, email, etc.)

**Expected Response (200 OK):**
```json
[
  {
    "id": "guid-1",
    "userId": "test-user-123",
    "ciphertext": "U2FsdGVkX1+encrypted-data",
    "type": "task",
    "createdAt": "2025-12-03T...",
    "updatedAt": "2025-12-03T..."
  }
]
```

**Test with curl:**
```bash
# All items for user
curl "http://localhost:5159/api/v1/encrypted-items?userId=test-user-123"

# Filter by type
curl "http://localhost:5159/api/v1/encrypted-items?userId=test-user-123&type=task"
```

**Test with PowerShell:**
```powershell
# All items for user
Invoke-RestMethod -Uri "http://localhost:5159/api/v1/encrypted-items?userId=test-user-123"

# Filter by type
Invoke-RestMethod -Uri "http://localhost:5159/api/v1/encrypted-items?userId=test-user-123&type=task"
```

---

## Full Test Workflow

1. **Check health:**
   ```powershell
   Invoke-RestMethod -Uri "http://localhost:5159/health"
   ```

2. **Create a task:**
   ```powershell
   $task = @{ userId = "user-1"; ciphertext = "encrypted-task-data"; type = "task" } | ConvertTo-Json
   $result1 = Invoke-RestMethod -Uri "http://localhost:5159/api/v1/encrypted-items" -Method POST -ContentType "application/json" -Body $task
   $result1
   ```

3. **Create a calendar item:**
   ```powershell
   $calendar = @{ userId = "user-1"; ciphertext = "encrypted-calendar-data"; type = "calendar" } | ConvertTo-Json
   $result2 = Invoke-RestMethod -Uri "http://localhost:5159/api/v1/encrypted-items" -Method POST -ContentType "application/json" -Body $calendar
   $result2
   ```

4. **Retrieve all items for user:**
   ```powershell
   Invoke-RestMethod -Uri "http://localhost:5159/api/v1/encrypted-items?userId=user-1"
   ```

5. **Retrieve only tasks:**
   ```powershell
   Invoke-RestMethod -Uri "http://localhost:5159/api/v1/encrypted-items?userId=user-1&type=task"
   ```

---

## Swagger UI

Access the interactive API documentation at:
**http://localhost:5159/swagger**

You can test all endpoints directly from the Swagger UI interface.

---

## Security Verification

✅ **Zero-Knowledge Compliance:**
- Server stores `ciphertext` as opaque blob
- No decryption capability on server
- No logging of sensitive data (ciphertext, userId are redacted in logs)
- All timestamps in UTC

✅ **API Design:**
- Versioned routes (`/api/v1`)
- RESTful conventions
- Proper HTTP status codes (200, 201, 400)
- Clear validation messages

✅ **Future-Ready:**
- In-memory repository can be swapped for persistent storage
- Ready for auth integration (userId placeholder)
- Type field enables filtering without content inspection
