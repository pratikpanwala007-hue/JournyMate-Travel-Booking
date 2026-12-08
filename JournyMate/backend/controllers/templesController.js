const temples = require('../data/temples');

exports.getAllTemples = (req, res) => {
  const { search } = req.query;
  let result = temples;

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) => t.name.toLowerCase().includes(q) || t.location.toLowerCase().includes(q)
    );
  }

  res.json({ success: true, data: result });
};
