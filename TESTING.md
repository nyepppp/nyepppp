# Admin Backend System - Testing Guide

## Setup

1. Ensure MongoDB is running locally or update `.env` with remote MongoDB URI
2. Install dependencies: `npm install`
3. Start the server: `npm run dev`

## Test Scenarios

### 1. Authentication - Admin User Login

**Endpoint:** `POST /api/admin-users/login`

**Request:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Expected Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "username": "admin",
    "email": "admin@example.com",
    "role": "admin"
  },
  "message": "Login successful"
}
```

### 2. User Management - Create User

**Endpoint:** `POST /api/users`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "uid": "user001",
  "email": "user@example.com",
  "phone": "+1234567890",
  "registrationTime": "2024-01-15T10:00:00Z"
}
```

**Expected Response:**
```json
{
  "data": {
    "_id": "...",
    "uid": "user001",
    "email": "user@example.com",
    "phone": "+1234567890",
    "registrationTime": "2024-01-15T10:00:00Z",
    "lastActiveTime": "2024-01-15T10:00:00Z",
    "isActive": true,
    "isFrozen": false,
    "tokenBalance": 0
  }
}
```

### 3. User Management - Get All Users

**Endpoint:** `GET /api/users?page=1&limit=20`

**Headers:**
```
Authorization: Bearer <token>
```

**Expected Response:**
```json
{
  "data": [
    {
      "_id": "...",
      "uid": "user001",
      "email": "user@example.com",
      "registrationTime": "2024-01-15T10:00:00Z",
      "lastActiveTime": "2024-01-15T10:00:00Z",
      "isFrozen": false
    }
  ],
  "pagination": {
    "total": 1,
    "page": 1,
    "limit": 20,
    "pages": 1
  }
}
```

### 4. User Management - Freeze User

**Endpoint:** `POST /api/users/{id}/freeze`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "reason": "Suspicious activity detected"
}
```

**Expected Response:**
```json
{
  "data": {
    "_id": "...",
    "uid": "user001",
    "isFrozen": true,
    "frozenReason": "Suspicious activity detected",
    "frozenTime": "2024-01-15T11:00:00Z"
  },
  "message": "User account frozen successfully"
}
```

### 5. User Management - Export Users as CSV

**Endpoint:** `GET /api/users/export`

**Headers:**
```
Authorization: Bearer <token>
```

**Expected Response:** CSV file download with columns:
- UID
- Email
- Phone
- Registration Time
- Last Active Time
- Frozen Status

### 6. Analytics - Get Business Overview

**Endpoint:** `GET /api/analytics/business-overview`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
```
startDate=2024-01-01&endDate=2024-01-31
```

**Expected Response:**
```json
{
  "data": {
    "totalDAU": 150,
    "totalMAU": 500,
    "totalApiCalls": 5000,
    "avgConversionRate": "0.45"
  },
  "details": [
    {
      "date": "2024-01-15",
      "dau": 150,
      "mau": 500,
      "totalApiCalls": 500,
      "userConversionRate": 0.45
    }
  ]
}
```

### 7. Analytics - Get Token Consumption Dashboard

**Endpoint:** `GET /api/analytics/token-consumption`

**Headers:**
```
Authorization: Bearer <token>
```

**Expected Response:**
```json
{
  "data": [
    {
      "date": "2024-01-15",
      "tokenConsumption": 1000,
      "cost": 25.50
    },
    {
      "date": "2024-01-16",
      "tokenConsumption": 1200,
      "cost": 30.60
    }
  ]
}
```

### 8. Model Configuration - Create Configuration

**Endpoint:** `POST /api/model-configs`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "name": "GPT-4",
  "provider": "openai",
  "apiKey": "sk-...",
  "apiEndpoint": "https://api.openai.com/v1",
  "totalTokens": 100000,
  "keyExpiryDate": "2025-01-15"
}
```

**Expected Response:**
```json
{
  "data": {
    "_id": "...",
    "name": "GPT-4",
    "provider": "openai",
    "apiEndpoint": "https://api.openai.com/v1",
    "totalTokens": 100000,
    "remainingTokens": 100000,
    "isActive": true
  }
}
```

### 9. Feature Mapping - Create Mapping

**Endpoint:** `POST /api/feature-mappings`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "featureName": "Summarization",
  "description": "AI-powered text summarization",
  "defaultModel": "model_id_here",
  "alternativeModels": ["alt_model_id_1", "alt_model_id_2"]
}
```

**Expected Response:**
```json
{
  "data": {
    "_id": "...",
    "featureName": "Summarization",
    "description": "AI-powered text summarization",
    "defaultModel": {
      "_id": "...",
      "name": "GPT-4",
      "provider": "openai"
    },
    "alternativeModels": [],
    "isEnabled": true
  }
}
```

### 10. Prompt Template - Create Template

**Endpoint:** `POST /api/prompt-templates`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "name": "Summarization Prompt v1",
  "featureName": "Summarization",
  "templateContent": "Please summarize the following text in 3 sentences: {text}",
  "description": "Default summarization prompt",
  "language": "en"
}
```

**Expected Response:**
```json
{
  "data": {
    "_id": "...",
    "name": "Summarization Prompt v1",
    "featureName": "Summarization",
    "templateContent": "Please summarize the following text in 3 sentences: {text}",
    "version": 1,
    "isActive": true,
    "language": "en"
  }
}
```

### 11. System Switch - Create Switch

**Endpoint:** `POST /api/system-switches`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "name": "web_search_enabled",
  "featureName": "Web Search",
  "description": "Enable/disable web search functionality",
  "riskLevel": "high",
  "affectedFeatures": ["search", "research_mode"]
}
```

**Expected Response:**
```json
{
  "data": {
    "_id": "...",
    "name": "web_search_enabled",
    "featureName": "Web Search",
    "description": "Enable/disable web search functionality",
    "isEnabled": true,
    "riskLevel": "high",
    "affectedFeatures": ["search", "research_mode"]
  }
}
```

### 12. System Switch - Toggle Switch

**Endpoint:** `POST /api/system-switches/{id}/toggle`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "toggledBy": "admin_user"
}
```

**Expected Response:**
```json
{
  "data": {
    "_id": "...",
    "name": "web_search_enabled",
    "isEnabled": false,
    "toggledBy": "admin_user",
    "toggledAt": "2024-01-15T11:30:00Z"
  },
  "message": "Switch toggled to disabled"
}
```

### 13. Admin User - Create Admin User

**Endpoint:** `POST /api/admin-users`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "username": "operator1",
  "email": "operator1@example.com",
  "password": "secure_password",
  "role": "operator",
  "department": "Operations"
}
```

**Expected Response:**
```json
{
  "data": {
    "_id": "...",
    "username": "operator1",
    "email": "operator1@example.com",
    "role": "operator",
    "department": "Operations",
    "isActive": true
  }
}
```

### 14. Version Management - Create Version

**Endpoint:** `POST /api/versions`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "versionNumber": "1.0.0",
  "platform": "ios",
  "description": "Initial release",
  "isForced": false,
  "minSupportedVersion": "0.9.0",
  "downloadUrl": "https://...",
  "changeLog": ["New UI", "Performance improvements"]
}
```

**Expected Response:**
```json
{
  "data": {
    "_id": "...",
    "versionNumber": "1.0.0",
    "platform": "ios",
    "description": "Initial release",
    "isForced": false,
    "releaseDate": "2024-01-15T11:00:00Z",
    "isActive": true
  }
}
```

### 15. Version Management - Get Latest Version

**Endpoint:** `GET /api/versions/latest/ios`

**Note:** No authentication required

**Expected Response:**
```json
{
  "data": {
    "_id": "...",
    "versionNumber": "1.0.0",
    "platform": "ios",
    "isForced": false,
    "minSupportedVersion": "0.9.0"
  }
}
```

## cURL Examples

### Login
```bash
curl -X POST http://localhost:3000/api/admin-users/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### Get All Users
```bash
curl -X GET http://localhost:3000/api/users \
  -H "Authorization: Bearer <token>"
```

### Create User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "uid": "user001",
    "email": "user@example.com",
    "phone": "+1234567890"
  }'
```

### Get Health Check
```bash
curl -X GET http://localhost:3000/health
```

## Expected Database Collections

After running the system, you should have these MongoDB collections:

1. `users` - User accounts
2. `analytics` - Analytics data
3. `model_configurations` - AI model configurations
4. `feature_mappings` - Feature to model mappings
5. `prompt_templates` - Prompt templates
6. `system_switches` - Feature toggles
7. `admin_users` - Admin user accounts
8. `version_management` - Client versions
9. `api_activities` - API call logs

## Common Testing Workflows

### Workflow 1: Basic Setup
1. Create an admin user (or use seeded user)
2. Login to get JWT token
3. Create some users
4. View users list
5. Export users as CSV

### Workflow 2: Model Configuration
1. Create AI model configurations
2. Create feature mappings
3. Create prompt templates for features
4. Verify feature is mapped correctly

### Workflow 3: Feature Degradation
1. Create a high-risk feature with global switch
2. Toggle the switch to disable
3. Verify affected features are disabled
4. Re-enable when needed

### Workflow 4: Analytics
1. Create analytics records
2. Query business overview
3. Get token consumption dashboard
4. Check budget alerts
5. Export analytics data

## Error Testing

### Test 401 Unauthorized
```bash
curl -X GET http://localhost:3000/api/users
# Should return: {"message": "No token provided"}
```

### Test 403 Forbidden
Use token from "viewer" role to access admin-only endpoints like creating users

### Test 404 Not Found
```bash
curl -X GET http://localhost:3000/api/users/invalid-id \
  -H "Authorization: Bearer <token>"
```

## Performance Notes

- Indexes are created on frequently queried fields
- Pagination is implemented for large result sets
- CSV exports use efficient streaming
- JWT tokens reduce database queries for authentication
