const { pool } = require('../config/database');
const crypto = require('crypto');

class PasswordReset {
  static hashToken(token) {
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  static async deleteAllForEmail(email) {
    const connection = await pool.getConnection();
    try {
      await connection.query('DELETE FROM password_resets WHERE email = ?', [email]);
    } finally {
      connection.release();
    }
  }

  static async create(email, token) {
    const tokenHash = this.hashToken(token);
    const connection = await pool.getConnection();
    try {
      // 1 hour validity
      await connection.query(
        `INSERT INTO password_resets (email, tokenHash, expiresAt)
         VALUES (?, ?, datetime('now', '+1 hour'))`,
        [email, tokenHash]
      );
    } finally {
      connection.release();
    }
  }

  static async findValid(token) {
    const tokenHash = this.hashToken(token);
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query(
        `SELECT * FROM password_resets
         WHERE tokenHash = ? AND expiresAt > datetime('now')`,
        [tokenHash]
      );
      return rows[0];
    } finally {
      connection.release();
    }
  }
}

module.exports = PasswordReset;
