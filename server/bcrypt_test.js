const bcrypt = require('bcryptjs');

const testBcrypt = async () => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('password123', salt);
    console.log('Hash successful:', hash);
    const match = await bcrypt.compare('password123', hash);
    console.log('Match successful:', match);
    process.exit(0);
  } catch (err) {
    console.error('Bcrypt error:', err.message);
    process.exit(1);
  }
};

testBcrypt();
