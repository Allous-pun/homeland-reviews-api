const db = require('../config/database');

class Contract {
  static async findById(contractId) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT c.*, 
                u1.email as client_email, u1.full_name as client_name,
                u2.email as freelancer_email, u2.full_name as freelancer_name
         FROM contracts c
         JOIN users u1 ON c.client_id = u1.id
         JOIN users u2 ON c.freelancer_id = u2.id
         WHERE c.id = ?`,
        [contractId],
        (err, row) => {
          if (err) reject(err);
          else resolve(row);
        }
      );
    });
  }

  static async checkClientOwnership(contractId, clientId) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT id FROM contracts WHERE id = ? AND client_id = ?',
        [contractId, clientId],
        (err, row) => {
          if (err) reject(err);
          else resolve(!!row);
        }
      );
    });
  }

  static async isApproved(contractId) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT status FROM contracts WHERE id = ?',
        [contractId],
        (err, row) => {
          if (err) reject(err);
          else resolve(row && row.status === 'approved');
        }
      );
    });
  }
}

module.exports = Contract;
