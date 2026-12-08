import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.jpg';

const userLinks = [
  { to: '/', label: 'Home', icon: '⌂', end: true },
  { to: '/journeys', label: 'Journeys', icon: '🧳' },
  { to: '/wishlist', label: 'Wishlist', icon: '♥' },
  { to: '/my-bookings', label: 'My Bookings', icon: '▣' },
  { to: '/temples', label: 'Temples', icon: '🛕' },
  { to: '/destinations', label: 'Destinations', icon: '🗺️' },
  { to: '/gallery', label: 'Gallery', icon: '▧' },
  { to: '/about', label: 'About', icon: 'ⓘ' },
];

const adminLinks = [
  { to: '/admin', label: 'Dashboard', icon: '▦', end: true },
  { to: '/admin/manage', label: 'Manage Journeys', icon: '🧳' },
  { to: '/admin/bookings', label: 'All Bookings', icon: '▣' },
];

export default function Navigation() {
  const { isAdmin, admin, logoutAdmin } = useAdminAuth();
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // No sidebar on authentication pages
  const isAuthPage = [
    '/login',
    '/register',
    '/admin-login',
  ].includes(location.pathname);

  if (isAuthPage) return null;

  const links = isAdmin ? adminLinks : userLinks;

  return (
    <aside className="app-sidebar">

      {/* Logo */}
      <div className="sidebar-header">
        <NavLink
          to={isAdmin ? '/admin' : '/'}
          className="brand-link"
        >
          <img
            src={logo}
            alt="JournyMate"
            className="sidebar-logo"
          />

          {isAdmin && (
            <span className="sidebar-admin-badge">
              ADMIN
            </span>
          )}
        </NavLink>
      </div>

      {/* Navigation */}
      <nav
        className="sidebar-nav"
        aria-label={isAdmin ? 'Admin navigation' : 'User navigation'}
      >
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <span
              className="sidebar-icon"
              aria-hidden="true"
            >
              {link.icon}
            </span>

            <span className="sidebar-link-text">
              {link.label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">

        {isAdmin ? (
          <>
            <div className="sidebar-user-name">
              🛡️ {admin?.name || 'Admin'}
            </div>

            <button
              type="button"
              className="sidebar-logout"
              onClick={() => {
                logoutAdmin();
                navigate('/login');
              }}
            >
              Logout
            </button>
          </>
        ) : isLoggedIn ? (
          <>
            <div className="sidebar-user-name">
              👤 {user?.name?.split(' ')[0] || 'Traveler'}
            </div>

            <button
              type="button"
              className="sidebar-logout"
              onClick={() => {
                logout();
                navigate('/');
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <button
            type="button"
            className="sidebar-login"
            onClick={() => navigate('/login')}
          >
            Login
          </button>
        )}

      </div>
    </aside>
  );
}