import React, { useEffect, useState } from 'react';
import CustomButton from '../../components/CustomButton';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { API_BASE, adminHeaders } from '../../utils/api';

export default function ManageJourneys() {
  const { admin } = useAdminAuth();
  const [journey, setJourney] = useState({ title: '', location: '', price: '' });
  const [journeys, setJourneys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  const loadJourneys = () => {
    setLoading(true);
    fetch(`${API_BASE}/api/user/journeys`)
      .then((res) => res.json())
      .then((res) => setJourneys(res.data || []))
      .catch(() => setJourneys([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadJourneys();
  }, []);

  const handleAdd = (e) => {
    e.preventDefault();
    fetch(`${API_BASE}/api/admin/journeys`, {
      method: 'POST',
      headers: adminHeaders(admin?.adminKey),
      body: JSON.stringify(journey),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setMessage({ type: 'danger', text: data.message || 'Failed to add journey' });
          return;
        }
        setMessage({ type: 'success', text: 'New journey created!' });
        setJourney({ title: '', location: '', price: '' });
        loadJourneys();
      })
      .catch(() => setMessage({ type: 'danger', text: 'Could not reach the server.' }));
  };

  const handleDelete = (id) => {
    fetch(`${API_BASE}/api/admin/journeys/${id}`, {
      method: 'DELETE',
      headers: adminHeaders(admin?.adminKey),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setMessage({ type: 'danger', text: data.message || 'Delete failed' });
          return;
        }
        setMessage({ type: 'success', text: 'Journey deleted.' });
        loadJourneys();
      })
      .catch(() => setMessage({ type: 'danger', text: 'Could not reach the server.' }));
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4 text-warning">Manage Journeys</h2>

      {message && (
        <div className={`alert alert-${message.type}`} role="alert">
          {message.text}
        </div>
      )}

      <div className="row g-4">
        <div className="col-md-5">
          <form onSubmit={handleAdd} className="card p-4 shadow-sm">
            <div className="mb-3">
              <label className="form-label">Journey Title</label>
              <input
                className="form-control"
                required
                value={journey.title}
                onChange={(e) => setJourney({ ...journey, title: e.target.value })}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Location</label>
              <input
                className="form-control"
                required
                value={journey.location}
                onChange={(e) => setJourney({ ...journey, location: e.target.value })}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Price (₹)</label>
              <input
                type="number"
                className="form-control"
                required
                min="1"
                value={journey.price}
                onChange={(e) => setJourney({ ...journey, price: e.target.value })}
              />
            </div>
            <CustomButton label="Add Journey" variant="gold" type="submit" />
          </form>
        </div>

        <div className="col-md-7">
          <h5 className="fw-bold mb-3">Existing Journeys</h5>
          {loading ? (
            <p className="text-muted">Loading...</p>
          ) : journeys.length === 0 ? (
            <p className="text-muted">No journeys yet.</p>
          ) : (
            <ul className="list-group">
              {journeys.map((j) => (
                <li
                  key={j.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <strong>{j.title}</strong>
                    <div className="text-muted small">
                      {j.location} — ₹{Number(j.price).toLocaleString('en-IN')}
                    </div>
                  </div>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(j.id)}>
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
