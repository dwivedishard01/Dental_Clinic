const Appointment = require('../models/Appointment');

exports.create = async (req, res) => {
  try {
    const { patient, doctor, date, time, status } = req.body;

    if (!patient || !doctor) {
      return res.status(400).json({ message: 'Patient and doctor are required' });
    }

    const result = await Appointment.create({ patient, doctor, date, time, status });
    res.status(201).json({
      message: 'Appointment booked successfully',
      appointmentId: result.insertId
    });
  } catch (error) {
    console.error('Create appointment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const appointments = await Appointment.getAll();
    res.json(appointments);
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    const existing = await Appointment.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    await Appointment.updateStatus(id, status);
    res.json({ message: 'Appointment status updated successfully' });
  } catch (error) {
    console.error('Update appointment status error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await Appointment.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    await Appointment.delete(id);
    res.json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('Delete appointment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
