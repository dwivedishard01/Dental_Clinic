const Doctor = require('../models/Doctor');

exports.create = async (req, res) => {
  try {
    const { name, specialization, experience } = req.body;

    if (!name || !specialization) {
      return res.status(400).json({ message: 'Name and specialization are required' });
    }

    const result = await Doctor.create({ name, specialization, experience });
    res.status(201).json({
      message: 'Doctor added successfully',
      doctorId: result.insertId
    });
  } catch (error) {
    console.error('Create doctor error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const doctors = await Doctor.getAll();
    res.json(doctors);
  } catch (error) {
    console.error('Get doctors error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, specialization, experience } = req.body;

    if (!name || !specialization) {
      return res.status(400).json({ message: 'Name and specialization are required' });
    }

    const existing = await Doctor.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    await Doctor.update(id, { name, specialization, experience });
    res.json({ message: 'Doctor updated successfully' });
  } catch (error) {
    console.error('Update doctor error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await Doctor.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    await Doctor.delete(id);
    res.json({ message: 'Doctor deleted successfully' });
  } catch (error) {
    console.error('Delete doctor error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
