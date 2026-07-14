# 🧠 WellMind Portal

**WellMind Portal** is a modern full-stack mental health companion dashboard built with **React 19**, **TypeScript**, **TanStack Start**, and **Express.js**. It provides role-based interfaces for **Admins** and **Counselors**, along with a public landing page and authentication system.

The platform enables monitoring of user activity, mental health insights, smartwatch data, and AI-powered interactions through **MindBuddy**. It features a MongoDB database with GridFS file storage, comprehensive API endpoints, and 50+ pre-built Radix UI components.

---

## ✨ Features

### 🌐 Public Pages

* Landing page with product overview
* APK download section for mobile users
* Login / Register / Forgot Password pages
* Responsive design for all devices

### 🔐 Authentication

* **Current:** Mock client-side authentication (Admin / Counselor roles)
* Local storage/sessionStorage session handling
* Role-based dashboard redirection
* **⚠️ Note:** Backend authentication needs implementation (see [Gaps & To-Do](#gaps--to-do))

### 🛠 Admin Dashboard (`/admin/*`)

* **Dashboard** - System-wide stats and analytics
* **Users Management** - View, filter, manage platform users
* **Counselors** - Approve, reject, manage counselors
* **Appointments** - Schedule and manage sessions
* **Alerts & Monitoring** - Risk detection and alert management
* **Insights** - Mental health analytics and trends
* **Community** - View and manage community posts
* **Reports** - Generate and export system reports
* **Settings** - Admin configuration and preferences

### 👨‍⚕️ Counselor Dashboard (`/counselor/*`)

* **Dashboard** - Overview of assigned clients and schedule
* **Clients** - Manage assigned clients and view profiles
* **Appointments** - Schedule and track appointments
* **Alerts** - Monitor client risk alerts
* **Insights** - View client health metrics and AI insights
* **Sessions** - Session history and notes
* **Notes** - Add and manage client notes
* **Profile** - Manage counselor profile and credentials

### 📊 Client Insights (Admin & Counselor)

* **Smartwatch Data Integration:**
  * Sleep tracking and trends
  * Heart rate monitoring
  * Oxygen level (SpO2) monitoring
  * Activity tracking (steps & movement)
* **AI-Driven Insights** from **MindBuddy AI**
* **Risk Detection** - Behavioral trends and risk scoring
* **Data Visualization** - Charts and graphs (Recharts)

---

## 🧱 Tech Stack

### Frontend

* **React 19.2.0** - UI library
* **TypeScript 5.8.3** - Type-safe development
* **TanStack Start 1.168.25** - Meta-framework with SSR
* **TanStack Router 1.170.15** - File-based routing
* **TanStack Query 5.101.0** - Server state management
* **Vite 7.3.1** - Lightning-fast build tool
* **Tailwind CSS 4.2.1** - Utility-first CSS framework
* **Radix UI** - Unstyled, accessible component primitives (30+ components)
* **Recharts 2.15.4** - Composable charting library
* **React Hook Form 7.71.2** - Performant form handling
* **Zod 3.24.2** - TypeScript-first schema validation
* **Lucide Icons** - Beautiful vector icons

### Backend

* **Node.js** - JavaScript runtime
* **Express 5.2.1** - HTTP server framework
* **MongoDB** - NoSQL database
* **Mongoose 9.6.3** - MongoDB ODM with schema validation
* **bcrypt** - Password hashing and security
* **GridFS** - Large file storage in MongoDB (configured)

### Build & Deployment

* **Nitro** - Server framework for Vercel deployment
* **Vercel** - Serverless deployment platform
* **.vercel/output** - Standard Vercel build output

### Development Tools

* **ESLint 9.32.0** - Code linting
* **Prettier 3.7.3** - Code formatting
* **Concurrently 10.0.3** - Run multiple processes
* **Bun** - JavaScript runtime & package manager (optional)

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

---

## 📜 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| **Development** | `npm run dev` | Start dev server + API concurrently on http://localhost:5173 |
| **API Server** | `npm run api` | Run Express API only on http://localhost:5002 |
| **Build** | `npm run build` | Build for production (includes Nitro SSR) |
| **Build Dev** | `npm run build:dev` | Build in development mode (for debugging) |
| **Preview** | `npm run preview` | Preview production build locally |
| **Lint** | `npm run lint` | Run ESLint on TypeScript/JavaScript files |
| **Format** | `npm run format` | Format code with Prettier |

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory. Use `.env.example` as a template:

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/wellmind

# Azure OpenAI (MindBuddy AI)
VITE_AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
VITE_AZURE_OPENAI_API_KEY=your-api-key-here
VITE_AZURE_OPENAI_DEPLOYMENT=your-deployment-name
VITE_AZURE_OPENAI_API_VERSION=2024-08-01-preview

# Server Port (Optional)
PORT=5002

# Node Environment
NODE_ENV=development
```

**Note:** Prefix with `VITE_` for frontend-accessible variables only.

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────┐
│         Frontend (React 19)          │
│  - TanStack Router & Query          │
│  - Tailwind + Radix UI              │
│  - SSR with Vite Start              │
└──────────────┬──────────────────────┘
               │
               ↓ (API Calls)
┌─────────────────────────────────────┐
│    Backend (Express.js)             │
│  - REST API Endpoints               │
│  - Authentication & Authorization   │
│  - Business Logic                   │
└──────────────┬──────────────────────┘
               │
               ↓ (Query/Update)
┌─────────────────────────────────────┐
│     Database (MongoDB)              │
│  - User, Counselor, Appointment     │
│  - Alert, Post Models               │
│  - GridFS for Files                 │
└─────────────────────────────────────┘
```

---

## 📌 Important Notes

### Development
* This project is in **active development** stage
* Uses mock data alongside real database connections
* Client-side auth is for prototyping - replace with real backend auth
* Database seeding available via `seedPortalData.js`

### Production Readiness
- [ ] Backend authentication completed
- [ ] RBAC middleware implemented
- [ ] All endpoints connected to database
- [ ] Error handling and logging robust
- [ ] Performance optimized and tested
- [ ] Security audit completed
- [ ] API documentation finalized

### Common Issues & Solutions

**Issue:** `npm run dev` not starting
- **Solution:** Check if ports 5173 (frontend) and 5002 (API) are available

**Issue:** MongoDB connection error
- **Solution:** Verify `MONGODB_URI` in `.env` and network access

**Issue:** Azure OpenAI errors
- **Solution:** Check API keys and endpoints in `.env`

**Issue:** ESLint errors after changes
- **Solution:** Run `npm run format` to auto-fix formatting issues

---

## 🚀 Next Steps / Roadmap

### Phase 1: Core Backend (High Priority)
1. ✅ Database models created
2. [ ] Implement proper authentication (JWT)
3. [ ] Add RBAC middleware
4. [ ] Complete CRUD operations for all models
5. [ ] Add input validation and error handling
6. [ ] Implement pagination and filtering

### Phase 2: Frontend Integration (High Priority)
1. [ ] Connect all forms to API endpoints
2. [ ] Implement TanStack Query for data fetching
3. [ ] Add loading states and error boundaries
4. [ ] Create notification/toast system
5. [ ] Implement file upload functionality

### Phase 3: Advanced Features (Medium Priority)
1. [ ] Real-time notifications (WebSockets)
2. [ ] Video call integration
3. [ ] AI-powered risk detection
4. [ ] Advanced analytics dashboard
5. [ ] Bulk operations and reporting

### Phase 4: Quality & Deployment (Medium Priority)
1. [ ] Comprehensive test coverage
2. [ ] API documentation (Swagger)
3. [ ] Performance optimization
4. [ ] Security hardening
5. [ ] Vercel deployment and CI/CD

---

## 🎯 Implementation Status

### ✅ Fully Implemented
- ✅ File-based routing with TanStack Router
- ✅ 50+ Radix UI pre-built components with Tailwind styling
- ✅ Admin dashboard layout and navigation
- ✅ Database connection to MongoDB with Mongoose
- ✅ Database models with proper schemas
- ✅ Environment variable loading and configuration
- ✅ Vercel deployment setup (.vercel/output)
- ✅ TypeScript strict mode enabled
- ✅ ESLint & Prettier configuration
- ✅ API client utility with URL resolution
- ✅ Data visualization with Recharts charts
- ✅ Mock data for development and testing
- ✅ Client-side authentication state management
- ✅ Password hashing utilities with bcrypt
- ✅ GridFS configuration for file storage
- ✅ CORS enabled for API requests
- ✅ Public static asset serving

### 🟡 Partially Implemented
- 🟡 **API Endpoints** - Basic structure created, limited business logic
- 🟡 **Counselor Operations** - Create/list implemented, update/delete missing
- 🟡 **Dashboard Data** - Mock data only, not pulling from database
- 🟡 **Forms** - UI present, not connected to API endpoints
- 🟡 **Error Handling** - Basic try-catch blocks, needs global error handler
- 🟡 **Appointment System** - Models defined, CRUD operations missing
- 🟡 **Alert System** - Models defined, functionality incomplete

### ❌ Not Implemented / Needs Work

#### 1. **Backend Authentication & Security**
- [ ] Login/register endpoints with password verification
- [ ] JWT token generation and validation
- [ ] Session management and middleware
- [ ] Password reset flow with email verification
- [ ] Rate limiting on authentication endpoints
- [ ] CORS refinement (currently allows all)
- [ ] CSRF protection
- [ ] Input validation middleware

#### 2. **Authorization & Access Control**
- [ ] Role-based middleware for protected routes
- [ ] Permission-based endpoint access
- [ ] User data isolation by role
- [ ] Counselor assignment authorization checks

#### 3. **Core Features**
- [ ] Appointment scheduling with availability validation
- [ ] Risk score calculation algorithm
- [ ] Alert triggering system based on thresholds
- [ ] Client-counselor assignment system
- [ ] Notification system (email/SMS/push)
- [ ] Real-time updates (WebSockets)

#### 4. **Frontend Integration**
- [ ] Connect forms to actual API endpoints
- [ ] Real data fetching throughout app (using TanStack Query)
- [ ] Loading states and skeleton screens
- [ ] Error notifications and toast messages
- [ ] Pagination and filtering for lists
- [ ] Search functionality
- [ ] User profile update forms

#### 5. **Data & File Management**
- [ ] File upload handling (images, certificates, documents)
- [ ] GridFS integration for large files
- [ ] Bulk operations and exports (CSV/PDF)
- [ ] Data backup and recovery procedures

#### 6. **Quality & Testing**
- [ ] Unit tests for utilities and hooks
- [ ] Integration tests for API endpoints
- [ ] E2E tests with Cypress or Playwright
- [ ] Load testing and performance optimization

#### 7. **Documentation & DevOps**
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Component library documentation
- [ ] Architecture diagrams
- [ ] Deployment guide
- [ ] Troubleshooting guide
- [ ] Logging and monitoring setup
- [ ] CI/CD pipeline configuration

#### 8. **Advanced Features**
- [ ] AI/ML integration for risk prediction
- [ ] Real-time messaging
- [ ] Video call integration
- [ ] Mobile app API compatibility
- [ ] Analytics dashboard for insights
- [ ] Export and reporting system

---

## 🧭 Routing (Frontend)

**File-based routing using TanStack Router** - Routes are auto-generated from [src/routes](src/routes) directory structure.

### Public Routes
* `/` — Landing page
* `/login` — Authentication (Admin/Counselor)
* `/register` — Counselor registration
* `/forgot-password` — Password recovery

### Admin Routes (`/admin/*`)
* `/admin/` — Dashboard & analytics
* `/admin/users` — User management
* `/admin/counselors` — Counselor management
* `/admin/appointments` — Appointment scheduling
* `/admin/insights` — Mental health analytics
* `/admin/alerts` — Risk alerts & monitoring
* `/admin/community` — Community posts
* `/admin/reports` — System reports
* `/admin/settings` — Admin settings

### Counselor Routes (`/counselor/*`)
* `/counselor/` — Dashboard
* `/counselor/clients` — Manage clients
* `/counselor/appointments` — Schedule appointments
* `/counselor/sessions` — Session history
* `/counselor/insights` — Client insights
* `/counselor/alerts` — Client alerts
* `/counselor/notes` — Client notes
* `/counselor/profile` — Profile management

**Note:** `src/routeTree.gen.ts` is auto-generated by TanStack Router. Do not edit manually.

---

## 📁 Project Structure

```
WellMind Portal/
├── src/                          # Frontend (React + TypeScript + TanStack)
│   ├── components/
│   │   ├── ui/                   # 50+ Radix UI & shadcn components
│   │   ├── client-profile.tsx    # Client profile component
│   │   └── dashboard-shell.tsx   # Dashboard layout wrapper
│   ├── routes/                   # TanStack Router file-based routing
│   │   ├── __root.tsx            # Root layout with provider setup
│   │   ├── index.tsx             # Landing page
│   │   ├── login.tsx             # Authentication page
│   │   ├── register.tsx          # Registration page
│   │   ├── forgot-password.tsx   # Password recovery
│   │   ├── admin.tsx             # Admin layout
│   │   │   ├── index.tsx         # Admin dashboard
│   │   │   ├── users.tsx         # User management
│   │   │   ├── counselors.tsx    # Counselor management
│   │   │   ├── appointments.tsx  # Appointment scheduling
│   │   │   ├── alerts.tsx        # Alert monitoring
│   │   │   ├── insights.tsx      # Analytics & insights
│   │   │   ├── community.tsx     # Community posts
│   │   │   ├── reports.tsx       # System reports
│   │   │   └── settings.tsx      # Admin settings
│   │   └── counselor.tsx         # Counselor layout
│   │       ├── index.tsx         # Counselor home
│   │       ├── clients.tsx       # Client management
│   │       ├── appointments.tsx  # Schedule appointments
│   │       ├── alerts.tsx        # Client alerts
│   │       ├── insights.tsx      # Client insights
│   │       ├── sessions.tsx      # Session history
│   │       ├── notes.tsx         # Client notes
│   │       └── profile.tsx       # Counselor profile
│   ├── hooks/
│   │   └── use-mobile.tsx        # Mobile breakpoint hook
│   ├── lib/
│   │   ├── apiClient.ts          # API request handler
│   │   ├── auth.ts               # Client-side authentication
│   │   ├── config.server.ts      # Server-side configuration
│   │   ├── error-capture.ts      # Error handling utilities
│   │   ├── error-page.ts         # Error page component
│   │   ├── mock-data.ts          # Mock data for development
│   │   ├── utils.ts              # Utility functions
│   │   └── api/
│   │       └── example.functions.ts # API function examples
│   ├── router.tsx                # Router configuration & setup
│   ├── routeTree.gen.ts          # Auto-generated by TanStack Router (DO NOT EDIT)
│   ├── server.ts                 # SSR server entry point
│   ├── start.ts                  # Vite Start plugin configuration
│   └── styles.css                # Global Tailwind CSS styles
│
├── api/                          # Backend (Express.js + Node.js)
│   ├── server.js                 # Main Express server entry
│   ├── models/                   # MongoDB Mongoose schemas
│   │   ├── User.js               # User model (clients)
│   │   ├── Counselor.js          # Counselor model with ratings
│   │   ├── Appointment.js        # Appointment scheduling
│   │   ├── Alert.js              # Risk & health alerts
│   │   └── Post.js               # Community posts
│   ├── user/
│   │   ├── user.controller.js    # User business logic
│   │   └── user.routes.js        # User endpoints
│   ├── counselor/
│   │   ├── counselor.controller.js # Counselor CRUD operations
│   │   └── counselor.routes.js   # Counselor endpoints
│   ├── appointment/
│   │   ├── appointment.controller.js
│   │   └── appointment.routes.js
│   ├── alert/
│   │   ├── alert.controller.js
│   │   └── alert.routes.js
│   ├── post/
│   │   ├── post.controller.js
│   │   └── post.routes.js
│   ├── dashboard/
│   │   ├── dashboard.controller.js  # Dashboard stats
│   │   └── dashboard.routes.js
│   └── utils/
│       ├── loadEnv.js            # Environment variable loader
│       ├── password.js           # bcrypt password hashing
│       └── seedPortalData.js     # Database seeding utilities
│
├── config/
│   └── db.js                     # MongoDB connection with GridFS setup
│
├── public/                       # Static assets
│   ├── Apk/                      # Mobile APK files
│   └── downloads/                # Downloadable resources
│
├── Configuration Files
│   ├── package.json              # Dependencies & npm scripts
│   ├── tsconfig.json             # TypeScript configuration
│   ├── vite.config.ts            # Vite build configuration
│   ├── vercel.json               # Vercel deployment config
│   ├── bunfig.toml               # Bun package manager config
│   ├── eslint.config.js          # ESLint rules & configuration
│   ├── components.json           # Shadcn UI metadata
│   ├── .prettierrc                # Prettier code formatting
│   └── .env.example              # Environment variables template
```

---

## �️ Database Models (MongoDB)

### User Model
```javascript
{
  email: String (unique),           // User email
  passwordHash: String,              // bcrypt hashed password
  name: String,                      // Full name
  role: String,                      // "user" (client)
  status: String,                    // "active" | "inactive" | "suspended"
  assignedCounselor: ObjectId,       // Reference to Counselor
  riskScore: Number,                 // 0-100 mental health risk
  profile: {
    reminderTime: String,
    onboardingCompleted: Boolean,
    notificationsEnabled: Boolean
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Counselor Model
```javascript
{
  email: String (unique),            // Counselor email
  passwordHash: String,              // bcrypt hashed password
  displayName: String,               // Public display name
  fullName: String,                  // Full legal name
  specializations: [String],         // ["Depression", "Anxiety", etc]
  bio: String,                       // Professional biography
  availability: [{                   // Available slots
    day: String,                     // "Monday", etc
    startTime: String,               // "09:00"
    endTime: String                  // "17:00"
  }],
  rating: Number,                    // 0-5 counselor rating
  status: String,                    // "pending" | "approved" | "rejected" | "suspended"
  isVerified: Boolean,               // Email verified
  certificateUrl: String,            // Professional certificate
  createdByAdmin: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Appointment Model
```javascript
{
  clientName: String,
  counselorName: String,
  date: Date,
  time: String,                      // "14:00"
  status: String,                    // "Confirmed" | "Pending" | "Cancelled"
  createdAt: Date,
  updatedAt: Date
}
```

### Alert Model
```javascript
{
  user: ObjectId,                    // Reference to User
  severity: String,                  // "High" | "Medium" | "Low"
  reason: String,                    // Alert description
  time: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Post Model
```javascript
{
  title: String,                     // Post title
  author: String,                    // Post author
  likes: Number,                     // Like count
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔌 API Endpoints

**Base URL:** `http://localhost:5002`

### Health Check
| Method | Endpoint | Status |
|--------|----------|--------|
| GET | `/api/health` | ✅ Working |

### User Endpoints
| Method | Endpoint | Status | Description |
|--------|----------|--------|-------------|
| GET | `/api/user` | ✅ Implemented | List all users |
| GET | `/api/user/:id` | 🟡 Partial | Get user details |
| POST | `/api/user` | 🟡 Partial | Create user |
| PUT | `/api/user/:id` | ❌ Missing | Update user |

### Counselor Endpoints
| Method | Endpoint | Status | Description |
|--------|----------|--------|-------------|
| GET | `/api/counselor` | ✅ Implemented | List all counselors |
| GET | `/api/counselor/:id` | 🟡 Partial | Get counselor details |
| POST | `/api/counselor` | ✅ Implemented | Create counselor |
| PUT | `/api/counselor/:id` | 🟡 Partial | Update counselor |
| POST | `/api/counselor/login` | ❌ Missing | Counselor login (mock only) |

### Appointment Endpoints
| Method | Endpoint | Status | Description |
|--------|----------|--------|-------------|
| GET | `/api/appointment` | 🟡 Stub | List appointments |
| POST | `/api/appointment` | 🟡 Stub | Create appointment |
| GET | `/api/appointment/:id` | ❌ Missing | Get appointment |
| PUT | `/api/appointment/:id` | ❌ Missing | Update appointment |

### Alert Endpoints
| Method | Endpoint | Status | Description |
|--------|----------|--------|-------------|
| GET | `/api/alert` | 🟡 Stub | List alerts |
| POST | `/api/alert` | 🟡 Stub | Create alert |

### Post Endpoints
| Method | Endpoint | Status | Description |
|--------|----------|--------|-------------|
| GET | `/api/post` | 🟡 Stub | List community posts |
| POST | `/api/post` | 🟡 Stub | Create post |

### Dashboard Endpoints
| Method | Endpoint | Status | Description |
|--------|----------|--------|-------------|
| GET | `/api/dashboard` | ✅ Implemented | Get dashboard stats (mock) |

---

## 🔐 Authentication & Authorization

### Current Implementation (Mock)
- **Location:** [src/lib/auth.ts](src/lib/auth.ts)
- **Storage:** `localStorage` / `sessionStorage`
- **Admin Credentials:** `adminlogin.com` / `admin123`
- **Counselor Flow:** Calls API endpoint `/api/counselor/login` (not implemented)
- **Token Type:** None (no JWT or session tokens)

### ⚠️ Known Gaps
- ❌ **No server-side validation** - Passwords not hashed/verified
- ❌ **No JWT tokens** - No secure token generation
- ❌ **No protected routes** - API endpoints are exposed to unauthenticated users
- ❌ **No middleware** - No role-based access control (RBAC) on API
- ❌ **No session management** - No logout or token expiration
- ❌ **No password reset** - No backend reset flow

### 🔄 Recommended Production Setup
1. Implement JWT token generation on login
2. Add authentication middleware to all routes
3. Validate tokens on each request
4. Implement refresh token mechanism
5. Add rate limiting on login attempts
6. Use secure HTTP-only cookies for tokens
7. Implement proper role-based access control (RBAC)

---

## 🧠 MindBuddy AI Integration

**MindBuddy** is the AI-powered mental health companion integrated into WellMind Portal.

### Features
* AI chatbot for personalized mental health support
* Conversation history storage per user
* Accessible by Admin and Counselor views
* Used for:
  * Emotional analysis and sentiment detection
  * Behavioral insights and pattern recognition
  * Risk detection and early intervention
  * Personalized coping strategies
  * Progress tracking and recommendations

### Configuration
* **Provider:** Azure OpenAI API
* **Environment Variables Required:**
  ```env
  VITE_AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
  VITE_AZURE_OPENAI_API_KEY=your-api-key
  VITE_AZURE_OPENAI_DEPLOYMENT=your-deployment-name
  VITE_AZURE_OPENAI_API_VERSION=2024-08-01-preview
  ```

### ⚠️ Current Status
- 🟡 Configuration present
- ❌ Frontend integration not yet implemented
- ❌ Chat UI not connected
- [ ] Backend endpoints for chat history needed

---

## ⌚ Smartwatch & Wearable Data Integration

Supports health data integration from wearable devices and Health Connect APIs:

### Supported Metrics
* **Sleep** - Duration, quality, REM/deep sleep tracking
* **Heart Rate** - Real-time HR, resting HR, HRV
* **Oxygen Level (SpO2)** - Blood oxygen saturation monitoring
* **Activity** - Steps, calories, movement patterns
* **Temperature** - Body temperature monitoring

### Display & Analysis
* Real-time data visualization with Recharts charts
* Historical trends and patterns
* Anomaly detection and alerts
* Integration with AI insights for health recommendations

### ⚠️ Current Status
- 🟡 Mock data only
- ❌ Real device integration not implemented
- [ ] Health Connect API connection needed
- [ ] Real-time data sync needed

---

## 🚀 Deployment (Vercel)

WellMind Portal is configured for **Vercel serverless deployment** using **Nitro**.

### Build Configuration

**Build Command:**
```bash
npm run build
```

**Output Directory:** `.vercel/output` (auto-detected by Vercel)

**Key Files:**
- [vercel.json](vercel.json) - Vercel configuration
- [vite.config.ts](vite.config.ts) - Vite + Nitro preset

### Environment Variables (Vercel)
Set in Vercel dashboard:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
VITE_AZURE_OPENAI_ENDPOINT=...
VITE_AZURE_OPENAI_API_KEY=...
VITE_AZURE_OPENAI_DEPLOYMENT=...
VITE_AZURE_OPENAI_API_VERSION=...
```

### Pre-Deployment Checklist
- [ ] All environment variables set
- [ ] Database backups created
- [ ] Error logging configured
- [ ] Performance monitoring enabled
- [ ] Security headers configured

### ⚠️ Deployment Notes
- ❌ Do NOT set custom output directory to `dist`
- ✅ Use automatic `.vercel/output` detection
- Verify build completes without errors locally first: `npm run build`

---

## � Gaps & To-Do

### Critical (Blocking)
- **Authentication Backend** - Login must verify against database
- **Authorization Middleware** - Routes must check user roles
- **Data Persistence** - Dashboard/lists must query actual database
- **Input Validation** - All endpoints need schema validation

### High Priority
- **API Integration** - Forms and components need real API connections
- **Error Handling** - Implement global error handler and user feedback
- **Testing** - Unit and integration tests missing
- **Documentation** - API docs (Swagger) not available

### Medium Priority
- **Real-time Features** - WebSockets for notifications
- **File Management** - Upload/download with GridFS
- **Performance** - Pagination, caching, optimization
- **DevOps** - Logging, monitoring, CI/CD pipeline

### Low Priority
- **Analytics** - Advanced insights dashboard
- **Mobile Optimization** - Mobile app API compatibility
- **Accessibility** - WCAG compliance audit
- **Internationalization** - Multi-language support

---

## 💡 Future Enhancements

* **Advanced AI Analytics** - ML models for risk prediction
* **Mobile App** - Native iOS/Android companion app
* **Telehealth Integration** - Video/audio call features
* **Wearable Sync** - Direct integration with smartwatch APIs
* **Community Features** - Forums, group therapy sessions
* **Gamification** - Wellness challenges and rewards
* **Export Reports** - PDF/CSV generation
* **Multi-language Support** - i18n implementation

---

## 👨‍💻 Project Information

* **Status:** Active Development
* **Version:** 0.1.0 (Pre-release)
* **Last Updated:** 2026-07-14
* **License:** (Add your license)

---

## 🤝 Contributing

(Add contribution guidelines)

---

## 📞 Support

For issues, feature requests, or documentation improvements, please create an issue or contact the development team.

---

## 📖 Quick Reference

**Key Files to Understand:**
* [src/router.tsx](src/router.tsx) - Router setup and providers
* [src/lib/auth.ts](src/lib/auth.ts) - Authentication logic
* [src/lib/apiClient.ts](src/lib/apiClient.ts) - API request handling
* [api/server.js](api/server.js) - Express server configuration
* [config/db.js](config/db.js) - Database connection

**Key Features:**
* Role-based dashboards (Admin/Counselor)
* MongoDB database with 5 core models
* REST API with Express
* Real-time-ready architecture
* Vercel deployment configured

---

**Made with ❤️ for mental health support**
