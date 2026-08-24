const express = require('express');
const patientController = require('../controllers/patientController');

const router = express.Router();

router.post('/', patientController.create);
router.get('/', patientController.getAll);
router.put('/:id', patientController.update);
router.delete('/:id', patientController.delete);

module.exports = router;
