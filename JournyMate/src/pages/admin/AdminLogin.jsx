import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import CustomButton from '../../components/CustomButton';
import { API_BASE } from '../../utils/api';
import logo from '../../assets/logo.jpg';

/**
 * Optional dedicated Admin Login Page.
 * The main /login page now also accepts authorized admin credentials and
 * automatically sends them to /admin. This page remains available as a
 * direct admin entry point and uses the same server-side authorization.
 */
export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginAdmin } = useAdminAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    fetch(`${API_BASE}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          // Generic safe message from backend
          setError(data.message || 'Invalid credentials or unauthorized administrator.');
          return;
        }
        // Store admin session (includes adminKey for protected API calls)
        loginAdmin(data.user, data.adminKey, data.token);
        // Redirect straight to Admin Dashboard (do not send to normal homepage)
        navigate('/admin');
      })
      .catch(() => {
        setError('Could not reach the server. Is the backend running?');
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="container py-5" style={{ maxWidth: '440px' }}>
      <div className="card p-4 shadow-sm">
        <div className="text-center mb-3">
          <img src={logo} alt="JournyMate" className="auth-logo" />
          <span style={{ fontSize: '2rem' }}>🔐</span>
          <h3 className="fw-bold mt-2">Login</h3>
          <p className="text-muted small mb-0">
            Only authorized administrators may sign in.
          </p> 
        </div>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="e.g. abc@gmail.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
    <div style={{ display: 'flex', justifyContent: 'center' }}>
     <CustomButton
         label={loading ? 'Verifying...' : 'login'}
         variant="gold"
         type="submit"
         disabled={loading}
     />
    </div>
        </form>

        <p className="text-muted small text-center mt-3 mb-0">
        
        </p>
      </div>
    </div>
  );
}
