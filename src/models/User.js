const db = require('../config/database');

class User {
  static async findById(id) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT id, email, full_name, role, average_rating, created_at FROM users WHERE id = ?',
        [id],
        (err, row) => {
          if (err) reject(err);
          else resolve(row);
        }
      );
    });
  }

  static async updateAverageRating(userId) {
    return new Promise((resolve, reject) => {
      // First get the average rating from reviews
      db.get(
        'SELECT COALESCE(AVG(rating), 0) as avg_rating FROM reviews WHERE freelancer_id = ?',
        [userId],
        (err, result) => {
          if (err) reject(err);
          
          const avgRating = result ? result.avg_rating : 0;
          
          // Update the user
          db.run(
            `UPDATE users 
             SET average_rating = ?
             WHERE id = ?`,
            [avgRating, userId],
            function(err) {
              if (err) reject(err);
              
              // Return updated user
              db.get(
                'SELECT id, email, full_name, role, average_rating FROM users WHERE id = ?',
                [userId],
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
}

module.exports = User;
