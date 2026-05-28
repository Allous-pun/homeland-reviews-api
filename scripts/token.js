const jwt = require('jsonwebtoken');
require('dotenv').config();

// Generate a token for a specific user
function generateToken(userId, email, role) {
  const token = jwt.sign(
    { id: userId, email, role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  
  console.log('\n╔════════════════════════════════════════════════╗');
  console.log('║           🔑 YOUR AUTHENTICATION TOKEN          ║');
  console.log('╚════════════════════════════════════════════════╝\n');
  console.log(token);
  console.log('\n╔════════════════════════════════════════════════╗');
  console.log('║              📋 TOKEN DETAILS                   ║');
  console.log('╚════════════════════════════════════════════════╝');
  console.log(`   User ID:    ${userId}`);
  console.log(`   Email:      ${email}`);
  console.log(`   Role:       ${role}`);
  console.log(`   Expires:    7 days`);
  console.log('\n💡 Use this token in your API requests:');
  console.log(`   Authorization: Bearer ${token}\n`);
  
  return token;
}

// Generate token for client (ID 1 based on seed)
generateToken(1, 'client@example.com', 'client');
