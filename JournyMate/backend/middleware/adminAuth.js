const ADMIN_KEY = process.env.ADMIN_KEY || 'admin123';

/**
 * Admin API gate.
 * This function is for protecting every admin-only API endpoint.
 *
 * Expects header: x-admin-key: <key>
 * The key is only returned by a successful authorized admin login
 * (Pratik / Tirth / Vivak). A normal user who somehow obtains the
 * route cannot call these endpoints without the key.
 *
 * (Student-project level. Production would use signed JWT with role claims.)
 */
function requireAdmin(req, res, next) {
  const key = req.headers['x-admin-key'] || req.body?.adminKey || req.query?.adminKey;
  if (key !== ADMIN_KEY) {
    return res.status(403).json({ success: false, message: 'Admin access required' });
  }
  next();
}

module.exports = { requireAdmin, ADMIN_KEY };
