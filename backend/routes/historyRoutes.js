const express = require('express');
const historyController = require('../controllers/historyController');

const router = express.Router();

router.post('/', historyController.create);
router.get('/', historyController.getAll);
router.delete('/:id', historyController.delete);

module.exports = router;
