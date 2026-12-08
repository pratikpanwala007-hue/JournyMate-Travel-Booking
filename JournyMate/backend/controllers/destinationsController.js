const { mixedList, randomList } = require('../data/destinations');

exports.getAllDestinations = (req, res) => {
  const { type } = req.query;

  if (type === 'mixed') {
    return res.json({ success: true, data: mixedList });
  }
  if (type === 'random') {
    return res.json({ success: true, data: randomList });
  }

  res.json({ success: true, mixed: mixedList, random: randomList });
};
