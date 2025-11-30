# Email Configuration Guide for Forgot Password Feature

## Overview
The forgot password feature uses email to send 6-digit OTP codes. You need to configure SMTP settings in your `.env` file.

## ✅ Fixed Bugs

### Backend Fixes:
1. **Email Configuration Validation**: Added checks to ensure all email settings are present
2. **Better Error Messages**: Clear console logs with emojis showing exact error type
3. **TLS Support**: Added `rejectUnauthorized: false` for self-signed certificates
4. **Improved Email Template**: Professional HTML template with better styling

### Frontend Fixes:
1. **Loading States**: Added CircularProgress spinner during API calls
2. **OTP Validation**: Only accepts 6 digits, auto-strips non-numeric characters
3. **Better UX**: Disabled buttons during loading, added helper text
4. **Email Display**: Shows which email OTP was sent to
5. **Resend OTP Fix**: Properly resets state when resending

---

## 🔧 Gmail Setup (Recommended)

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account: https://myaccount.google.com/
2. Click **Security** → **2-Step Verification**
3. Follow the prompts to enable 2FA

### Step 2: Generate App Password
1. Go to: https://myaccount.google.com/apppasswords
2. Select **Mail** and your device
3. Click **Generate**
4. Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

### Step 3: Configure `.env` File
Edit `backend/.env` and replace with your details:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_char_app_password
EMAIL_FROM=your_email@gmail.com
```

**Example:**
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=john.doe@gmail.com
EMAIL_PASS=abcdefghijklmnop
EMAIL_FROM=john.doe@gmail.com
```

---

## 📧 Other Email Providers

### Outlook/Hotmail
```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_USER=your_email@outlook.com
EMAIL_PASS=your_password
EMAIL_FROM=your_email@outlook.com
```

### Yahoo Mail
```env
EMAIL_HOST=smtp.mail.yahoo.com
EMAIL_PORT=587
EMAIL_USER=your_email@yahoo.com
EMAIL_PASS=your_app_password
EMAIL_FROM=your_email@yahoo.com
```

### Custom SMTP Server
```env
EMAIL_HOST=smtp.yourdomain.com
EMAIL_PORT=587
EMAIL_USER=no-reply@yourdomain.com
EMAIL_PASS=your_smtp_password
EMAIL_FROM=no-reply@yourdomain.com
```

---

## 🧪 Testing the Feature

### 1. Start Backend
```bash
cd backend
npm start
```

You should see:
```
Connected to MongoDB
Server running on port 5000
```

### 2. Start Frontend
```bash
cd frontend
npm run dev
```

### 3. Test Flow
1. Go to: http://localhost:5173/forgot-password
2. Enter a registered email (e.g., `admin@example.com`)
3. Click **Send OTP**
4. Check your email for the 6-digit OTP
5. Enter the OTP and click **Verify OTP**
6. Enter new password (min 6 characters)
7. Click **Reset Password**
8. Login with the new password

---

## 🐛 Troubleshooting

### Error: "Failed to send OTP email"

**Console shows: "Email configuration missing"**
- **Fix**: Make sure all EMAIL_* variables are set in `.env`
- Restart the backend server after editing `.env`

**Console shows: "Authentication failed"**
- **Fix**: Double-check EMAIL_USER and EMAIL_PASS
- For Gmail, ensure you're using App Password, not your account password
- Remove any spaces from the app password

**Console shows: "Connection failed"**
- **Fix**: Check EMAIL_HOST and EMAIL_PORT
- Try port 465 with `secure: true` for SSL
- Check firewall/antivirus blocking port 587

### Frontend Issues

**OTP input not accepting numbers**
- **Fixed**: Now strips non-numeric characters automatically

**Button disabled after error**
- **Fixed**: Loading state properly resets after errors

**"Invalid OTP" even with correct code**
- Check if OTP expired (10-minute limit)
- Click "Resend OTP" to get a fresh code
- OTP is case-sensitive (numbers only)

---

## 🔒 Security Notes

1. **Never commit `.env` file to Git**
   - It's already in `.gitignore`
   - Use `.env.example` as a template

2. **App Passwords are safer than account passwords**
   - They can be revoked without changing your main password
   - Limited to specific app/device

3. **OTP Expiry**
   - OTPs expire after 10 minutes
   - Stored in memory (cleared after use)
   - In production, use Redis for distributed systems

4. **Rate Limiting** (Future Enhancement)
   - Consider adding rate limiting to prevent OTP spam
   - Example: Max 3 OTP requests per email per hour

---

## 📊 How It Works

```
User                Frontend              Backend               Email
 |                     |                     |                     |
 |--Enter Email------> |                     |                     |
 |                     |--POST /forgot-pwd-->|                     |
 |                     |                     |--Generate 6-digit-->|
 |                     |                     |--Store in otpStore  |
 |                     |                     |--Send Email-------->|
 |<--OTP sent----------|<----Success---------|                     |
 |                     |                     |                     |
 |--Enter OTP--------> |                     |                     |
 |                     |--POST /verify-otp-->|                     |
 |                     |                     |--Check otpStore     |
 |<--OTP verified------|<----Success---------|                     |
 |                     |                     |                     |
 |--New Password-----> |                     |                     |
 |                     |--POST /reset-pwd--->|                     |
 |                     |                     |--Hash password      |
 |                     |                     |--Update user        |
 |                     |                     |--Clear otpStore     |
 |<--Success redirect--|<----Success---------|                     |
```

---

## ✅ Testing Checklist

- [ ] Email credentials configured in `.env`
- [ ] Backend server running without errors
- [ ] Frontend dev server running
- [ ] Can send OTP to registered email
- [ ] Email arrives within seconds
- [ ] OTP format is 6 digits
- [ ] Can verify correct OTP
- [ ] Cannot verify wrong OTP
- [ ] OTP expires after 10 minutes
- [ ] Can reset password successfully
- [ ] Can login with new password
- [ ] Proper error messages displayed

---

## 📝 Sample Test Data

Use these test accounts (from seed.js):

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | Pass1234 | Admin |
| john.doe@example.com | Pass1234 | User |
| jane.smith@example.com | Pass1234 | User |

Try resetting password for any of these accounts!

---

## 🚀 Production Recommendations

1. **Use Redis for OTP Storage**
   - Replace in-memory `otpStore` with Redis
   - Automatic expiry with `SETEX`

2. **Add Rate Limiting**
   - Use `express-rate-limit` package
   - Limit OTP requests per IP/email

3. **Use Email Service**
   - Consider SendGrid, AWS SES, or Mailgun
   - Better deliverability than SMTP

4. **Monitor Email Sending**
   - Log all OTP send attempts
   - Alert on high failure rates

5. **HTTPS Only**
   - Never send OTPs over HTTP
   - Use SSL certificates in production
