const History = require('../models/History');

exports.create = async (req, res) => {
  try {
    const { patient, visitedOn, doctor, purpose } = req.body;

    if (!patient || !visitedOn || !doctor || !purpose) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const result = await History.create({ patient, visitedOn, doctor, purpose });
    res.status(201).json({
      message: 'Visit record saved successfully',
      historyId: result.insertId
    });
  } catch (error) {
    console.error('Create history record error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const records = await History.getAll();
    res.json(records);
  } catch (error) {
    console.error('Get history records error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await History.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Visit record not found' });
    }

    await History.delete(id);
    res.json({ message: 'Visit record deleted successfully' });
  } catch (error) {
    console.error('Delete history record error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
