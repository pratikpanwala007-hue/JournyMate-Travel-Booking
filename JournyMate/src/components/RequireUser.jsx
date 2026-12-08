import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAdminAuth } from '../context/AdminAuthContext';

/**
 * Protects every normal-user page.
 *
 * - Not logged in -> /login
 * - Authorized admin -> /admin
 * - Normal logged-in user -> page
 */
export default function RequireUser({ children }) {
  const { isLoggedIn } = useAuth();
  const { isAdmin } = useAdminAuth();

  if (isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
