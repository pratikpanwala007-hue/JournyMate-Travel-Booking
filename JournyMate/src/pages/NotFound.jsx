import React from 'react';
import { Link } from 'react-router-dom';

// The page equivalent of getting lost without wifi. 🧭❌
export default function NotFound() {
  return (
    <div className="container text-center py-5">
      <h1 className="display-1 fw-bold text-warning">404</h1>
      <p className="lead text-muted">Looks like this destination isn't on the map.</p>
      <Link to="/" className="btn btn-gold mt-3">Take Me Home</Link>
    </div>
  );
}
