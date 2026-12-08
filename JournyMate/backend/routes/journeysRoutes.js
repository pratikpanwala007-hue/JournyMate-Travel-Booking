const express = require('express');
const router = express.Router();
const journeysController = require('../controllers/journeysController');

router.get('/', journeysController.getAllJourneys);
router.get('/:id', journeysController.getJourneyById);

module.exports = router;
