const store = require('../data/journeys');

exports.getAllJourneys = (req, res) => {
  // TODO(nobody, ever): add pagination. It's a 6-item array. It'll be fine.
  res.json({ success: true, data: store.getJourneys() });
};

exports.getJourneyById = (req, res) => {
  const journey = store.getJourneyById(req.params.id);
  if (!journey) {
    return res.status(404).json({ success: false, message: 'Journey not found' });
  }
  res.json({ success: true, data: journey });
};
