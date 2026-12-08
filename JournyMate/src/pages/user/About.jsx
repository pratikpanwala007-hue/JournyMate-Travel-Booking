import React from 'react';

export default function About() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">

        <div className="col-md-4 text-center">
          <img
            src="/logo.jpeg"
            alt="JournyMate logo"
            className="img-fluid rounded shadow-sm"
            style={{ maxWidth: '220px' }}
          />
        </div>

        <div className="col-md-8">
          <h2 className="fw-bold mb-3">
            About JournyMate
          </h2>

          <p className="text-muted">
            JournyMate is a student project built with
            a React + Vite frontend and an Express.js
            REST API backend. It helps travellers
            discover journeys, explore India's most
            iconic temples, browse curated destination
            lists, and book trips — all from one place.
          </p>

          <ul className="list-unstyled">
            <li className="mb-2">
              <strong>Frontend:</strong> React 19,
              React Router, Bootstrap 5
            </li>

            <li className="mb-2">
              <strong>Backend:</strong> Node.js,
              Express.js, REST API
            </li>

            <li className="mb-2">
              <strong>Database:</strong> MongoDB
            </li>

            <li className="mb-2">
              <strong>Features:</strong> Journeys,
              Wishlist, Temples, Destinations,
              Gallery, Booking, Admin Dashboard
            </li>
          </ul>

          <p className="fst-italic text-warning fw-semibold">
            Travel Smarter. Explore More.
          </p>
        </div>

      </div>
    </div>
  );
}