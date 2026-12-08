import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';

/**
 * Route guard for every admin-only page.
 * This component is for protecting /admin, /admin/manage, /admin/bookings, etc.
 *
 * If the visitor is not an authenticated authorized admin:
 *   → redirect to /admin-login
 *
 * Frontend protection only improves UX. Real security is enforced by
 * the backend requireAdmin middleware on every admin API.
 */
export default function RequireAdmin({ children }) {
  const { isAdmin } = useAdminAuth();
  if (!isAdmin) {
    return <Navigate to="/admin-login" replace />;
  }
  return children;
}
