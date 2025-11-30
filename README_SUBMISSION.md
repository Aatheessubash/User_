# 🚀 MERN User Management System

A comprehensive, enterprise-grade User Management System built with the MERN stack, featuring professional UI design, advanced authentication, role-based access control, and powerful data export capabilities.

![MERN Stack](https://img.shields.io/badge/MERN-Stack-green)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Latest-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![Express.js](https://img.shields.io/badge/Express.js-4.x-lightgrey)

## 🌟 **Key Features**

### **🔐 Authentication & Security**
- **Secure Registration**: Complete user registration with profile image upload
- **JWT Authentication**: Stateless authentication with token management
- **Role-Based Access**: Admin and User roles with proper authorization
- **Password Security**: bcryptjs hashing with salt for enhanced security
- **Password Reset**: Email-based password recovery system

### **👥 User Management (Admin)**
- **Complete CRUD Operations**: Create, Read, Update, Delete users
- **Advanced Search & Filtering**: Search by name/email, filter by role/state
- **Pagination**: Efficient data loading with pagination support
- **Bulk Operations**: Mass user management capabilities
- **Profile Management**: Complete user profile with image support

### **📊 Data Export & Reporting**
- **PDF Export**: Professional PDF generation for individual users
- **Bulk Export**: Export all users or filtered data to PDF
- **Professional Reports**: Clean, business-ready report formatting
- **Custom Styling**: Branded reports with proper formatting

### **🎨 Professional UI/UX**
- **Modern Design System**: Clean, professional interface for business applications
- **Responsive Layout**: Mobile-first design for all devices
- **Professional Color Palette**: Consistent design language
- **Intuitive Navigation**: Sidebar navigation with clear organization
- **Loading States**: Smooth user experience with proper feedback

### **📱 Responsive Design**
- **Mobile Optimized**: Full functionality on mobile devices
- **Tablet Support**: Optimized for tablet interfaces
- **Desktop Experience**: Rich desktop interface with advanced features

## 🛠️ **Technology Stack**

### **Frontend**
- **React 18.2.0** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Redux Toolkit** - Efficient state management for authentication
- **React Router** - Client-side routing and navigation
- **Axios** - HTTP client with interceptors for API communication
- **Material-UI** - Professional UI components
- **jsPDF** - Client-side PDF generation
- **react-toastify** - Toast notifications for user feedback

### **Backend**
- **Node.js** - JavaScript runtime for server-side development
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database for flexible data storage
- **Mongoose** - ODM for MongoDB with schema validation
- **JWT** - JSON Web Tokens for stateless authentication
- **bcryptjs** - Password hashing and security
- **Multer** - File upload handling for profile images
- **nodemailer** - Email functionality for password reset

### **Development Tools**
- **Nodemon** - Development server with auto-restart
- **ESLint** - Code quality and consistency
- **Professional CSS** - Custom styling with modern design patterns

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js (v14+ recommended)
- MongoDB (local installation or MongoDB Atlas)
- Git

### **Installation**

1. **Clone the Repository**
```bash
git clone https://github.com/YOUR_USERNAME/My_Portfolio.git
cd My_Portfolio
```

2. **Backend Setup**
```bash
cd backend
npm install
```

Create `.env` file in backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/user_management
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/user_management

JWT_SECRET=your_super_secret_jwt_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_specific_password
```

3. **Frontend Setup**
```bash
cd ../frontend
npm install
```

Create `.env` file in frontend directory:
```env
VITE_API_URL=http://localhost:5001
```

4. **Start the Application**

Backend (Terminal 1):
```bash
cd backend
npm run dev  # Starts on port 5001
```

Frontend (Terminal 2):
```bash
cd frontend
npm run dev  # Starts on port 5176
```

5. **Access the Application**
- **Frontend**: http://localhost:5176
- **Backend API**: http://localhost:5001

## 📚 **API Documentation**

### **Authentication Endpoints**
```
POST /api/auth/register    - User registration with file upload
POST /api/auth/login       - User login with JWT token
POST /api/auth/forgot      - Password reset email
```

### **User Management Endpoints (Admin Only)**
```
GET    /api/users          - Get all users (with pagination & filters)
GET    /api/users/:id      - Get single user details
PUT    /api/users/:id      - Update user information
DELETE /api/users/:id      - Delete user
```

### **File Serving**
```
GET /uploads/profile-images/:filename - Serve profile images
```

### **Request/Response Examples**

**Registration Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "country": "USA",
  "pincode": "10001"
}
```

**Login Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### **Postman Collection**
Import the included `postman_collection.json` file into Postman for complete API testing with:
- Pre-configured requests for all endpoints
- Environment variables for easy testing
- Automated token management
- Test scripts for validation

## 🗂️ **Project Structure**

```
My_Portfolio/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── userController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   ├── role.js
│   │   │   └── upload.js
│   │   ├── models/
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── users.js
│   │   ├── utils/
│   │   │   ├── email.js
│   │   │   └── token.js
│   │   ├── config/
│   │   │   └── db.js
│   │   └── server.js
│   ├── uploads/
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── UsersTable.jsx
│   │   │   └── ErrorBoundary.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── UserDetails.jsx
│   │   │   └── EditUser.jsx
│   │   ├── store/
│   │   │   ├── index.js
│   │   │   └── authSlice.js
│   │   ├── utils/
│   │   │   └── pdfExport.js
│   │   ├── api/
│   │   │   └── axios.js
│   │   └── App.jsx
│   ├── package.json
│   └── .env
├── ARCHITECTURE_DIAGRAM.md
├── PROJECT_SUBMISSION_NOTES.md
├── postman_collection.json
└── README.md
```

## 🔒 **Security Features**

- **Password Hashing**: bcryptjs with salt for secure password storage
- **JWT Authentication**: Stateless authentication with token expiration
- **Role-Based Authorization**: Middleware for protecting admin routes
- **Input Validation**: Mongoose schema validation for data integrity
- **File Upload Security**: Type and size validation for profile images
- **CORS Protection**: Configured for secure cross-origin requests

## 🎨 **UI/UX Features**

- **Professional Design**: Clean, modern business interface
- **Responsive Layout**: Mobile-first approach with tablet and desktop optimization
- **Consistent Branding**: Unified color palette and typography (Inter font)
- **Loading States**: Smooth user experience with proper loading indicators
- **Error Handling**: User-friendly error messages and validation feedback
- **Toast Notifications**: Real-time feedback for user actions

## 📊 **Database Schema**

### **User Model**
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  phone: String,
  role: String (enum: ['user', 'admin']),
  address: String,
  city: String,
  state: String,
  country: String,
  pincode: String,
  profile_image: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 **Testing**

### **Manual Testing Checklist**
- [ ] User registration with and without profile image
- [ ] User login with valid/invalid credentials
- [ ] Password reset functionality
- [ ] Admin dashboard access control
- [ ] User management CRUD operations
- [ ] Search and filtering functionality
- [ ] PDF export for individual users
- [ ] Bulk PDF export with filters
- [ ] Responsive design on different devices

### **API Testing with Postman**
1. Import the `postman_collection.json` file
2. Set up environment variables (baseUrl, token)
3. Run the complete collection for automated testing
4. Verify all endpoints return expected responses

## 🚀 **Deployment**

### **Frontend Deployment**
```bash
cd frontend
npm run build
# Deploy dist/ folder to your hosting service
```

### **Backend Deployment**
```bash
cd backend
# Set production environment variables
# Deploy to your Node.js hosting service
```

### **Environment Variables for Production**
```env
# Backend
MONGODB_URI=mongodb+srv://...
JWT_SECRET=production_secret_key
EMAIL_USER=production_email
EMAIL_PASS=production_password
NODE_ENV=production

# Frontend
VITE_API_URL=https://your-api-domain.com
```

## 🤝 **Contributing**

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 **Author**

**Subashaathees**
- GitHub: [@Aatheeswaran-M](https://github.com/Aatheeswaran-M)
- Email: subashaathees.dev@gmail.com

## 🙏 **Acknowledgments**

- React team for the amazing framework
- MongoDB team for the flexible database
- Express.js community for the robust web framework
- Material-UI team for the professional components
- All open-source contributors who made this project possible

---

**Built with ❤️ using the MERN Stack**