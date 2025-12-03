# Admin Backend System API Documentation

## Overview

This is a comprehensive admin backend system that provides APIs for user management, data analytics, model configuration, and system operations. The system implements role-based access control and supports various business features.

## Features Implemented

### 1. User Management (PS202511-01-003, 01-004)

- **User Overview**: Display all registered users with UID, Email/Phone, registration time, last active time
- **Account Management**: Freeze/unfreeze user accounts
- **Data Export**: CSV export of user data
- **User Details**: View user's token consumption in current billing cycle

#### User Endpoints

- `GET /api/users` - Get all users (paginated)
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/uid/:uid` - Get user by UID
- `GET /api/users/:id/token-consumption` - Get user's token consumption details
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user information
- `POST /api/users/:id/freeze` - Freeze user account
- `POST /api/users/:id/unfreeze` - Unfreeze user account
- `GET /api/users/export` - Export all users as CSV

### 2. Data Analytics (PS202511-01-005, 01-006, 01-007, 01-008)

#### 2.1 Business Overview (PS202511-01-005)
- DAU (Daily Active Users)
- MAU (Monthly Active Users)
- Total API calls
- User conversion rate

#### 2.2 Cost Budget (PS202511-01-006)
- Real-time token consumption dashboard (line chart)
- Monthly budget vs. current consumption comparison
- Budget alert settings and management

#### 2.3 Feature Analytics (PS202511-01-007)
- Feature usage ranking
- Word processor toggle rate
- Screenshot feature usage frequency

#### 2.4 Performance Monitoring (PS202511-01-008)
- API call failure rate
- Average response latency
- Client error reports

#### Analytics Endpoints

- `GET /api/analytics/business-overview` - Get DAU, MAU, API calls, conversion rate
- `GET /api/analytics/token-consumption` - Get token consumption dashboard data
- `GET /api/analytics/budget-comparison` - Get monthly budget vs. spent comparison
- `GET /api/analytics/budget-alerts` - Get budget alerts
- `POST /api/analytics/budget-alerts` - Create new budget alert
- `GET /api/analytics/feature-usage` - Get feature usage ranking
- `GET /api/analytics/performance-metrics` - Get API failure rate, latency, errors
- `GET /api/analytics/export` - Export analytics data as CSV

### 3. Model Configuration (PS202511-01-009, 01-010, 01-011)

#### 3.1 Interface Management (PS202511-01-009)
- Configure cloud provider keys (GPT, DeepSeek, Search APIs)
- API endpoint management
- Key expiry time tracking
- Remaining token quantity tracking
- Token recording and cost association

#### 3.2 Feature Mapping (PS202511-01-010)
- Map frontend features to default AI models
- Support for alternative models
- Feature enable/disable functionality

#### 3.3 Prompt Management (PS202511-01-011)
- Centralized prompt template management
- Support for multiple languages
- Version control for prompts
- Feature-specific templates

#### Model Configuration Endpoints

- `GET /api/model-configs` - Get all model configurations
- `GET /api/model-configs/:id` - Get configuration by ID
- `GET /api/model-configs/:id/token-status` - Get token status for a configuration
- `POST /api/model-configs` - Create new configuration
- `PUT /api/model-configs/:id` - Update configuration
- `DELETE /api/model-configs/:id` - Delete configuration
- `POST /api/model-configs/:id/update-tokens` - Update token balance

#### Feature Mapping Endpoints

- `GET /api/feature-mappings` - Get all feature mappings
- `GET /api/feature-mappings/:id` - Get mapping by ID
- `GET /api/feature-mappings/feature/:featureName` - Get mapping by feature name
- `POST /api/feature-mappings` - Create new mapping
- `PUT /api/feature-mappings/:id` - Update mapping
- `DELETE /api/feature-mappings/:id` - Delete mapping
- `POST /api/feature-mappings/:id/toggle` - Toggle feature on/off

#### Prompt Template Endpoints

- `GET /api/prompt-templates` - Get all templates
- `GET /api/prompt-templates/:id` - Get template by ID
- `GET /api/prompt-templates/feature/:featureName` - Get templates by feature
- `POST /api/prompt-templates` - Create new template
- `PUT /api/prompt-templates/:id` - Update template (auto-version)
- `DELETE /api/prompt-templates/:id` - Delete template
- `POST /api/prompt-templates/:id/activate` - Activate template
- `POST /api/prompt-templates/:id/deactivate` - Deactivate template

### 4. System Operations (PS202511-01-012, 01-013)

#### 4.1 Global Switches (PS202511-01-012)
- One-click enable/disable of high-risk features
- Business degradation support
- Risk level categorization (low, medium, high)

#### 4.2 Permission Management (PS202511-01-013)
- Admin user account management
- Role-based access control
- Four roles: admin, operator, technician, viewer
- Department assignment

#### System Switch Endpoints

- `GET /api/system-switches` - Get all switches
- `GET /api/system-switches/:id` - Get switch by ID
- `GET /api/system-switches/name/:name` - Get switch by name
- `POST /api/system-switches` - Create new switch
- `PUT /api/system-switches/:id` - Update switch
- `POST /api/system-switches/:id/toggle` - Toggle switch state
- `POST /api/system-switches/:id/enable` - Enable switch
- `POST /api/system-switches/:id/disable` - Disable switch

#### Admin User Endpoints

- `POST /api/admin-users/login` - Login admin user
- `GET /api/admin-users` - Get all admin users
- `GET /api/admin-users/:id` - Get admin user by ID
- `POST /api/admin-users` - Create new admin user
- `PUT /api/admin-users/:id` - Update admin user
- `DELETE /api/admin-users/:id` - Delete admin user
- `POST /api/admin-users/:id/deactivate` - Deactivate admin user

### 5. Content Operations (PS202511-01-014)

#### Version Management
- Display client version information
- Forced upgrade strategy configuration
- Multi-platform support (iOS, Android, Web, Desktop)
- Changelog and release notes

#### Version Management Endpoints

- `GET /api/versions` - Get all versions
- `GET /api/versions/:id` - Get version by ID
- `GET /api/versions/latest/:platform` - Get latest version for platform
- `POST /api/versions` - Create new version
- `PUT /api/versions/:id` - Update version
- `DELETE /api/versions/:id` - Delete version
- `POST /api/versions/:id/set-forced-update` - Enable forced update
- `POST /api/versions/:id/disable-forced-update` - Disable forced update
- `POST /api/versions/:id/deactivate` - Deactivate version

## Authentication

All endpoints (except `/health` and `/api/admin-users/login`) require JWT authentication. Include the token in the `Authorization` header:

```
Authorization: Bearer <token>
```

## Role-Based Access Control

### Roles and Permissions

1. **Admin**: Full access to all operations
2. **Operator**: Can view users, manage analytics, view models/versions
3. **Technician**: Can view users, manage models, configure prompts/versions
4. **Viewer**: Read-only access to users, analytics, and models

## Database Models

### User
- uid, email, phone
- registrationTime, lastActiveTime
- isFrozen, frozenReason, frozenTime
- tokenBalance, totalTokenConsumed, monthlyTokenConsumed
- billingCycle information

### Analytics
- Daily metrics (DAU, MAU, API calls, conversion rate)
- Token consumption and cost tracking
- Feature usage statistics
- API performance metrics

### ModelConfiguration
- API provider credentials
- Endpoint and key management
- Token tracking
- Cost association

### FeatureMapping
- Feature-to-model mapping
- Default and alternative models
- Feature enable/disable

### PromptTemplate
- Feature-specific prompts
- Multi-language support
- Version control

### SystemSwitch
- Global feature toggles
- Risk level categorization
- State tracking

### AdminUser
- User credentials (hashed passwords)
- Role and permission management
- Activity tracking

### VersionManagement
- Platform-specific versions
- Forced update configuration
- Release management

## Installation and Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   ```bash
   cp .env.example .env
   ```

3. Update `.env` with your MongoDB URI and other settings

4. Start the server:
   ```bash
   npm run dev
   ```

## Error Handling

All endpoints return consistent error responses:

```json
{
  "status": 400,
  "message": "Error description"
}
```

## CSV Export Features

- Users export: UID, Email, Phone, Registration Time, Last Active Time, Frozen Status
- Analytics export: Date, DAU, MAU, API Calls, Conversion Rate, Token Consumption, Total Cost, Failure Rate, Latency

## Future Enhancements

- Webhook support for real-time analytics
- Advanced filtering and search capabilities
- Audit logging for all operations
- Data backup and recovery mechanisms
- Performance optimization with caching
- Multi-tenant support
