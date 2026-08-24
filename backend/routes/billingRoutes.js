const express = require('express');
const billingController = require('../controllers/billingController');

const router = express.Router();

router.post('/', billingController.create);
router.get('/', billingController.getAll);
router.delete('/:id', billingController.delete);

module.exports = router;
