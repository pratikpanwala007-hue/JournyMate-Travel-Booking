const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const bookingsController = require('../controllers/bookingsController');
const { requireAdmin } = require('../middleware/adminAuth');

router.post('/login', adminController.adminLogin);

// Protected admin routes
router.get('/stats', requireAdmin, adminController.getStats);
router.post('/journeys', requireAdmin, adminController.addJourney);
router.delete('/journeys/:id', requireAdmin, adminController.deleteJourney);
router.get('/bookings', requireAdmin, adminController.getAllBookingsAdmin);
router.patch('/bookings/:id/cancel', requireAdmin, bookingsController.cancelBooking);

module.exports = router;
