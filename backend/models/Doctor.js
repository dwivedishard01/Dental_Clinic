const { pool } = require('../config/database');

class Doctor {
  static async create(doctorData) {
    const { name, specialization, experience } = doctorData;
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'INSERT INTO doctors (name, specialization, experience) VALUES (?, ?, ?)',
        [name, specialization, experience || null]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  static async getAll() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT * FROM doctors ORDER BY id DESC');
      return rows;
    } finally {
      connection.release();
    }
  }

  static async findById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT * FROM doctors WHERE id = ?', [id]);
      return rows[0];
    } finally {
      connection.release();
    }
  }

  static async update(id, doctorData) {
    const { name, specialization, experience } = doctorData;
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'UPDATE doctors SET name = ?, specialization = ?, experience = ? WHERE id = ?',
        [name, specialization, experience || null, id]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  static async delete(id) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query('DELETE FROM doctors WHERE id = ?', [id]);
      return result;
    } finally {
      connection.release();
    }
  }

  static async count() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT COUNT(*) as count FROM doctors');
      return rows[0].count;
    } finally {
      connection.release();
    }
  }
}

module.exports = Doctor;
