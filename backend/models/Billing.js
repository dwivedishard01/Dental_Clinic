const { pool } = require('../config/database');

class Billing {
  static async create(billingData) {
    const { patient, service, amount, date, doctor } = billingData;
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'INSERT INTO billing (patient, service, amount, date, doctor) VALUES (?, ?, ?, ?, ?)',
        [patient, service, amount, date || null, doctor || null]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  static async getAll() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT * FROM billing ORDER BY id DESC');
      return rows;
    } finally {
      connection.release();
    }
  }

  static async findById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT * FROM billing WHERE id = ?', [id]);
      return rows[0];
    } finally {
      connection.release();
    }
  }

  static async delete(id) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query('DELETE FROM billing WHERE id = ?', [id]);
      return result;
    } finally {
      connection.release();
    }
  }

  static async getTotalRevenue() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT COALESCE(SUM(amount), 0) as total FROM billing');
      return rows[0].total;
    } finally {
      connection.release();
    }
  }
}

module.exports = Billing;
