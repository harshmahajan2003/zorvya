const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Transaction = require('./models/Transaction');

dotenv.config();

const users = [
  {
    name: 'Admin User',
    email: 'admin@test.com',
    password: 'password123',
    role: 'admin',
    status: 'active',
  },
  {
    name: 'Analyst User',
    email: 'analyst@test.com',
    password: 'password123',
    role: 'analyst',
    status: 'active',
  },
  {
    name: 'Viewer User',
    email: 'viewer@test.com',
    password: 'password123',
    role: 'viewer',
    status: 'active',
  },
];

const transactions = [
  { amount: 5000, type: 'income', category: 'Salary', date: new Date('2026-03-01'), notes: 'Monthly salary' },
  { amount: 1200, type: 'expense', category: 'Rent', date: new Date('2026-03-05'), notes: 'Apartment rent' },
  { amount: 200, type: 'expense', category: 'Groceries', date: new Date('2026-03-07') },
  { amount: 150, type: 'income', category: 'Dividends', date: new Date('2026-03-10') },
  { amount: 50, type: 'expense', category: 'Subscriptions', date: new Date('2026-03-15'), notes: 'Netflix' },
  { amount: 300, type: 'expense', category: 'Dining Out', date: new Date('2026-03-20') },
  { amount: 4500, type: 'income', category: 'Freelance', date: new Date('2026-03-25') },
  { amount: 80, type: 'expense', category: 'Transport', date: new Date('2026-03-28') },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding...');

    try { await mongoose.connection.db.dropCollection('users'); } catch (e) {}
    try { await mongoose.connection.db.dropCollection('transactions'); } catch (e) {}

    for (const u of users) {
      const userInstance = new User(u);
      await userInstance.save();
      console.log(`User created: ${u.email}`);
    }

    const admin = await User.findOne({ role: 'admin' });
    
    const transactionsWithUser = transactions.map(t => ({
      ...t,
      createdBy: admin._id,
    }));

    await Transaction.insertMany(transactionsWithUser);
    console.log('Transactions seeded!');

    process.exit(0);
  } catch (err) {
    console.error('SEED ERROR:');
    console.error(err);
    process.exit(1);
  }
};

seedData();
