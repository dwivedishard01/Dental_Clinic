const { pool } = require('../config/database');

exports.getDoctorPerformance = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query(`
        SELECT
          d.name,
          d.specialization AS specialty,
          COALESCE(b.visits, 0) AS visits,
          COALESCE(b.revenue, 0) AS revenue
        FROM doctors d
        LEFT JOIN (
          SELECT doctor, COUNT(*) AS visits, SUM(amount) AS revenue
          FROM billing
          WHERE doctor IS NOT NULL
          GROUP BY doctor
        ) b ON b.doctor = d.name
        ORDER BY revenue DESC
      `);
      res.json(rows);
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Doctor performance error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
