const Patient = require('../models/Patient');

exports.create = async (req, res) => {
  try {
    const { name, age, gender, contact } = req.body;

    if (!name || !gender) {
      return res.status(400).json({ message: 'Name and gender are required' });
    }

    const result = await Patient.create({ name, age, gender, contact });
    res.status(201).json({
      message: 'Patient added successfully',
      patientId: result.insertId
    });
  } catch (error) {
    console.error('Create patient error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const patients = await Patient.getAll();
    res.json(patients);
  } catch (error) {
    console.error('Get patients error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, age, gender, contact } = req.body;

    if (!name || !gender) {
      return res.status(400).json({ message: 'Name and gender are required' });
    }

    const existing = await Patient.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    await Patient.update(id, { name, age, gender, contact });
    res.json({ message: 'Patient updated successfully' });
  } catch (error) {
    console.error('Update patient error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await Patient.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    await Patient.delete(id);
    res.json({ message: 'Patient deleted successfully' });
  } catch (error) {
    console.error('Delete patient error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
