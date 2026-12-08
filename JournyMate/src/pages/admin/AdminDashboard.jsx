import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { API_BASE, adminHeaders } from '../../utils/api';

export default function AdminDashboard() {
  const { admin, logoutAdmin } = useAdminAuth();
  const [stats, setStats] = useState({
    totalJourneys: 0,
    totalBookings: 0,
    totalCancelled: 0,
    totalRevenue: '$0',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/api/admin/stats`, { headers: adminHeaders(admin?.adminKey) })
      .then((res) => res.json())
      .then((data) => {
        if (data.success === false) {
          setError(data.message || 'Failed to load stats');
          return;
        }
        setStats(data);
      })
      .catch(() => setError('Could not reach the server'));
  }, [admin?.adminKey]);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2 className="fw-bold text-warning mb-0">Admin Dashboard</h2>
          <p className="text-muted small mb-0">Welcome back, {admin?.name || 'Admin'}</p>
        </div>
        <button className="btn btn-outline-danger btn-sm" onClick={() => { logoutAdmin(); window.location.href = "/admin-login"; }}>
          Logout
        </button>
      </div>

      {error && <div className="alert alert-warning py-2">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3">
          <div className="card p-3 h-100">
            <h6 className="text-muted small mb-1">Total Journeys</h6>
            <h3 className="fw-bold text-warning mb-0">{stats.totalJourneys}</h3>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card p-3 h-100">
            <h6 className="text-muted small mb-1">Confirmed Bookings</h6>
            <h3 className="fw-bold mb-0" style={{ color: 'var(--color-emerald)' }}>
              {stats.totalBookings}
            </h3>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card p-3 h-100">
            <h6 className="text-muted small mb-1">Cancelled</h6>
            <h3 className="fw-bold mb-0" style={{ color: 'var(--color-coral)' }}>
              {stats.totalCancelled ?? 0}
            </h3>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card p-3 h-100">
            <h6 className="text-muted small mb-1">Revenue</h6>
            <h3 className="fw-bold mb-0" style={{ color: 'var(--color-teal)' }}>
              {stats.totalRevenue}
            </h3>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <Link to="/admin/manage" className="card p-4 text-decoration-none h-100">
            <h5 className="fw-bold mb-1" style={{ color: 'var(--color-cloud)' }}>
              Manage Journeys
            </h5>
            <p className="text-muted small mb-0">Add or remove journey packages.</p>
          </Link>
        </div>
        <div className="col-md-6">
          <Link to="/admin/bookings" className="card p-4 text-decoration-none h-100">
            <h5 className="fw-bold mb-1" style={{ color: 'var(--color-cloud)' }}>
              View All Bookings
            </h5>
            <p className="text-muted small mb-0">See bookings and cancel if needed.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
