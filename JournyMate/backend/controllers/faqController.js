const faqs = require('../data/faq');

exports.getFaqs = (req, res) => {
  res.json({ success: true, data: faqs });
};
