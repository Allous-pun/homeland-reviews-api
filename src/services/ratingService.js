const db = require('../config/database');

class RatingService {
  static async updateFreelancerAverageRating(freelancerId, client) {
    // SQLite doesn't use client parameter, just update directly
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT COALESCE(AVG(rating), 0) as avg_rating FROM reviews WHERE freelancer_id = ?',
        [freelancerId],
        (err, result) => {
          if (err) reject(err);
          
          const avgRating = parseFloat(result.avg_rating).toFixed(2);
          
          db.run(
            'UPDATE users SET average_rating = ? WHERE id = ?',
            [avgRating, freelancerId],
            function(err) {
              if (err) reject(err);
              
              db.get(
                'SELECT id, email, full_name, role, average_rating FROM users WHERE id = ?',
                [freelancerId],
                (err, user) => {
                  if (err) reject(err);
                  else resolve(user);
                }
              );
            }
          );
        }
      );
    });
  }

  static async getRatingStats(freelancerId) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT 
          COUNT(*) as total_reviews,
          AVG(rating) as average_rating,
          ROUND(AVG(rating), 2) as average_rounded,
          SUM(CASE WHEN rating = 5 THEN 1 ELSE 0 END) as five_star,
          SUM(CASE WHEN rating = 4 THEN 1 ELSE 0 END) as four_star,
          SUM(CASE WHEN rating = 3 THEN 1 ELSE 0 END) as three_star,
          SUM(CASE WHEN rating = 2 THEN 1 ELSE 0 END) as two_star,
          SUM(CASE WHEN rating = 1 THEN 1 ELSE 0 END) as one_star
        FROM reviews
        WHERE freelancer_id = ?`,
        [freelancerId],
        (err, row) => {
          if (err) reject(err);
          else resolve(row || {
            total_reviews: 0,
            average_rating: 0,
            average_rounded: 0,
            five_star: 0,
            four_star: 0,
            three_star: 0,
            two_star: 0,
            one_star: 0
          });
        }
      );
    });
  }
}

module.exports = RatingService;
