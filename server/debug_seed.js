const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

const testSeed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    await User.deleteMany({});
    console.log('Deleted existing users');
    
    const user = await User.create({
      name: 'Admin',
      email: 'admin@test.com',
      password: 'password123',
      role: 'admin'
    });
    console.log('User created successfully:', user.email);
    process.exit(0);
  } catch (err) {
    console.error('Error during seeding:');
    console.error(err);
    if (err.errors) {
      Object.keys(err.errors).forEach(key => {
        console.error(`Field: ${key}, Message: ${err.errors[key].message}`);
      });
    }
    process.exit(1);
  }
};

testSeed();
