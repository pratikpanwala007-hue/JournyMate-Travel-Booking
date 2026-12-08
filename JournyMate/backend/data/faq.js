const faq = [
  { id: 1, question: 'How do I book a journey?', answer: 'Go to Journeys, Temples, Destinations or Gallery, select an item, and click Book. Fill in your details and confirm.' },
  { id: 2, question: 'Can I cancel a booking?', answer: 'Yes. Open My Bookings (after login) and click Cancel on a confirmed booking. Admins can also cancel from the admin panel.' },
  { id: 3, question: 'What travel modes are available?', answer: 'Flight, Train, Bus, and Private Cab. Each mode may change the total price.' },
  { id: 4, question: 'Do I need an account to book?', answer: 'You can book without logging in, but registering lets you view and manage your bookings under My Bookings.' },
  { id: 5, question: 'How is my data stored?', answer: 'When MongoDB is connected, users and bookings are stored in the database. Otherwise the API uses in-memory storage for demos.' },

];

module.exports = faq;
