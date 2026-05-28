const { request, app, pool, generateTestToken, createTestUser, createTestContract } = require('./setup');

describe('Reviews API Tests', () => {
  let clientId, freelancerId, contractId, clientToken;
  
  beforeAll(async () => {
    // Create test users
    clientId = await createTestUser('client');
    freelancerId = await createTestUser('freelancer');
    contractId = await createTestContract(clientId, freelancerId, 'approved');
    clientToken = generateTestToken(clientId, 'client');
  });
  
  afterAll(async () => {
    await pool.end();
  });
  
  describe('POST /api/reviews', () => {
    test('Should create review successfully with valid data', async () => {
      const response = await request(app)
        .post('/api/reviews')
        .set('Authorization', `Bearer ${clientToken}`)
        .send({
          contract_id: contractId,
          rating: 5,
          comment: 'Excellent work! Very professional and delivered on time.'
        });
      
      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.review.rating).toBe(5);
      expect(response.body.data.freelancer.average_rating).toBe(5);
    });
    
    test('Should reject review with rating outside 1-5', async () => {
      const response = await request(app)
        .post('/api/reviews')
        .set('Authorization', `Bearer ${clientToken}`)
        .send({
          contract_id: contractId,
          rating: 6,
          comment: 'This is a valid comment with more than twenty characters.'
        });
      
      expect(response.status).toBe(400);
      expect(response.body.details).toContain('rating must be an integer between 1 and 5');
    });
    
    test('Should reject comment shorter than 20 characters', async () => {
      const response = await request(app)
        .post('/api/reviews')
        .set('Authorization', `Bearer ${clientToken}`)
        .send({
          contract_id: contractId,
          rating: 4,
          comment: 'Too short'
        });
      
      expect(response.status).toBe(400);
      expect(response.body.details[0]).toContain('at least 20 characters');
    });
  });
});
