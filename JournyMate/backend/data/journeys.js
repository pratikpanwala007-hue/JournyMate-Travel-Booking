let journeys = [
  {
    id: 1,
    title: 'Himalayan Escape',
    location: 'Kedarnath • Badrinath, Uttarakhand',
    price: 8999,
    category: 'Mountain & Temple',
    image: '/images/gellery/Kedarnath Temple.jpg',
  },
  {
    id: 2,
    title: 'Gujarat Heritage Trail',
    location: 'Somnath • Dwarka • Rann of Kutch, Gujarat',
    price: 7499,
    category: 'Heritage',
    image: '/images/destination/Rann of Kutch, Gujarat.jpg',
  },
  {
    id: 3,
    title: 'Rajasthan Royal Journey',
    location: 'Jaipur • Jodhpur • Udaipur, Rajasthan',
    price: 9999,
    category: 'Royal Heritage',
    image: '/images/destination/Rajasthan.jpg',
  },
  {
    id: 4,
    title: 'Goa Coastal Escape',
    location: 'North Goa • South Goa, Goa',
    price: 6999,
    category: 'Beach',
    image: '/images/destination/Goa.jpg',
  },
  {
    id: 5,
    title: 'Golden Triangle Journey',
    location: 'Delhi • Agra • Jaipur',
    price: 8999,
    category: 'Heritage',
    image: '/images/gellery/Golden Triangle Heritage.jpg',
  },
  {
    id: 6,
    title: 'Kerala Nature Escape',
    location: 'Munnar • Alleppey • Kochi, Kerala',
    price: 10999,
    category: 'Nature',
    image: '/images/gellery/Kerala Backwaters.jpg',
  },
];

let bookings = [];

module.exports = {
  getJourneys: () => journeys,

  getJourneyById: (id) =>
    journeys.find((j) => String(j.id) === String(id)),

  addJourney: (journey) => {
    const newJourney = {
      id: Date.now(),
      image: journey.image || '/images/gallery/Golden Triangle Heritage.jpg',
      ...journey,
    };

    journeys.push(newJourney);
    return newJourney;
  },

  deleteJourney: (id) => {
    const before = journeys.length;

    journeys = journeys.filter(
      (j) => String(j.id) !== String(id)
    );

    return journeys.length < before;
  },

  getBookings: () => bookings,

  addBooking: (booking) => {
    const newBooking = {
      id: Date.now(),
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
      ...booking,
    };

    bookings.push(newBooking);
    return newBooking;
  },

  cancelBooking: (id) => {
    const booking = bookings.find(
      (b) => String(b.id) === String(id)
    );

    if (!booking) return null;

    booking.status = 'Cancelled';
    return booking;
  },
};