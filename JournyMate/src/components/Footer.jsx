import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import { API_BASE } from '../utils/api';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const location = useLocation();

  // Don't show footer on authentication pages
  const isAuthPage = ['/login', '/register',].includes(
    location.pathname
  );

  if (isAuthPage) {
    return null;
  }

  const handleSubscribe = (e) => {
    e.preventDefault();

    fetch(`${API_BASE}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    })
      .then((res) => res.json())
      .then((data) => setMsg(data.message))
      .catch(() => setMsg('Could not subscribe right now.'))
      .finally(() => setEmail(''));
  };

  return (
    <footer className="jm-footer">
      <div className="container">

        <div className="row g-3">

          {/* Brand */}
          <div className="col-md-3">
            <div className="d-flex align-items-center gap-2 mb-2">
              <img
                src={logo}
                alt="JournyMate logo"
                className="footer-logo"
              />

              <span className="footer-brand">
                JournyMate
              </span>
            </div>

            <p className="footer-description">
              Travel Smarter. Explore More.
            </p>
          </div>

          {/* Explore */}
          <div className="col-md-3">
            <h6 className="footer-title">
              Explore
            </h6>

            <ul className="list-unstyled footer-links">
              <li>
                <Link to="/journeys">Journeys</Link>
              </li>

              <li>
                <Link to="/temples">Temples</Link>
              </li>

              <li>
                <Link to="/destinations">Destinations</Link>
              </li>

              <li>
                <Link to="/gallery">Gallery</Link>
              </li>
            </ul>
          </div>

          {/* Project */}
          <div className="col-md-3">
            <h6 className="footer-title">
              Project
            </h6>

            <ul className="list-unstyled footer-links">
              <li>
                <Link to="/faq">FAQ</Link>
              </li>

              <li>
                <Link to="/contact">Contact</Link>
              </li>

              <li>
                <Link to="/about">About</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-md-3">
            <h6 className="footer-title">
              Stay Updated
            </h6>

            <form
              onSubmit={handleSubscribe}
              className="footer-subscribe"
            >
              <input
                type="email"
                className="form-control form-control-sm"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <button
                className="btn btn-gold btn-sm"
                type="submit"
              >
                Join
              </button>
            </form>

            {msg && (
              <p className="footer-message">
                {msg}
              </p>
            )}
          </div>

        </div>

        <hr className="footer-divider" />

        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} JournyMate — Student Project
          (React + Express.js). Made with ☕ and mild panic before the deadline.
        </p>

      </div>
    </footer>
  );
}