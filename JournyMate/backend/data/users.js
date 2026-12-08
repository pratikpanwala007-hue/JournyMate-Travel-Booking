const bcrypt = require('bcryptjs');

// Seed password hash for demo@journymate.com / demo1234
const DEMO_HASH = bcrypt.hashSync('demo1234', 10);
// Shared admin password for the three authorized admins (student demo)
const ADMIN_HASH = bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10);

/**
 * In-memory user store (fallback when MongoDB is unavailable).
 * Only these three accounts are authorized administrators:
 *   - Pratik  (pratik@journymate.com)
 *   - Tirth   (tirth@journymate.com)
 *   - Vivak   (vivak@journymate.com)
 * All other accounts are normal users (role = 'user').
 */
let users = [
  {
    id: 1,
    name: 'Demo Traveller',
    email: 'demo@journymate.com',
    password: DEMO_HASH,
    role: 'user',
  },
  // Authorized administrators — role is forced to 'admin' and never granted via registration
  {
    id: 2,
    name: 'Pratik',
    email: 'pratik@journymate.com',
    password: ADMIN_HASH,
    role: 'admin',
  },
  {
    id: 3,
    name: 'Tirth',
    email: 'tirth@journymate.com',
    password: ADMIN_HASH,
    role: 'admin',
  },
  {
    id: 4,
    name: 'Vivak',
    email: 'vivak@journymate.com',
    password: ADMIN_HASH,
    role: 'admin',
  },
];

// Hardcoded list used by admin login to double-check authorization
const AUTHORIZED_ADMIN_EMAILS = [
  'pratik@journymate.com',
  'tirth@journymate.com',
  'vivak@journymate.com',
];

module.exports = {
  getUsers: () => users,
  findByEmail: (email) =>
    users.find((u) => u.email.toLowerCase() === String(email).toLowerCase()),
  /**
   * Creates a NEW user. Always forces role = 'user'.
   * Ignores any role/admin flag sent by the client (prevents privilege escalation).
   */
  addUser: (user) => {
    const hashed = bcrypt.hashSync(user.password, 10);
    const newUser = {
      id: Date.now(),
      name: user.name,
      email: String(user.email).toLowerCase(),
      password: hashed,
      role: 'user', // NEVER allow client to set admin
    };
    users.push(newUser);
    return newUser;
  },
  verifyPassword: (plain, hash) => bcrypt.compareSync(plain, hash),
  AUTHORIZED_ADMIN_EMAILS,
  isAuthorizedAdmin: (email) =>
    AUTHORIZED_ADMIN_EMAILS.includes(String(email).toLowerCase()),
};
