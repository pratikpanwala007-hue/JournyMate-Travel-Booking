import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { API_BASE } from '../../utils/api';

const MODE_ICONS = { flight: '✈️', train: '🚆', bus: '🚌', cab: '🚕' };

export default function MyBookings() {
  const { user, logout } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    if (!user?.email) return;
    setLoading(true);
    fetch(`${API_BASE}/api/user/bookings/by-email/${encodeURIComponent(user.email)}`)
      .then((res) => res.json())
      .then((res) => setBookings(res.data || []))
      .catch(() => setError('Could not load bookings'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [user]);

  const handleCancel = (id) => {
    fetch(`${API_BASE}/api/user/bookings/${id}/cancel`, { method: 'PATCH' })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setError(data.message || 'Cancel failed');
          return;
        }
        load();
      })
      .catch(() => setError('Could not cancel booking'));
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h2 className="fw-bold text-warning mb-0">My Bookings</h2>
        <div className="d-flex align-items-center gap-3">
          <span className="text-muted small">Signed in as {user?.name}</span>
          <button className="btn btn-outline-danger btn-sm" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {error && <div className="alert alert-danger py-2">{error}</div>}

      {loading ? (
        <p className="text-muted">Loading your bookings...</p>
      ) : bookings.length === 0 ? (
        <p className="text-muted">
          No bookings found for {user?.email}. Book with the same email you registered with.
        </p>
      ) : (
        <div className="row g-3">
          {bookings.map((b) => (
            <div className="col-md-6" key={b.id || b._id}>
              <div className="card p-3">
                <div className="d-flex justify-content-between align-items-start">
                  <h5 className="fw-bold mb-1">{b.journeyTitle || b.itemTitle}</h5>
                  <span className={`badge ${b.status === 'Cancelled' ? 'bg-secondary' : 'bg-success'}`}>
                    {b.status || 'Confirmed'}
                  </span>
                </div>
                {b.bookingType && b.bookingType !== 'journey' && (
                  <span className="badge bg-info text-dark mb-1">{b.bookingType}</span>
                )}
                <p className="small text-muted mb-1">
                  {MODE_ICONS[b.travelMode] || '🚌'} {b.travelMode} • {b.seats} seat(s)
                </p>
                <p className="small text-muted mb-1">📅 {b.travelDate}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <p className="fw-bold text-warning mb-0">${b.totalPrice}</p>
                  {b.status !== 'Cancelled' && (
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleCancel(b.id || b._id)}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
