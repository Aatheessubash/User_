const nodemailer = require('nodemailer');

// Validate email configuration
const isEmailConfigured = () => {
  return !!(
    process.env.EMAIL_HOST &&
    process.env.EMAIL_USER &&
    process.env.EMAIL_PASS &&
    process.env.EMAIL_FROM
  );
};

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

const sendOTP = async (email, otp) => {
  // Check if email is configured
  if (!isEmailConfigured()) {
    console.error('❌ Email configuration missing! Set EMAIL_HOST, EMAIL_USER, EMAIL_PASS, EMAIL_FROM in .env');
    return false;
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset OTP - User Management System',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Password Reset Request</h2>
          <p>You requested to reset your password. Use the OTP code below:</p>
          <div style="background: #f4f4f4; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
            <h1 style="color: #4CAF50; font-size: 36px; letter-spacing: 8px; margin: 0;">${otp}</h1>
          </div>
          <p><strong>⏱️ Valid for 10 minutes only</strong></p>
          <p style="color: #666; font-size: 14px; margin-top: 30px;">If you didn't request this, ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          <p style="color: #999; font-size: 12px;">User Management System</p>
        </div>
      `
    });
    console.log('✅ OTP email sent successfully:', info.messageId);
    return true;
  } catch (err) {
    console.error('❌ Email send error:', err.message);
    if (err.code === 'EAUTH') {
      console.error('→ Authentication failed. Check EMAIL_USER and EMAIL_PASS');
    } else if (err.code === 'ECONNECTION') {
      console.error('→ Connection failed. Check EMAIL_HOST and EMAIL_PORT');
    }
    return false;
  }
};

module.exports = { sendOTP };

