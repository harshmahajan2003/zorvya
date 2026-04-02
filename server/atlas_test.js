const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGODB_URI;
console.log('Testing raw connection to URI...');

mongoose.connect(uri)
  .then(async () => {
    console.log('Successfully connected to MongoDB Atlas!');
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections in database:', collections.map(c => c.name));
    process.exit(0);
  })
  .catch(err => {
    console.error('Connection Failed!');
    console.error('Reason:', err.message);
    process.exit(1);
  });
