const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['viewer', 'analyst', 'admin'], default: 'viewer' },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const UserTest = mongoose.model('UserTest', userSchema);

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected!');
    
    await UserTest.deleteMany({});
    
    const user = new UserTest({
      name: 'Admin',
      email: 'admin@test.com',
      password: 'password123',
      role: 'admin'
    });
    
    await user.save();
    console.log('User saved!');
    
    process.exit(0);
  } catch (err) {
    console.error('FULL ERROR JSON:');
    console.log(JSON.stringify(err, null, 2));
    console.error('Error Stack:');
    console.error(err.stack);
    process.exit(1);
  }
};

run();
