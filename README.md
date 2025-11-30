# MERN User Management System

This repository contains a complete MERN (MongoDB, Express, React, Node) User Management System with JWT authentication, user CRUD operations, admin dashboard, and **email-based password reset with OTP**.

## 📁 Project Structure

- `backend/` — Express API server with MongoDB
- `frontend/` — React (Vite) admin UI with Material-UI

## ✨ Features

- ✅ User Registration & Login with JWT (access + refresh tokens)
- ✅ Admin Dashboard with search, filter, pagination
- ✅ User CRUD operations (view, edit, delete)
- ✅ Profile picture upload with Multer
- ✅ Role-based access control (Admin/User)
- ✅ **Forgot Password with Email OTP** (6-digit, 10-min expiry)
- ✅ Admin can change user passwords
- ✅ bcrypt password hashing
- ✅ MongoDB with Mongoose

## 🚀 Quick Start

### 1. Backend Setup

```powershell
cd backend
npm install
```

**Configure Environment:**
1. Copy `.env.example` to `.env`
2. **IMPORTANT**: Set up email credentials for OTP feature
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/mern_user_mgmt
   ACCESS_TOKEN_SECRET=your_secret_here
   REFRESH_TOKEN_SECRET=your_refresh_secret_here
   PORT=5000
   
   # Email Configuration (Required for Forgot Password)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   EMAIL_FROM=your_email@gmail.com
   ```

**Seed Database:**
```powershell
node src/seed.js
```

**Start Server:**
```powershell
npm run dev
```

### 2. Frontend Setup

```powershell
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

## 📧 Email Setup for Forgot Password

**See `EMAIL_SETUP_GUIDE.md` for detailed instructions!**

Quick Gmail setup:
1. Enable 2FA on your Google account
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Add credentials to `backend/.env`
4. Test with: `node backend/src/test-email.js`

## 🧪 Test Credentials

After running `seed.js`:

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | Pass1234 | Admin |
| john.doe@example.com | Pass1234 | User |
| jane.smith@example.com | Pass1234 | User |

## 🐛 Recent Bug Fixes

### Forgot Password Feature (Latest)
- ✅ Added email configuration validation
- ✅ Improved error messages with detailed logging
- ✅ Fixed OTP input validation (6 digits only)
- ✅ Added loading states and better UX
- ✅ Fixed resend OTP functionality
- ✅ Added TLS support for SMTP

## 📚 Documentation

- `API_DOCUMENTATION.md` — Complete API reference
- `EMAIL_SETUP_GUIDE.md` — Email configuration guide
- `ER_DIAGRAM.txt` — Database schema
- `postman_collection.json` — Postman collection for testing

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express 4.18.2
- MongoDB + Mongoose 7.4.1
- JWT (access & refresh tokens)
- bcrypt for password hashing
- Multer for file uploads
- nodemailer for OTP emails

**Frontend:**
- React 18.2.0 + Vite 5.4.21
- Redux Toolkit for state management
- Material-UI 5.15.12
- React Router DOM 6.17.0
- Axios for API calls

## 📝 API Endpoints

**Authentication:**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/forgot-password` - Send OTP to email
- `POST /api/auth/verify-otp` - Verify OTP code
- `POST /api/auth/reset-password` - Reset password with OTP

**Users (Protected):**
- `GET /api/users` - Get all users (with search/filter/pagination)
- `GET /api/users/:id` - Get single user
- `PATCH /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `PATCH /api/users/:id/password` - Admin change user password

## 🔐 Security Features

- Password hashing with bcrypt (cost factor 10)
- JWT with refresh token rotation
- Protected routes with authentication middleware
- Role-based authorization
- Password excluded from JSON responses
- CORS and Helmet for security headers

## 🚀 Production Deployment

**Before deploying:**
1. Replace in-memory stores (OTP, refresh tokens) with Redis
2. Use environment-specific secrets
3. Enable HTTPS only
4. Add rate limiting for OTP requests
5. Use professional email service (SendGrid, AWS SES)
6. Set up monitoring and logging

---

**Need help?** Check `EMAIL_SETUP_GUIDE.md` or see `API_DOCUMENTATION.md` for details!

