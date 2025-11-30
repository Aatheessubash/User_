// Test Email Configuration
// Run this to verify your email settings work: node backend/src/test-email.js

require('dotenv').config();
const { sendOTP } = require('./utils/email');

const testEmail = async () => {
  console.log('🧪 Testing Email Configuration...\n');
  
  // Check if all required env vars are set
  console.log('📋 Environment Variables:');
  console.log('EMAIL_HOST:', process.env.EMAIL_HOST || '❌ NOT SET');
  console.log('EMAIL_PORT:', process.env.EMAIL_PORT || '❌ NOT SET');
  console.log('EMAIL_USER:', process.env.EMAIL_USER || '❌ NOT SET');
  console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '✅ SET (hidden)' : '❌ NOT SET');
  console.log('EMAIL_FROM:', process.env.EMAIL_FROM || '❌ NOT SET');
  console.log('');

  // Ask for test email
  const testEmailAddress = process.env.TEST_EMAIL || process.env.EMAIL_USER;
  
  if (!testEmailAddress) {
    console.error('❌ No test email address found. Set TEST_EMAIL in .env or use EMAIL_USER');
    process.exit(1);
  }

  console.log(`📧 Sending test OTP to: ${testEmailAddress}\n`);
  
  const testOTP = '123456';
  const success = await sendOTP(testEmailAddress, testOTP);
  
  if (success) {
    console.log('\n✅ SUCCESS! Email sent successfully.');
    console.log('📬 Check your inbox for the test OTP email.');
    console.log(`🔢 Test OTP sent: ${testOTP}`);
  } else {
    console.log('\n❌ FAILED! Email was not sent.');
    console.log('💡 Check the error messages above for details.');
    console.log('\n🔍 Common Issues:');
    console.log('   1. Wrong EMAIL_USER or EMAIL_PASS');
    console.log('   2. Need to use App Password for Gmail');
    console.log('   3. Wrong EMAIL_HOST or EMAIL_PORT');
    console.log('   4. Firewall blocking SMTP port');
  }
  
  process.exit(success ? 0 : 1);
};

testEmail();
