const { validationResult } = require('express-validator');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const { signAccessToken, signRefreshToken } = require('../utils/token');
const { sendOTP } = require('../utils/email');

// In-memory refresh token store (for demo). Replace with DB or Redis in production.
let refreshTokensStore = {};
// In-memory OTP store: { email: { otp, expiresAt } }
let otpStore = {};

exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, phone, address, state, city, country, pincode, password } = req.body;
  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already in use' });

    const hashed = await bcrypt.hash(password, 10);

    const profile_image = req.file ? `uploads/${req.file.filename}` : undefined;

    const user = await User.create({ name, email, phone, address, state, city, country, pincode, password: hashed, profile_image });

    const payload = { id: user._id, role: user.role };
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    // store refresh token (simple rotation-ready approach)
    refreshTokensStore[user._id] = refreshToken;

    res.status(201).json({ user, accessToken, refreshToken });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  const { identifier, password } = req.body; // identifier can be email or phone
  try {
    const user = await User.findOne({ $or: [{ email: identifier }, { phone: identifier }] });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });

    const payload = { id: user._id, role: user.role };
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    refreshTokensStore[user._id] = refreshToken;

    res.json({ user: user.toJSON(), accessToken, refreshToken });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.refreshToken = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(400).json({ message: 'Refresh token required' });
  try {
    const jwt = require('jsonwebtoken');
    const payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    const stored = refreshTokensStore[payload.id];
    if (!stored || stored !== refreshToken) return res.status(401).json({ message: 'Invalid refresh token' });

    // rotate
    const newAccess = signAccessToken({ id: payload.id, role: payload.role });
    const newRefresh = signRefreshToken({ id: payload.id, role: payload.role });
    refreshTokensStore[payload.id] = newRefresh;

    res.json({ accessToken: newAccess, refreshToken: newRefresh });
  } catch (err) {
    console.error(err);
    res.status(401).json({ message: 'Invalid refresh token' });
  }
};

exports.logout = async (req, res) => {
  const { user } = req;
  if (user) {
    delete refreshTokensStore[user._id];
  }
  res.json({ message: 'Logged out' });
};

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email required' });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found with this email' });

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    otpStore[email] = { otp, expiresAt };

    // Send OTP via email
    const sent = await sendOTP(email, otp);
    if (!sent) {
      return res.status(500).json({ message: 'Failed to send OTP email. Check email configuration.' });
    }

    res.json({ message: 'OTP sent to your email', email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.verifyOTP = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ message: 'Email and OTP required' });

  try {
    const stored = otpStore[email];
    if (!stored) return res.status(400).json({ message: 'No OTP found for this email' });
    if (Date.now() > stored.expiresAt) {
      delete otpStore[email];
      return res.status(400).json({ message: 'OTP expired' });
    }
    if (stored.otp !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    // OTP verified successfully
    res.json({ message: 'OTP verified', email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  if (!email || !otp || !newPassword) {
    return res.status(400).json({ message: 'Email, OTP, and new password required' });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  try {
    const stored = otpStore[email];
    if (!stored) return res.status(400).json({ message: 'No OTP found for this email' });
    if (Date.now() > stored.expiresAt) {
      delete otpStore[email];
      return res.status(400).json({ message: 'OTP expired' });
    }
    if (stored.otp !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    // OTP valid, update password
    const hashed = await bcrypt.hash(newPassword, 10);
    const user = await User.findOneAndUpdate({ email }, { password: hashed }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Clear OTP
    delete otpStore[email];

    res.json({ message: 'Password reset successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
