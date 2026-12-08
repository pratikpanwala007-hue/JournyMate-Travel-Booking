const store = require('../data/journeys');
const { getIsConnected } = require('../config/db');
const Booking = require('../models/Booking');

// Supports both /by-email/:email and ?email=
exports.getBookingsByEmail = async (req, res) => {
  const email = (req.params.email || req.query.email || '').toLowerCase().trim();
  if (!email) {
    return res.status(400).json({ success: false, message: 'email required' });
  }

  try {
    if (getIsConnected()) {
      const list = await Booking.find({ email: new RegExp(`^${email}$`, 'i') })
        .sort({ createdAt: -1 })
        .lean();
      const data = list.map((b) => ({
        id: b._id,
        ...b,
        journeyId: b.itemId,
        journeyTitle: b.itemTitle,
      }));
      return res.json({ success: true, data });
    }

    const bookings = store.getBookings().filter(
      (b) => (b.email || '').toLowerCase() === email
    );
    res.json({ success: true, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
