require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const path = require('path');

async function fixImagePaths() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const users = await User.find({});
    console.log(`Found ${users.length} users`);

    let updated = 0;
    for (const user of users) {
      if (user.profile_image && (user.profile_image.includes('\\') || user.profile_image.includes(':/') || user.profile_image.startsWith('/'))) {
        // Extract just the filename from the full path
        const filename = path.basename(user.profile_image);
        const newPath = `uploads/${filename}`;
        
        console.log(`Updating ${user.name}:`);
        console.log(`  Old: ${user.profile_image}`);
        console.log(`  New: ${newPath}`);
        
        user.profile_image = newPath;
        await user.save();
        updated++;
      }
    }

    console.log(`\n✅ Updated ${updated} users`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixImagePaths();
