const { pool } = require('../config/database');

class User {
  static async create(userData) {
    const { name, email, password, phone } = userData;
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)',
        [name, email, password, phone]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  static async findByEmail(email) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );
      return rows[0];
    } finally {
      connection.release();
    }
  }

  static async findById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query(
        'SELECT * FROM users WHERE id = ?',
        [id]
      );
      return rows[0];
    } finally {
      connection.release();
    }
  }

  static async getAll() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT id, name, email, phone, createdAt FROM users');
      return rows;
    } finally {
      connection.release();
    }
  }

  static async updatePassword(email, hashedPassword) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        `UPDATE users SET password = ?, updatedAt = CURRENT_TIMESTAMP WHERE email = ?`,
        [hashedPassword, email]
      );
      return result;
    } finally {
      connection.release();
    }
  }
}

module.exports = User;
