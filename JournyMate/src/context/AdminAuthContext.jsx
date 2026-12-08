import React, { createContext, useContext, useState } from 'react';

const STORAGE_KEY = 'jm_admin_auth';
const AdminAuthContext = createContext(null);

/**
 * Reads previously stored admin session from localStorage.
 * This is only for restoring UI state after refresh.
 * Real authorization is always enforced by the backend.
 */
function readStoredAdmin() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Admin authentication context.
 * This provider is for tracking the currently logged-in authorized admin
 * (Pratik / Tirth / Vivak) and providing the adminKey used by protected APIs.
 *
 * NOTE: localStorage is NOT the source of truth for security.
 * The backend decides whether a request is allowed.
 */
export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(readStoredAdmin());

  /**
   * Called after a successful /api/admin/login response.
   * Stores the authorized admin user + adminKey so API helpers can attach the header.
   */
  const loginAdmin = (user, adminKey, token) => {
    const session = {
      name: user?.name || 'Admin',
      email: user?.email,
      role: user?.role || 'admin',
      adminKey: adminKey || '',
      token: token || null,
      loggedInAt: new Date().toISOString(),
    };
    // Keep user and admin sessions mutually exclusive.
    localStorage.removeItem('jm_user_auth');
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    setAdmin(session);
  };

  /**
   * Completely clears the admin session.
   * After logout, protected routes redirect back to /admin-login
   * and admin API calls fail because the key is gone.
   */
  const logoutAdmin = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        isAdmin: !!admin && admin.role === 'admin',
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
