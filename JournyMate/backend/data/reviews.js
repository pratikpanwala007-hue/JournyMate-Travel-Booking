// In-memory reviews, keyed by journeyId.

let reviews = [
  // -------------------------
  // Himalayan Escape
  // -------------------------
  {
    id: 1,
    journeyId: 1,
    userName: 'Meera S.',
    rating: 5,
    comment:
      'Kedarnath and Badrinath were absolutely breathtaking. The mountain views and peaceful atmosphere made this an unforgettable journey.',
    createdAt: '2026-06-01T10:00:00.000Z',
  },
  {
    id: 2,
    journeyId: 1,
    userName: 'Rohan K.',
    rating: 4,
    comment:
      'Amazing Himalayan journey. The trek was tiring, but reaching Kedarnath made every step worth it.',
    createdAt: '2026-06-10T10:00:00.000Z',
  },

  // -------------------------
  // Gujarat Heritage Trail
  // -------------------------
  {
    id: 3,
    journeyId: 2,
    userName: 'Priya D.',
    rating: 5,
    comment:
      'A wonderful Gujarat experience. Somnath and Dwarka were beautiful, and the Rann of Kutch was the highlight of the trip.',
    createdAt: '2026-06-18T10:00:00.000Z',
  },
  {
    id: 4,
    journeyId: 2,
    userName: 'Amit P.',
    rating: 4,
    comment:
      'Great combination of temples, heritage and natural beauty. The Rann of Kutch was especially memorable.',
    createdAt: '2026-06-25T10:00:00.000Z',
  },

  // -------------------------
  // Rajasthan Royal Journey
  // -------------------------
  {
    id: 5,
    journeyId: 3,
    userName: 'Neha R.',
    rating: 5,
    comment:
      'Rajasthan felt like stepping into a royal history book. Jaipur, Jodhpur and Udaipur were all amazing.',
    createdAt: '2026-06-28T10:00:00.000Z',
  },
  {
    id: 6,
    journeyId: 3,
    userName: 'Karan M.',
    rating: 5,
    comment:
      'Beautiful forts, palaces and incredible architecture. Udaipur was my favourite stop on the journey.',
    createdAt: '2026-07-03T10:00:00.000Z',
  },

  // -------------------------
  // Goa Coastal Escape
  // -------------------------
  {
    id: 7,
    journeyId: 4,
    userName: 'Rahul S.',
    rating: 5,
    comment:
      'Perfect Goa getaway. The beaches, sunsets and relaxed atmosphere made this trip really enjoyable.',
    createdAt: '2026-07-05T10:00:00.000Z',
  },
  {
    id: 8,
    journeyId: 4,
    userName: 'Anjali P.',
    rating: 4,
    comment:
      'Loved exploring both North and South Goa. A great trip for anyone looking for beaches and relaxation.',
    createdAt: '2026-07-09T10:00:00.000Z',
  },

  // -------------------------
  // Golden Triangle Journey
  // -------------------------
  {
    id: 9,
    journeyId: 5,
    userName: 'Arjun T.',
    rating: 5,
    comment:
      'The Golden Triangle was an incredible heritage experience. The Taj Mahal and Jaipur were unforgettable.',
    createdAt: '2026-07-12T10:00:00.000Z',
  },
  {
    id: 10,
    journeyId: 5,
    userName: 'Pooja K.',
    rating: 5,
    comment:
      'Delhi, Agra and Jaipur each had something special. A perfect journey for history and architecture lovers.',
    createdAt: '2026-07-16T10:00:00.000Z',
  },

  // -------------------------
  // Kerala Nature Escape
  // -------------------------
  {
    id: 11,
    journeyId: 6,
    userName: 'Vivek N.',
    rating: 5,
    comment:
      'Kerala was incredibly peaceful. The Munnar hills and Alleppey backwaters were the highlights for me.',
    createdAt: '2026-07-20T10:00:00.000Z',
  },
  {
    id: 12,
    journeyId: 6,
    userName: 'Sneha R.',
    rating: 4,
    comment:
      'Beautiful nature, relaxing backwaters and a great experience in Kochi. Would definitely visit Kerala again.',
    createdAt: '2026-07-24T10:00:00.000Z',
  },
];

module.exports = {
  // Get reviews for one journey
  getReviewsByJourney: (journeyId) =>
    reviews.filter(
      (r) => String(r.journeyId) === String(journeyId)
    ),

  // Get every review
  getAllReviews: () => reviews,

  // Add a new review
  addReview: (review) => {
    const newReview = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      ...review,
    };

    reviews.push(newReview);
    return newReview;
  },
};