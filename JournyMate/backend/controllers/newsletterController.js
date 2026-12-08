const store = require('../data/newsletter');

exports.subscribe = (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'A valid email is required' });
  }

  const entry = store.subscribe(email);
  if (!entry) {
    return res.status(200).json({ success: true, message: "You're already subscribed!" });
  }
  res.status(201).json({ success: true, message: 'Subscribed! Watch your inbox for travel tips.' });
};
