/**
 * MongoDB connection via Mongoose.
 * Connection string defaults to local MongoDB (works with MongoDB Compass).
 * Set MONGO_URI in .env to override (e.g. Atlas).
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/journymate';

let isConnected = false;

/**
 * Ensures the three authorized admin accounts exist in MongoDB.
 * This function is for safe seeding only — it never overwrites existing
 * passwords or destroys data. If an admin already exists it only
 * guarantees role = 'admin'.
 */
async function ensureAuthorizedAdmins() {
  try {
    const User = require('../models/User');
    const admins = [
      { name: 'Pratik', email: 'pratik@journymate.com' },
      { name: 'Tirth', email: 'tirth@journymate.com' },
      { name: 'Vivak', email: 'vivak@journymate.com' },
    ];
    const adminHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 10);

    for (const a of admins) {
      const existing = await User.findOne({ email: a.email });
      if (existing) {
        // Already present — make sure role is admin (do not touch password)
        if (existing.role !== 'admin') {
          existing.role = 'admin';
          await existing.save();
          console.log(`   Updated role=admin for existing user: ${a.email}`);
        }
      } else {
        await User.create({
          name: a.name,
          email: a.email,
          password: adminHash,
          role: 'admin',
        });
        console.log(`   Seeded authorized admin: ${a.name} <${a.email}>`);
      }
    }
  } catch (err) {
    console.warn('   Could not seed authorized admins:', err.message);
  }
}

async function connectDB() {
  if (isConnected) return true;
  try {
    await mongoose.connect(MONGO_URI);
    isConnected = true;
    console.log('✅ MongoDB connected:', MONGO_URI.replace(/\/\/.*@/, '//***@'));
    // Seed the three authorized admins after successful connection
    await ensureAuthorizedAdmins();
    return true;
  } catch (err) {
    console.warn('⚠️  MongoDB not available — falling back to in-memory storage.');
    console.warn('   Start MongoDB locally or set MONGO_URI. Error:', err.message);
    isConnected = false;
    return false;
  }
}

function getIsConnected() {
  return isConnected && mongoose.connection.readyState === 1;
}

module.exports = { connectDB, getIsConnected, MONGO_URI };
