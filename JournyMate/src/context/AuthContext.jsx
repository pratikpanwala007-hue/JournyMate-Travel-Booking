import React, { createContext, useContext, useState } from 'react';

// Regular user session — used for normal user pages and "My Bookings".
// Authorized admin sessions are stored separately in AdminAuthContext.
const STORAGE_KEY = 'jm_user_auth';

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Normal user authentication context.
 * The unified login page calls this only after the backend has identified
 * the account as a normal user. Admin sessions use AdminAuthContext.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser());

  const login = (userData) => {
    // Always treat as normal user session; ignore any client-side role claims
    const safe = {
      id: userData.id,
      name: userData.name,
      email: userData.email,
      role: 'user', // force user role in the UI session
    };
    // A user session and an admin session must never stay active together.
    localStorage.removeItem('jm_admin_auth');
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
    setUser(safe);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
