const axios = require('axios');

const testRegister = async () => {
  try {
    const res = await axios.post('http://localhost:5000/api/v1/auth/register', {
      name: 'Admin',
      email: 'admin@test.com',
      password: 'password123',
      role: 'admin'
    });
    console.log('Registration Successful!');
    console.log(res.data);
  } catch (err) {
    console.error('Registration Failed!');
    console.error(err.response?.data || err.message);
  }
};

testRegister();
