const { pool } = require('../config/database');

class Appointment {
  static async create(appointmentData) {
    const { patient, doctor, date, time, status } = appointmentData;
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'INSERT INTO appointments (patient, doctor, date, time, status) VALUES (?, ?, ?, ?, ?)',
        [patient, doctor, date || null, time || null, status || 'Scheduled']
      );
      return result;
    } finally {
      connection.release();
    }
  }

  static async getAll() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT * FROM appointments ORDER BY id DESC');
      return rows;
    } finally {
      connection.release();
    }
  }

  static async findById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT * FROM appointments WHERE id = ?', [id]);
      return rows[0];
    } finally {
      connection.release();
    }
  }

  static async updateStatus(id, status) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'UPDATE appointments SET status = ? WHERE id = ?',
        [status, id]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  static async delete(id) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query('DELETE FROM appointments WHERE id = ?', [id]);
      return result;
    } finally {
      connection.release();
    }
  }

  static async count() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query('SELECT COUNT(*) as count FROM appointments');
      return rows[0].count;
    } finally {
      connection.release();
    }
  }
}

module.exports = Appointment;
