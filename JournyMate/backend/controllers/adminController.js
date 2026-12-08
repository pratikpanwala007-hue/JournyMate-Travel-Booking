const store = require('../data/journeys');
const userStore = require('../data/users');
const { getIsConnected } = require('../config/db');
const Booking = require('../models/Booking');
const User = require('../models/User');
const { ADMIN_KEY } = require('../middleware/adminAuth');
const bcrypt = require('bcryptjs');

/**
 * GET /api/admin/stats
 * This function is for returning dashboard statistics to authorized admins only.
 * Protected by requireAdmin middleware (x-admin-key).
 */
exports.getStats = async (req, res) => {
  try {
    const journeys = store.getJourneys();
    let bookings = [];
    if (getIsConnected()) {
      bookings = await Booking.find().lean();
    } else {
      bookings = store.getBookings();
    }
    const confirmed = bookings.filter((b) => b.status !== 'Cancelled');
    const totalRevenue = confirmed.reduce((sum, b) => sum + (Number(b.totalPrice) || 0), 0);

    res.json({
      success: true,
      totalJourneys: journeys.length,
      totalBookings: confirmed.length,
      totalCancelled: bookings.length - confirmed.length,
      totalRevenue: `₹${totalRevenue.toLocaleString('en-IN')}`,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * POST /api/admin/journeys
 * This function is for adding a new journey package (admin only).
 */
exports.addJourney = (req, res) => {
  const { title, location, price, category } = req.body;
  if (!title || !location || price === undefined || price === null || price === '') {
    return res.status(400).json({ success: false, message: 'title, location and price are required' });
  }
  const newJourney = store.addJourney({
    title,
    location,
    price: Number(price),
    category: category || 'General',
  });
  res.status(201).json({ success: true, data: newJourney });
};

/**
 * DELETE /api/admin/journeys/:id
 * This function is for deleting a journey (admin only).
 */
exports.deleteJourney = (req, res) => {
  if (!req.params.id) {
    return res.status(400).json({ success: false, message: 'Journey id is required' });
  }
  const deleted = store.deleteJourney(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Journey not found' });
  }
  res.json({ success: true, message: 'Journey deleted' });
};

/**
 * POST /api/admin/login
 * ADMIN LOGIN FLOW (server-side authorization):
 *   1. Verify email + password credentials
 *   2. Verify the account is one of the three authorized administrators
 *      (Pratik, Tirth, Vivak) — checked by email + role
 *   3. Only then return success + adminKey for subsequent API calls
 *
 * A valid password of a normal user is NOT enough.
 * Client-supplied role/isAdmin flags are ignored.
 *
 * Error message is intentionally generic to avoid leaking whether
 * the email exists or is simply not an admin.
 */
exports.adminLogin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'email and password are required',
    });
  }

  try {
    let user = null;

    if (getIsConnected()) {
      user = await User.findOne({ email: String(email).toLowerCase() });
      if (!user || !(await bcrypt.compare(password, user.password))) {
        // Generic message — do not reveal "email exists but not admin"
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials or unauthorized administrator',
        });
      }
    } else {
      user = userStore.findByEmail(email);
      if (!user || !userStore.verifyPassword(password, user.password)) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials or unauthorized administrator',
        });
      }
    }

    // Server-side authorization: must be role=admin AND in the authorized list
    const isAuthorized =
      user.role === 'admin' &&
      userStore.isAuthorizedAdmin(user.email);

    if (!isAuthorized) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials or unauthorized administrator',
      });
    }

    // Success — only authorized admins reach here
    const safeUser = {
      id: user._id || user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    res.json({
      success: true,
      message: `Welcome, ${user.name}!`,
      user: safeUser,
      // Provide the existing x-admin-key so protected admin APIs continue to work
      adminKey: ADMIN_KEY,
      token: Buffer.from(`${safeUser.id}:${user.email}:${Date.now()}:admin`).toString('base64'),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Admin login failed' });
  }
};

/**
 * GET /api/admin/bookings
 * This function is for listing all bookings for the admin panel.
 */
exports.getAllBookingsAdmin = async (req, res) => {
  try {
    if (getIsConnected()) {
      const list = await Booking.find().sort({ createdAt: -1 }).lean();
      const data = list.map((b) => ({
        id: b._id,
        ...b,
        journeyId: b.itemId,
        journeyTitle: b.itemTitle,
      }));
      return res.json({ success: true, data });
    }
    res.json({ success: true, data: store.getBookings() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
