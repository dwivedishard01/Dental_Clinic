const { pool } = require('../config/database');

class History {
  static async create(historyData) {
    const { patient, visitedOn, doctor, purpose } = historyData;
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'INSERT INTO visit_history (patient, visitedOn, doctor, purpose) VALUES (?, ?, ?, ?)',
        [patient, visitedOn || null, doctor || null, purpose || null]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  static async getAll() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT * FROM visit_history ORDER BY id DESC');
      return rows;
    } finally {
      connection.release();
    }
  }

  static async findById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT * FROM visit_history WHERE id = ?', [id]);
      return rows[0];
    } finally {
      connection.release();
    }
  }

  static async delete(id) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query('DELETE FROM visit_history WHERE id = ?', [id]);
      return result;
    } finally {
      connection.release();
    }
  }

  static async count() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT COUNT(*) as count FROM visit_history');
      return rows[0].count;
    } finally {
      connection.release();
    }
  }
}

module.exports = History;
