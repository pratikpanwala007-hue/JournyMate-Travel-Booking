const store = require('../data/journeys');
const { getIsConnected } = require('../config/db');
const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
  const {
    journeyId,
    itemId,
    bookingType = 'journey',
    userName,
    email,
    phone,
    seats,
    travelDate,
    totalPrice,
    journeyTitle,
    itemTitle,
    itemLocation,
    travelMode,
  } = req.body;

  const finalItemId = itemId || journeyId;
  if (!userName || !finalItemId) {
    return res.status(400).json({
      success: false,
      message: 'userName and itemId (or journeyId) are required',
    });
  }

  const payload = {
    userName,
    email: email || '',
    phone: phone || '',
    bookingType: bookingType || 'journey',
    itemId: String(finalItemId),
    itemTitle: itemTitle || journeyTitle || '',
    itemLocation: itemLocation || '',
    seats: seats || 1,
    travelDate: travelDate || '',
    travelMode: travelMode || 'bus',
    totalPrice: Number(totalPrice) || 0,
    status: 'Confirmed',
  };

  try {
    if (getIsConnected()) {
      const booking = await Booking.create(payload);
      return res.status(201).json({
        success: true,
        message: 'Booking confirmed! Saved to MongoDB.',
        booking: {
          id: booking._id,
          ...booking.toObject(),
          journeyId: booking.itemId,
          journeyTitle: booking.itemTitle,
        },
      });
    }

    // Fallback: in-memory
    const booking = store.addBooking({
      journeyId: finalItemId,
      userName,
      email,
      phone,
      seats: seats || 1,
      travelDate,
      totalPrice,
      journeyTitle: itemTitle || journeyTitle,
      travelMode: travelMode || 'bus',
      bookingType: bookingType || 'journey',
      itemLocation,
    });
    res.status(201).json({ success: true, message: 'Booking confirmed! (in-memory)', booking });
  } catch (err) {
    console.error('createBooking error:', err);
    res.status(500).json({ success: false, message: 'Could not save booking.' });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    if (getIsConnected()) {
      const list = await Booking.find().sort({ createdAt: -1 }).lean();
      const data = list.map((b) => ({
        id: b._id,
        ...b,
        journeyId: b.itemId,
        journeyTitle: b.itemTitle,
      }));
      return res.json({ success: true, data });
    }
    res.json({ success: true, data: store.getBookings() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    if (getIsConnected()) {
      const booking = await Booking.findByIdAndUpdate(
        req.params.id,
        { status: 'Cancelled' },
        { new: true }
      );
      if (!booking) {
        return res.status(404).json({ success: false, message: 'Booking not found' });
      }
      return res.json({
        success: true,
        message: 'Booking cancelled — no hard feelings.',
        data: { id: booking._id, ...booking.toObject() },
      });
    }

    const cancelled = store.cancelBooking(req.params.id);
    if (!cancelled) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.json({ success: true, message: 'Booking cancelled — no hard feelings.', data: cancelled });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
