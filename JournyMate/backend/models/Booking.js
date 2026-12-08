const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    userName: { type: String, required: true },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    // Support journeys, temples, destinations, gallery places
    bookingType: {
      type: String,
      enum: ['journey', 'temple', 'destination', 'gallery'],
      default: 'journey',
    },
    itemId: { type: String, required: true }, // journeyId / templeId / etc.
    itemTitle: { type: String, default: '' },
    itemLocation: { type: String, default: '' },
    seats: { type: Number, default: 1 },
    travelDate: { type: String, default: '' },
    travelMode: { type: String, default: 'bus' },
    totalPrice: { type: Number, default: 0 },
    status: { type: String, default: 'Confirmed' }, // Confirmed | Cancelled
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
