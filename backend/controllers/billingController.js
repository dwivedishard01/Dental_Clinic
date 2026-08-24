const Billing = require('../models/Billing');

exports.create = async (req, res) => {
  try {
    const { patient, service, amount, date, doctor } = req.body;

    if (!patient || !service || !amount) {
      return res.status(400).json({ message: 'Patient, service and amount are required' });
    }

    const result = await Billing.create({ patient, service, amount: Number(amount), date, doctor });
    res.status(201).json({
      message: 'Billing record added successfully',
      billingId: result.insertId
    });
  } catch (error) {
    console.error('Create billing record error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const records = await Billing.getAll();
    res.json(records);
  } catch (error) {
    console.error('Get billing records error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await Billing.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Billing record not found' });
    }

    await Billing.delete(id);
    res.json({ message: 'Billing record deleted successfully' });
  } catch (error) {
    console.error('Delete billing record error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
