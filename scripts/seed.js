const db = require('../src/config/database');
const bcrypt = require('bcrypt');

const runQuery = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
};

const getQuery = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

async function seed() {
  console.log('🌱 Seeding database...');
  
  try {
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    // Insert client
    await runQuery(`
      INSERT OR IGNORE INTO users (email, password_hash, full_name, role)
      VALUES (?, ?, ?, ?)
    `, ['client@example.com', hashedPassword, 'John Client', 'client']);
    
    // Insert freelancer
    await runQuery(`
      INSERT OR IGNORE INTO users (email, password_hash, full_name, role)
      VALUES (?, ?, ?, ?)
    `, ['freelancer@example.com', hashedPassword, 'Jane Freelancer', 'freelancer']);
    
    // Get client ID
    const client = await getQuery('SELECT id FROM users WHERE email = ?', ['client@example.com']);
    
    // Get freelancer ID
    const freelancer = await getQuery('SELECT id FROM users WHERE email = ?', ['freelancer@example.com']);
    
    if (client && freelancer) {
      // Insert contract
      await runQuery(`
        INSERT OR IGNORE INTO contracts (client_id, freelancer_id, title, status)
        VALUES (?, ?, ?, ?)
      `, [client.id, freelancer.id, 'Website Development', 'approved']);
      
      console.log('✅ Seed complete!');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log(`📋 Client ID:     ${client.id}`);
      console.log(`📋 Freelancer ID: ${freelancer.id}`);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('\n💡 Test accounts:');
      console.log(`   Client email:    client@example.com`);
      console.log(`   Freelancer email: freelancer@example.com`);
      console.log(`   Password:        password123`);
    } else {
      console.error('❌ Could not find client or freelancer after insertion');
    }
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  }
}

// Run seed
seed();
