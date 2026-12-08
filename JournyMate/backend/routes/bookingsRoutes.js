const express = require('express');
const router = express.Router();
const bookingsController = require('../controllers/bookingsController');
const bookingsLookupController = require('../controllers/bookingsLookupController');

router.post('/', bookingsController.createBooking);
router.get('/', bookingsController.getAllBookings);
router.get('/by-email/:email', bookingsLookupController.getBookingsByEmail);
router.patch('/:id/cancel', bookingsController.cancelBooking); // the ❌ button hits this

module.exports = router;
