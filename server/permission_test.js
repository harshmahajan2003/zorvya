const mongoose = require('mongoose');
require('dotenv').config();

const testWrite = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected!');
    
    // Test write in a temporary collection
    const testColl = mongoose.connection.collection('test_permission');
    await testColl.insertOne({ test: true, date: new Date() });
    console.log('Write Successful!');
    
    await testColl.deleteOne({ test: true });
    console.log('Delete Successful!');
    
    process.exit(0);
  } catch (err) {
    console.error('Permission Check Failed!');
    console.error(err.message);
    process.exit(1);
  }
};

testWrite();
