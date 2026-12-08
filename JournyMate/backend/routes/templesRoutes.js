const express = require('express');
const router = express.Router();
const templesController = require('../controllers/templesController');

router.get('/', templesController.getAllTemples);

module.exports = router;
