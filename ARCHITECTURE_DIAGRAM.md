# MERN User Management System - Architecture Documentation

##  System Architecture

### **Overall Architecture Pattern: MVC (Model-View-Controller)**

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT TIER                              │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                    React Frontend                           │ │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────────┐ │ │
│  │  │   Pages     │ │ Components  │ │    State Management     │ │ │
│  │  │             │ │             │ │                         │ │ │
│  │  │ ◦ Login     │ │ ◦ Sidebar   │ │ ◦ Redux Store          │ │ │
│  │  │ ◦ Register  │ │ ◦ UserTable │ │ ◦ Auth Slice           │ │ │
│  │  │ ◦ Dashboard │ │ ◦ Navbar    │ │ ◦ JWT Token Management │ │ │
│  │  │ ◦ UserDetail│ │             │ │                         │ │ │
│  │  │ ◦ EditUser  │ │             │ │                         │ │ │
│  │  └─────────────┘ └─────────────┘ └─────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                  │
                            HTTP/HTTPS REST API
                                  │
┌─────────────────────────────────────────────────────────────────┐
│                       SERVER TIER                               │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                   Express.js Backend                       │ │
│  │                                                             │ │
│  │  ┌──────────────┐ ┌─────────────┐ ┌─────────────────────┐   │ │
│  │  │ Controllers  │ │ Middleware  │ │       Routes        │   │ │
│  │  │              │ │             │ │                     │   │ │
│  │  │ ◦ authCtrl   │ │ ◦ auth.js   │ │ ◦ /api/auth        │   │ │
│  │  │ ◦ userCtrl   │ │ ◦ role.js   │ │ ◦ /api/users       │   │ │
│  │  │              │ │ ◦ upload.js │ │                     │   │ │
│  │  └──────────────┘ └─────────────┘ └─────────────────────┘   │ │
│  │                                                             │ │
│  │  ┌─────────────────────────────────────────────────────────┐ │ │
│  │  │                    Models Layer                         │ │ │
│  │  │  ┌─────────────┐ ┌─────────────────────────────────────┐ │ │ │
│  │  │  │ User Model  │ │         Mongoose ODM               │ │ │ │
│  │  │  │             │ │                                     │ │ │ │
│  │  │  │ ◦ Schema    │ │ ◦ Validation Rules                 │ │ │ │
│  │  │  │ ◦ Methods   │ │ ◦ Indexing                         │ │ │ │
│  │  │  │ ◦ Statics   │ │ ◦ Relationships                    │ │ │ │
│  │  │  └─────────────┘ └─────────────────────────────────────┘ │ │ │
│  │  └─────────────────────────────────────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                  │
                           Mongoose Connection
                                  │
┌─────────────────────────────────────────────────────────────────┐
│                       DATABASE TIER                             │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                     MongoDB                                 │ │
│  │                                                             │ │
│  │  ┌─────────────────┐ ┌─────────────────┐                   │ │
│  │  │     Users       │ │    File Storage │                   │ │
│  │  │   Collection    │ │      System     │                   │ │
│  │  │                 │ │                 │                   │ │
│  │  │ ◦ User Documents│ │ ◦ Profile Images│                   │ │
│  │  │ ◦ Indexes       │ │ ◦ Static Files  │                   │ │
│  │  │ ◦ Validation    │ │                 │                   │ │
│  │  └─────────────────┘ └─────────────────┘                   │ │
│  └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## 🔧 Component Architecture

### **Frontend Component Hierarchy**

```
App.jsx (Root Component)
├── Router Configuration
├── Redux Provider
└── Route Components
    ├── Authentication Pages
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   └── ForgotPassword.jsx
    │
    ├── Protected Pages (Admin Only)
    │   ├── AdminDashboard.jsx
    │   │   ├── Sidebar.jsx
    │   │   └── UsersTable.jsx
    │   ├── UserDetails.jsx
    │   │   └── Sidebar.jsx
    │   └── EditUser.jsx
    │       └── Sidebar.jsx
    │
    └── Common Components
        ├── ErrorBoundary.jsx
        ├── Navbar.jsx
        └── Loading Components
```

### **Backend API Structure**

```
src/
├── server.js (Entry Point)
├── config/
│   └── db.js (Database Connection)
├── models/
│   └── User.js (Mongoose Schema)
├── controllers/
│   ├── authController.js
│   └── userController.js
├── middleware/
│   ├── auth.js (JWT Verification)
│   ├── role.js (Role Authorization)
│   └── upload.js (File Upload)
├── routes/
│   ├── auth.js
│   └── users.js
└── utils/
    ├── email.js
    └── token.js
```

## 📊 Data Flow Architecture

### **Authentication Flow**
```
Client Request → Express Router → Auth Middleware → Controller → Model → Database
     ↓                                    ↑
JWT Token ←── Response ←── JSON Response ←── Database Result
```

### **User Management Flow**
```
Admin Action → Protected Route → Role Check → Controller Logic → Database Operation
     ↓                                                               ↑
UI Update ←── State Update ←── API Response ←── JSON Response ←── Result
```

### **File Upload Flow**
```
File Select → Multer Middleware → File Validation → Storage → Database Path Update
     ↓                                                              ↑
Display Image ←── URL Generation ←── File Serve ←── Path Retrieval ←── Database
```

## 🛠️ Technology Integration Map

### **Frontend Tech Stack Integration**
```
React 18.2.0
├── Vite (Build Tool & Dev Server)
├── Redux Toolkit (State Management)
│   └── Auth Slice (Authentication State)
├── React Router (Routing)
├── Axios (HTTP Client)
│   └── Interceptors (Auto Auth Headers)
├── Material-UI (Components)
├── jsPDF (PDF Export)
└── react-toastify (Notifications)
```

### **Backend Tech Stack Integration**
```
Node.js
├── Express.js (Web Framework)
│   ├── CORS Middleware
│   ├── Body Parser
│   └── Static File Serving
├── MongoDB (Database)
│   └── Mongoose (ODM)
├── JWT (Authentication)
├── bcryptjs (Password Hashing)
├── Multer (File Upload)
└── nodemailer (Email Service)
```

## 🔒 Security Architecture

### **Authentication & Authorization Layers**
```
Request → CORS Check → JWT Verification → Role Authorization → Resource Access
    ↓         ↓              ↓                  ↓                    ↓
  Allow    Validate      Decode Token      Check Role           Grant/Deny
```

### **Data Protection Measures**
- **Password Security**: bcryptjs hashing with salt
- **Token Security**: JWT with expiration and secret key
- **File Upload Security**: Type validation and size limits
- **Input Validation**: Mongoose schema validation
- **CORS Protection**: Configured for specific domains

## 📈 Performance Architecture

### **Frontend Optimization**
- **Code Splitting**: React lazy loading for routes
- **State Management**: Redux for efficient re-renders
- **Bundle Optimization**: Vite for optimized builds
- **Asset Optimization**: Image compression and caching

### **Backend Optimization**
- **Database Indexing**: MongoDB indexes for fast queries
- **Middleware Efficiency**: Streamlined request processing
- **File Handling**: Efficient static file serving
- **Memory Management**: Proper connection pooling

## 🔄 API Design Pattern

### **RESTful API Endpoints**
```
Authentication:
POST /api/auth/register    - User Registration
POST /api/auth/login       - User Login
POST /api/auth/forgot      - Password Reset

User Management:
GET    /api/users          - Get All Users (with pagination)
GET    /api/users/:id      - Get Single User
PUT    /api/users/:id      - Update User
DELETE /api/users/:id      - Delete User
```

### **Response Pattern**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful",
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100
  }
}
```

## 🎯 Deployment Architecture

### **Development Environment**
```
Frontend: http://localhost:5176 (Vite Dev Server)
Backend:  http://localhost:5001 (Express Server)
Database: MongoDB (Local/Atlas)
```

### **Production Deployment Strategy**
```
Frontend: Static Build → CDN/Web Server
Backend:  Node.js → Process Manager (PM2)
Database: MongoDB Atlas (Cloud)
Files:    Cloud Storage (AWS S3/Cloudinary)
```

This architecture ensures scalability, maintainability, and security while providing a professional user experience for enterprise-level user management requirements.