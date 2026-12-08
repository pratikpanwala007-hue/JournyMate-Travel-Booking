const store = require('../data/messages');

exports.sendMessage = (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'name, email and message are required' });
  }

  const saved = store.addMessage({ name, email, subject: subject || 'General enquiry', message });
  res.status(201).json({ success: true, message: 'Thanks! We received your message and will reply soon.', data: saved });
};

exports.getMessages = (req, res) => {
  res.json({ success: true, data: store.getMessages() });
};
