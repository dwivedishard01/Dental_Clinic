const express = require('express');
const doctorController = require('../controllers/doctorController');

const router = express.Router();

router.post('/', doctorController.create);
router.get('/', doctorController.getAll);
router.put('/:id', doctorController.update);
router.delete('/:id', doctorController.delete);

module.exports = router;
