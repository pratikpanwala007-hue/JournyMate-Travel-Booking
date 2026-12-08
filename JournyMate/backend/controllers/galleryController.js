const gallery = require('../data/gallery');

exports.getGallery = (req, res) => {
  const { category } = req.query;
  let result = gallery;
  if (category && category !== 'All') {
    result = gallery.filter((g) => g.category.toLowerCase() === category.toLowerCase());
  }
  res.json({ success: true, data: result });
};
