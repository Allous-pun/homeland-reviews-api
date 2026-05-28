const db = require('../config/database');

class Review {
  static async create({ contractId, reviewerId, freelancerId, rating, comment }) {
    return new Promise((resolve, reject) => {
      const query = `
        INSERT INTO reviews (contract_id, reviewer_id, freelancer_id, rating, comment)
        VALUES (?, ?, ?, ?, ?)
        RETURNING id, contract_id, rating, comment, created_at
      `;
      
      db.run(query, [contractId, reviewerId, freelancerId, rating, comment], function(err) {
        if (err) reject(err);
        else {
          resolve({
            id: this.lastID,
            contract_id: contractId,
            rating: rating,
            comment: comment,
            created_at: new Date().toISOString()
          });
        }
      });
    });
  }

  static async existsForContract(contractId) {
    return new Promise((resolve, reject) => {
      db.get('SELECT id FROM reviews WHERE contract_id = ?', [contractId], (err, row) => {
        if (err) reject(err);
        else resolve(!!row);
      });
    });
  }

  static async findByFreelancer(freelancerId, page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    
    return new Promise((resolve, reject) => {
      db.all(`
        SELECT r.id, r.rating, r.comment, r.created_at,
               u.id as reviewer_id, u.full_name as reviewer_name, u.email as reviewer_email
        FROM reviews r
        JOIN users u ON r.reviewer_id = u.id
        WHERE r.freelancer_id = ?
        ORDER BY r.created_at DESC
        LIMIT ? OFFSET ?
      `, [freelancerId, limit, offset], (err, reviews) => {
        if (err) reject(err);
        
        db.get('SELECT COUNT(*) as total FROM reviews WHERE freelancer_id = ?', [freelancerId], (err, countResult) => {
          if (err) reject(err);
          resolve({
            reviews: reviews,
            pagination: {
              page,
              limit,
              total: countResult.total,
              pages: Math.ceil(countResult.total / limit)
            }
          });
        });
      });
    });
  }
}

module.exports = Review;
