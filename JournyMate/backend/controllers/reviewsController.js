const store = require('../data/reviews');

exports.getReviews = (req, res) => {
  const { journeyId } = req.query;
  if (journeyId) {
    return res.json({ success: true, data: store.getReviewsByJourney(journeyId) });
  }
  res.json({ success: true, data: store.getAllReviews() });
};

exports.addReview = (req, res) => {
  const { journeyId, userName, rating, comment } = req.body;

  if (!journeyId || !userName || !rating) {
    return res.status(400).json({ success: false, message: 'journeyId, userName and rating are required' });
  }
  if (rating < 1 || rating > 5) {
    return res.status(400).json({ success: false, message: 'rating must be between 1 and 5' });
  }

  const review = store.addReview({ journeyId, userName, rating: Number(rating), comment: comment || '' });
  res.status(201).json({ success: true, message: 'Review added', data: review });
};
