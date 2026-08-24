const { pool } = require('../config/database');

class Patient {
  static async create(patientData) {
    const { name, age, gender, contact } = patientData;
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'INSERT INTO patients (name, age, gender, contact) VALUES (?, ?, ?, ?)',
        [name, age || null, gender, contact || null]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  static async getAll() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT * FROM patients ORDER BY id DESC');
      return rows;
    } finally {
      connection.release();
    }
  }

  static async findById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT * FROM patients WHERE id = ?', [id]);
      return rows[0];
    } finally {
      connection.release();
    }
  }

  static async update(id, patientData) {
    const { name, age, gender, contact } = patientData;
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'UPDATE patients SET name = ?, age = ?, gender = ?, contact = ? WHERE id = ?',
        [name, age || null, gender, contact || null, id]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  static async delete(id) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query('DELETE FROM patients WHERE id = ?', [id]);
      return result;
    } finally {
      connection.release();
    }
  }

  static async count() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT COUNT(*) as count FROM patients');
      return rows[0].count;
    } finally {
      connection.release();
    }
  }
}

module.exports = Patient;
