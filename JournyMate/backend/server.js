require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, getIsConnected, MONGO_URI } = require('./config/db');

const journeysRoutes = require('./routes/journeysRoutes');
const bookingsRoutes = require('./routes/bookingsRoutes');
const adminRoutes = require('./routes/adminRoutes');
const templesRoutes = require('./routes/templesRoutes');
const destinationsRoutes = require('./routes/destinationsRoutes');
const authRoutes = require('./routes/authRoutes');
const reviewsRoutes = require('./routes/reviewsRoutes');
const contactRoutes = require('./routes/contactRoutes');
const newsletterRoutes = require('./routes/newsletterRoutes');
const galleryRoutes = require('./routes/galleryRoutes');
const faqRoutes = require('./routes/faqRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'JournyMate API is running',
    mongo: getIsConnected() ? 'connected' : 'in-memory fallback',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/user/journeys', journeysRoutes);
app.use('/api/user/bookings', bookingsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/temples', templesRoutes);
app.use('/api/destinations', destinationsRoutes);
app.use('/api/reviews', reviewsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/faq', faqRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
    console.log(`Storage: ${getIsConnected() ? 'MongoDB' : 'In-memory (start MongoDB for persistence)'}`);
  });
}

start();
