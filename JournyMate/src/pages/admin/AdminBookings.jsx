import React, { useEffect, useState } from 'react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { API_BASE, adminHeaders } from '../../utils/api';

const MODE_ICONS = { flight: '✈️', train: '🚆', bus: '🚌', cab: '🚕' };

export default function AdminBookings() {
  const { admin } = useAdminAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadBookings = () => {
    setLoading(true);
    setError('');
    fetch(`${API_BASE}/api/admin/bookings`, { headers: adminHeaders(admin?.adminKey) })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setError(data.message || 'Failed to load bookings');
          setBookings([]);
          return;
        }
        setBookings((data.data || []).slice().reverse());
      })
      .catch(() => setError('Could not load bookings — is the backend running?'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadBookings();
  }, [admin?.adminKey]);

  const handleCancel = (id) => {
    fetch(`${API_BASE}/api/admin/bookings/${id}/cancel`, {
      method: 'PATCH',
      headers: adminHeaders(admin?.adminKey),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setError(data.message || 'Could not cancel that booking.');
          return;
        }
        loadBookings();
      })
      .catch(() => setError('Could not cancel that booking.'));
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2 className="fw-bold text-warning mb-0">All Bookings</h2>
          <p className="text-muted small mb-0">Logged in as {admin?.name || 'Admin'}</p>
        </div>
        <span className="badge admin-badge px-3 py-2">{bookings.length} total</span>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p className="text-muted">Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <p className="text-muted">No bookings yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle">
            <thead>
              <tr>
                <th>Traveller</th>
                <th>Contact</th>
                <th>Item</th>
                <th>Seats</th>
                <th>Mode</th>
                <th>Travel Date</th>
                <th>Total</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id || b._id}>
                  <td className="fw-semibold">{b.userName}</td>
                  <td className="small text-muted">
                    {b.email}
                    <br />
                    {b.phone}
                  </td>
                  <td>
                    {b.journeyTitle || b.itemTitle}
                    {b.bookingType && b.bookingType !== 'journey' && (
                      <span className="badge bg-secondary ms-1 small">{b.bookingType}</span>
                    )}
                  </td>
                  <td>{b.seats}</td>
                  <td>
                    {MODE_ICONS[b.travelMode] || '🚌'} {b.travelMode}
                  </td>
                  <td>{b.travelDate}</td>
                  <td className="fw-bold">${b.totalPrice}</td>
                  <td>
                    <span className={`badge ${b.status === 'Cancelled' ? 'bg-secondary' : 'bg-success'}`}>
                      {b.status || 'Confirmed'}
                    </span>
                  </td>
                  <td>
                    {b.status !== 'Cancelled' && (
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleCancel(b.id || b._id)}
                        title="Cancel this booking"
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
