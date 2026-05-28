const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/config/database');

// Generate JWT token for testing
const generateTestToken = (userId, role) => {
  const jwt = require('jsonwebtoken');
  return jwt.sign(
    { id: userId, email: `test${userId}@example.com`, role },
    process.env.JWT_SECRET || 'test_secret',
    { expiresIn: '1h' }
  );
};

// Helper to create test data
const createTestUser = async (role) => {
  const query = `
    INSERT INTO users (email, password_hash, full_name, role)
    VALUES ($1, $2, $3, $4)
    RETURNING id
  `;
  const email = `test_${Date.now()}_${Math.random()}@example.com`;
  const result = await pool.query(query, [email, 'hash', 'Test User', role]);
  return result.rows[0].id;
};

const createTestContract = async (clientId, freelancerId, status = 'approved') => {
  const query = `
    INSERT INTO contracts (client_id, freelancer_id, title, status)
    VALUES ($1, $2, $3, $4)
    RETURNING id
  `;
  const result = await pool.query(query, [clientId, freelancerId, 'Test Contract', status]);
  return result.rows[0].id;
};

module.exports = {
  request,
  app,
  pool,
  generateTestToken,
  createTestUser,
  createTestContract
};
