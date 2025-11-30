// require('dotenv').config();
// const connectDB = require('./config/db');
// const User = require('./models/User');
// const bcrypt = require('bcrypt');

// async function seed() {
//   try {
//     await connectDB();
//     console.log('Connected to DB — seeding...');

//     // Clear existing users (be careful in production)
//     await User.deleteMany({});

//     const users = [
//       {
//         name: 'Admin User',
//         email: 'admin@example.com',
//         phone: '9999999999',
//         address: '123 Admin Street',
//         state: 'StateA',
//         city: 'AdminCity',
//         country: 'CountryX',
//         pincode: '123456',
//         role: 'admin',
//         profile_image: ''
//       },
//       {
//         name: 'John Doe',
//         email: 'john@example.com',
//         phone: '9123456780',
//         address: '45 Market Road',
//         state: 'StateB',
//         city: 'CityOne',
//         country: 'CountryX',
//         pincode: '400001',
//         role: 'user',
//         profile_image: ''
//       },
//       {
//         name: 'Jane Smith',
//         email: 'jane@example.com',
//         phone: '9123456781',
//         address: '77 Lake Ave',
//         state: 'StateB',
//         city: 'CityTwo',
//         country: 'CountryX',
//         pincode: '400002',
//         role: 'user',
//         profile_image: ''
//       },
//       {
//         name: 'Alice Brown',
//         email: 'alice@example.com',
//         phone: '9123456782',
//         address: '12 Hill Street',
//         state: 'StateC',
//         city: 'CityThree',
//         country: 'CountryX',
//         pincode: '500001',
//         role: 'user',
//         profile_image: ''
//       },
//       {
//         name: 'Bob Green',
//         email: 'bob@example.com',
//         phone: '9123456783',
//         address: '9 River Road',
//         state: 'StateA',
//         city: 'CityFour',
//         country: 'CountryX',
//         pincode: '500002',
//         role: 'user',
//         profile_image: ''
//       }
//     ];


// seed();
