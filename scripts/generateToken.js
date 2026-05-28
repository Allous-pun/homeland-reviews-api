require('dotenv').config();
const jwt = require('jsonwebtoken');

// Generate a test token for a specific user
const generateToken = (userId, email, role) => {
  const token = jwt.sign(
    { id: userId, email, role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  console.log('\n Generated Token:');
  console.log('='.repeat(50));
  console.log(token);
  console.log('='.repeat(50));
  console.log(`\n Token Details:`);
  console.log(`   User ID: ${userId}`);
  console.log(`   Email: ${email}`);
  console.log(`   Role: ${role}`);
  console.log(`   Expires: 7 days\n`);
  return token;
};

// Example usage
if (require.main === module) {
  generateToken(1, 'client@example.com', 'client');
}

module.exports = generateToken;
