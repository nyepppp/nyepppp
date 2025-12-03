# Admin Backend System

A comprehensive backend system for managing users, analytics, AI model configurations, and operations. This system implements all features specified in tickets PS202511-01-003 through PS202511-01-014.

## 🎯 Features

### User Management (PS202511-01-003, 01-004)
- Display all registered users with UID, Email/Phone, registration time, last active time
- Freeze/unfreeze user accounts
- CSV export of user data
- View user's token consumption details

### Data Analytics (PS202511-01-005 to 01-008)
- **Business Overview**: DAU, MAU, total API calls, user conversion rate
- **Cost Budget**: Real-time token consumption dashboard, monthly budget comparison, budget alerts
- **Feature Analytics**: Feature usage ranking, word processor toggle rate, screenshot usage
- **Performance Monitoring**: API failure rate, response latency, client error reports

### Model Configuration (PS202511-01-009 to 01-011)
- **Interface Management**: Cloud provider key configuration, API endpoint management, token tracking
- **Feature Mapping**: Map frontend features to default AI models with alternatives
- **Prompt Management**: Centralized prompt template management with multi-language support

### System Operations (PS202511-01-012 to 01-013)
- **Global Switches**: One-click enable/disable of high-risk features
- **Permission Management**: Admin user account management with role-based access control

### Content Operations (PS202511-01-014)
- Client version management
- Forced upgrade strategy configuration
- Multi-platform support (iOS, Android, Web, Desktop)

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ 
- MongoDB 4.4+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd admin-backend-system
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure MongoDB URI in `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/admin-backend
JWT_SECRET=your_secure_secret_key
PORT=3000
```

5. Start the server:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## 📚 API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for comprehensive API documentation.

### Quick Examples

**Health Check:**
```bash
curl http://localhost:3000/health
```

**Admin Login:**
```bash
curl -X POST http://localhost:3000/api/admin-users/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

**Get All Users:**
```bash
curl -X GET http://localhost:3000/api/users \
  -H "Authorization: Bearer <token>"
```

## 🏗️ Project Structure

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for detailed project structure and organization.

```
src/
├── config/          # Database configuration
├── models/          # MongoDB schemas (9 models)
├── controllers/     # Business logic (8 controllers)
├── routes/          # API routes (8 route files)
├── middleware/      # Auth, error handling
├── validators/      # Input validation
├── utils/          # Utility functions
└── index.js        # Application entry point
```

## 🔐 Authentication & Authorization

### Roles and Permissions

- **Admin**: Full access to all operations
- **Operator**: View users, manage analytics, view models/versions
- **Technician**: View users, manage models, configure prompts/versions
- **Viewer**: Read-only access

### JWT Authentication

Include JWT token in request headers:
```
Authorization: Bearer <token>
```

## 📊 Database Models

1. **User** - User accounts with activity tracking
2. **Analytics** - Daily/monthly metrics
3. **ModelConfiguration** - AI provider credentials
4. **FeatureMapping** - Feature to model mappings
5. **PromptTemplate** - AI prompt templates with versioning
6. **SystemSwitch** - Feature toggles
7. **AdminUser** - Admin accounts with roles
8. **VersionManagement** - Client versions
9. **APIActivity** - API call logging

## 🧪 Testing

See [TESTING.md](./TESTING.md) for comprehensive testing guide with:
- 15+ test scenarios
- cURL examples
- Expected responses
- Common workflows
- Error testing

## 📝 API Endpoints

### Users (`/api/users`)
- GET / - List all users (paginated)
- GET /:id - Get user by ID
- GET /uid/:uid - Get user by UID
- GET /:id/token-consumption - Get token consumption
- POST / - Create user
- PUT /:id - Update user
- POST /:id/freeze - Freeze account
- POST /:id/unfreeze - Unfreeze account
- GET /export - Export as CSV

### Analytics (`/api/analytics`)
- GET /business-overview - Business metrics
- GET /token-consumption - Token dashboard
- GET /budget-comparison - Monthly budget
- GET /budget-alerts - Budget alerts
- POST /budget-alerts - Create alert
- GET /feature-usage - Feature ranking
- GET /performance-metrics - API metrics
- GET /export - Export as CSV

### Model Config (`/api/model-configs`)
- GET / - List configurations
- GET /:id - Get configuration
- GET /:id/token-status - Token status
- POST / - Create configuration
- PUT /:id - Update configuration
- DELETE /:id - Delete configuration
- POST /:id/update-tokens - Update tokens

### Feature Mapping (`/api/feature-mappings`)
- GET / - List mappings
- GET /feature/:featureName - Get by name
- POST / - Create mapping
- PUT /:id - Update mapping
- DELETE /:id - Delete mapping
- POST /:id/toggle - Toggle feature

### Prompt Templates (`/api/prompt-templates`)
- GET / - List templates
- GET /feature/:featureName - Get by feature
- POST / - Create template
- PUT /:id - Update template (auto-version)
- DELETE /:id - Delete template
- POST /:id/activate - Activate
- POST /:id/deactivate - Deactivate

### System Switches (`/api/system-switches`)
- GET / - List switches
- POST / - Create switch
- POST /:id/toggle - Toggle switch
- POST /:id/enable - Enable
- POST /:id/disable - Disable

### Admin Users (`/api/admin-users`)
- POST /login - Login
- GET / - List admin users
- POST / - Create admin user
- PUT /:id - Update admin user
- DELETE /:id - Delete admin user
- POST /:id/deactivate - Deactivate user

### Versions (`/api/versions`)
- GET / - List versions
- GET /latest/:platform - Get latest
- POST / - Create version
- PUT /:id - Update version
- POST /:id/set-forced-update - Enable forced update
- POST /:id/disable-forced-update - Disable forced update
- POST /:id/deactivate - Deactivate version

## 🔧 Development

### Run in Development Mode
```bash
npm run dev
```

### Run Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

### Code Formatting
```bash
npm run format
```

## 📋 Key Features

✅ **Multi-tenant Ready** - Role-based access control  
✅ **Scalable** - Database indexing and pagination  
✅ **Secure** - JWT auth, bcrypt password hashing, Helmet  
✅ **Comprehensive** - 31 API endpoints  
✅ **Well-documented** - API docs and testing guide  
✅ **Error Handling** - Centralized error management  
✅ **CSV Export** - Data export functionality  
✅ **Versioning** - Prompt template versioning  

## 🔒 Security Features

- **Password Hashing**: Bcrypt with automatic salting
- **JWT Authentication**: Stateless authentication
- **Role-Based Authorization**: Multi-level access control
- **Helmet**: HTTP security headers
- **CORS**: Configurable cross-origin access
- **Input Validation**: Joi schema validation
- **Error Messages**: Generic error messages to prevent information leakage

## 📦 Dependencies

### Production
- express - Web framework
- mongoose - MongoDB ODM
- jsonwebtoken - JWT authentication
- bcrypt - Password hashing
- csv-writer - CSV generation
- helmet - Security headers
- cors - CORS handling
- joi - Input validation
- dotenv - Environment variables

### Development
- nodemon - Auto-restart
- jest - Testing
- supertest - HTTP testing

## 🚦 Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Server Error

## 📖 Environment Variables

```env
NODE_ENV=development          # Environment mode
PORT=3000                     # Server port
MONGODB_URI=mongodb://...    # MongoDB connection string
JWT_SECRET=your_secret       # JWT signing secret
JWT_EXPIRY=7d               # JWT expiration time
LOG_LEVEL=info              # Logging level
```

## 🎓 Learning Resources

- [API Documentation](./API_DOCUMENTATION.md) - Complete API reference
- [Project Structure](./PROJECT_STRUCTURE.md) - Architecture and design
- [Testing Guide](./TESTING.md) - Testing examples and workflows

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## 📄 License

ISC

## 🆘 Support

For issues or questions, please refer to the API documentation or testing guide.

## 🎯 Future Enhancements

- Webhook support for real-time analytics
- Advanced filtering and search
- Audit logging for all operations
- Data backup and recovery
- Performance optimization with caching
- Multi-tenant support
- GraphQL API

## ✨ Features Implemented

| Ticket | Feature | Status |
|--------|---------|--------|
| PS202511-01-003 | User Overview & Export | ✅ |
| PS202511-01-004 | User Token Consumption | ✅ |
| PS202511-01-005 | Business Analytics | ✅ |
| PS202511-01-006 | Cost Budget & Alerts | ✅ |
| PS202511-01-007 | Feature Analytics | ✅ |
| PS202511-01-008 | Performance Monitoring | ✅ |
| PS202511-01-009 | Model Configuration | ✅ |
| PS202511-01-010 | Feature Mapping | ✅ |
| PS202511-01-011 | Prompt Management | ✅ |
| PS202511-01-012 | Global Switches | ✅ |
| PS202511-01-013 | Permission Management | ✅ |
| PS202511-01-014 | Version Management | ✅ |

---

**Last Updated**: January 2024  
**Version**: 1.0.0
