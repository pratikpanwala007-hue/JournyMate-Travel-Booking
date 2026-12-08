const bcrypt = require('bcryptjs');
const store = require('../data/users');
const { getIsConnected } = require('../config/db');
const User = require('../models/User');
const { ADMIN_KEY } = require('../middleware/adminAuth');

/**
 * PUBLIC REGISTRATION — always creates a normal user (role = 'user').
 * This function is for creating normal user accounts only.
 * Any "role", "isAdmin", "admin" field sent by the client is intentionally ignored
 * so that no one can register as administrator.
 */
exports.register = async (req, res) => {
  // Destructure only the fields we allow. role is deliberately NOT taken from body.
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'name, email and password are required' });
  }
  if (password.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
  }

  try {
    if (getIsConnected()) {
      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing) {
        return res.status(409).json({ success: false, message: 'An account with that email already exists' });
      }
      const hashed = await bcrypt.hash(password, 10);
      // Force role = 'user' — backend decides, client cannot escalate
      const user = await User.create({
        name,
        email: email.toLowerCase(),
        password: hashed,
        role: 'user',
      });
      const safeUser = { id: user._id, name: user.name, email: user.email, role: user.role };
      return res.status(201).json({ success: true, message: 'Account created!', user: safeUser });
    }

    // In-memory fallback
    if (store.findByEmail(email)) {
      return res.status(409).json({ success: false, message: 'An account with that email already exists' });
    }
    // store.addUser also forces role = 'user'
    const user = store.addUser({ name, email, password });
    const { password: _pw, ...safeUser } = user;
    res.status(201).json({ success: true, message: 'Account created!', user: safeUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Registration failed' });
  }
};

/**
 * UNIFIED LOGIN.
 *
 * Everyone uses the same Login page and /api/auth/login endpoint.
 * 1. Verify email + password.
 * 2. If the credentials belong to one of the three authorized admins,
 *    return an admin session/key so the frontend goes to /admin.
 * 3. Otherwise return a normal user session so the frontend goes to
 *    /my-bookings.
 *
 * Registration can never create an admin account. Admin status is decided
 * only on the server from role + the fixed authorized-admin email list.
 */
exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'email and password are required' });
  }

  try {
    let user = null;

    if (getIsConnected()) {
      user = await User.findOne({ email: email.toLowerCase() });
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
    } else {
      user = store.findByEmail(email);
      if (!user || !store.verifyPassword(password, user.password)) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
    }

    const isAuthorizedAdmin =
      user.role === 'admin' && store.isAuthorizedAdmin(user.email);

    const safeUser = {
      id: user._id || user.id,
      name: user.name,
      email: user.email,
      role: isAuthorizedAdmin ? 'admin' : 'user',
    };

    const token = Buffer.from(
      `${safeUser.id}:${safeUser.email}:${Date.now()}:${safeUser.role}`
    ).toString('base64');

    if (isAuthorizedAdmin) {
      return res.json({
        success: true,
        message: `Welcome, ${user.name}!`,
        user: safeUser,
        adminKey: ADMIN_KEY,
        token,
      });
    }

    return res.json({
      success: true,
      message: 'Login successful',
      user: safeUser,
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Login failed' });
  }
};
