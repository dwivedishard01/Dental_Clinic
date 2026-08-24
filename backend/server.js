const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const { initializeDatabase, pool } = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const patientRoutes = require('./routes/patientRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const billingRoutes = require('./routes/billingRoutes');
const historyRoutes = require('./routes/historyRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve the built Angular app (production deployment)
const distDir = path.join(__dirname, '..', 'dist', 'Dental_Project', 'browser');
app.use(express.static(distDir));

// Initialize database and create tables
initializeDatabase().catch(error => {
  console.error('Failed to initialize database:', error);
  process.exit(1);
});

// Routes
app.use('/api/auth', userRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/reports', reportRoutes);

// Dashboard / reports stats endpoint
app.get('/api/stats', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query(`
        SELECT
          (SELECT COUNT(*) FROM patients) AS totalPatients,
          (SELECT COUNT(*) FROM doctors) AS totalDoctors,
          (SELECT COUNT(*) FROM appointments) AS totalAppointments,
          (SELECT COALESCE(SUM(amount), 0) FROM billing) AS totalRevenue,
          (SELECT COUNT(*) FROM visit_history) AS totalVisits
      `);
      res.json(rows[0]);
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// SPA fallback: serve index.html for any non-API route so Angular routing works on refresh
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/') || req.path.startsWith('/health')) {
    return res.status(404).json({ message: 'Not found' });
  }
  res.sendFile(path.join(distDir, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ message: 'An error occurred', error: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
