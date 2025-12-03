# Project Structure

## Directory Layout

```
admin-backend-system/
├── src/
│   ├── config/
│   │   └── database.js              # MongoDB connection configuration
│   ├── models/
│   │   ├── User.js                  # User model for user management
│   │   ├── Analytics.js             # Analytics data model
│   │   ├── ModelConfiguration.js    # AI model configuration model
│   │   ├── FeatureMapping.js        # Feature-to-model mapping model
│   │   ├── PromptTemplate.js        # Prompt template model
│   │   ├── SystemSwitch.js          # System feature toggle model
│   │   ├── AdminUser.js             # Admin user model with roles
│   │   ├── VersionManagement.js     # Client version management model
│   │   └── APIActivity.js           # API call tracking model
│   ├── controllers/
│   │   ├── userController.js        # User management logic
│   │   ├── analyticsController.js   # Analytics data logic
│   │   ├── modelConfigController.js # Model configuration logic
│   │   ├── featureMappingController.js # Feature mapping logic
│   │   ├── promptTemplateController.js # Prompt template logic
│   │   ├── systemSwitchController.js # System switch logic
│   │   ├── adminUserController.js   # Admin user management logic
│   │   └── versionManagementController.js # Version management logic
│   ├── routes/
│   │   ├── userRoutes.js            # User management routes
│   │   ├── analyticsRoutes.js       # Analytics routes
│   │   ├── modelConfigRoutes.js     # Model configuration routes
│   │   ├── featureMappingRoutes.js  # Feature mapping routes
│   │   ├── promptTemplateRoutes.js  # Prompt template routes
│   │   ├── systemSwitchRoutes.js    # System switch routes
│   │   ├── adminUserRoutes.js       # Admin user routes
│   │   └── versionManagementRoutes.js # Version management routes
│   ├── middleware/
│   │   ├── auth.js                  # JWT authentication middleware
│   │   └── errorHandler.js          # Global error handling
│   ├── validators/
│   │   └── userValidator.js         # User input validation
│   ├── utils/
│   │   └── csvExport.js             # CSV export utilities
│   └── index.js                     # Application entry point
├── .env.example                      # Environment variables example
├── .gitignore                        # Git ignore rules
├── package.json                      # Project dependencies
├── API_DOCUMENTATION.md              # API documentation
├── PROJECT_STRUCTURE.md              # This file
└── README.md                         # Project README
```

## Module Descriptions

### Config
- **database.js**: Handles MongoDB connection setup and initialization

### Models
- **User**: Stores user account information, activity tracking, token consumption
- **Analytics**: Stores daily/monthly metrics for business intelligence
- **ModelConfiguration**: Manages cloud provider API credentials and token tracking
- **FeatureMapping**: Maps application features to AI models
- **PromptTemplate**: Stores and versions AI prompt templates
- **SystemSwitch**: Manages feature toggles and degradation strategies
- **AdminUser**: Stores admin credentials with role-based access
- **VersionManagement**: Tracks client application versions
- **APIActivity**: Logs all API calls for monitoring and debugging

### Controllers
Each controller handles business logic for its corresponding domain:
- User management operations
- Analytics data retrieval and aggregation
- Model configuration CRUD operations
- Feature-to-model mapping operations
- Prompt template versioning
- System switch state management
- Admin user authentication and authorization
- Version lifecycle management

### Routes
Routes define the API endpoints and apply authentication/authorization middleware:
- Each route file connects to corresponding controller methods
- Role-based access control is enforced at route level

### Middleware
- **auth.js**: JWT token validation and role-based authorization
- **errorHandler.js**: Centralized error handling and response formatting

### Validators
- **userValidator.js**: Input validation for user operations using Joi

### Utils
- **csvExport.js**: CSV generation for data export features

## API Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "data": {},
  "message": "Success message",
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "pages": 5
  }
}
```

### Error Response
```json
{
  "status": 400,
  "message": "Error description"
}
```

## Authentication Flow

1. Admin user calls `/api/admin-users/login` with username and password
2. System validates credentials and returns JWT token
3. Client includes token in `Authorization: Bearer <token>` header for subsequent requests
4. Middleware validates token and extracts user information
5. Middleware checks role-based permissions for the requested resource

## Data Relationships

```
AdminUser (Role) -> Permissions
        ↓
    Routes (protected by role)
        ↓
    Controllers
        ↓
    Models (MongoDB collections)

User (account) -> APIActivity (tracking)
User (account) -> Analytics (metrics)

ModelConfiguration -> FeatureMapping (default model)
FeatureMapping -> PromptTemplate (feature-specific)

SystemSwitch -> AdminUser (toggle history)
VersionManagement -> release notes/changelog
```

## Key Features

1. **Multi-Model Support**: Support for multiple AI providers (OpenAI, DeepSeek, Qwen)
2. **Role-Based Access Control**: Four-tier permission system
3. **Token Management**: Track and manage API token consumption
4. **Feature Toggles**: Enable/disable features based on risk levels
5. **Data Analytics**: Comprehensive business metrics and performance tracking
6. **CSV Export**: Generate reports for users and analytics data
7. **Version Management**: Multi-platform client version tracking
8. **Prompt Management**: Centralized prompt template versioning

## Environment Variables

- `NODE_ENV`: Execution environment (development/production)
- `PORT`: Server port (default: 3000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT signing
- `JWT_EXPIRY`: JWT token expiration time
- `LOG_LEVEL`: Logging verbosity level

## Dependencies

### Production
- **express**: Web framework
- **mongoose**: MongoDB ODM
- **dotenv**: Environment variable management
- **cors**: Cross-origin resource sharing
- **helmet**: HTTP security headers
- **joi**: Input validation
- **bcrypt**: Password hashing
- **jsonwebtoken**: JWT authentication
- **csv-parser**: CSV parsing
- **fast-csv**: CSV writing

### Development
- **nodemon**: Auto-restart on file changes
- **jest**: Testing framework
- **supertest**: HTTP assertion library

## Best Practices

1. All database operations use async/await with error handling
2. Passwords are hashed using bcrypt with salt rounds
3. JWT tokens include user metadata for quick access
4. API responses are paginated for large datasets
5. Error handling is centralized through middleware
6. Input validation is performed before database operations
7. Role-based access control is enforced at middleware level
8. CSV exports are written to temporary files and cleaned up after download
9. Database indexes are created on frequently queried fields
10. Timestamps (createdAt, updatedAt) are automatically managed by MongoDB

## Scalability Considerations

1. **Database Indexing**: Key fields are indexed for fast queries
2. **Pagination**: Large result sets are paginated
3. **Connection Pooling**: Mongoose handles connection pooling
4. **Error Handling**: Centralized error handling prevents cascading failures
5. **Role-Based Caching**: User permissions could be cached
6. **CSV Streaming**: Large exports use streaming to reduce memory usage
7. **API Rate Limiting**: Can be added with middleware

## Security Features

1. **Password Hashing**: Bcrypt with automatic salting
2. **JWT Authentication**: Stateless authentication
3. **Role-Based Authorization**: Multi-level access control
4. **Helmet**: HTTP security headers
5. **CORS**: Configurable cross-origin access
6. **Input Validation**: Joi schema validation
7. **Error Messages**: Generic error messages to prevent information leakage
8. **API Key Security**: API keys stored securely (not selected by default)
