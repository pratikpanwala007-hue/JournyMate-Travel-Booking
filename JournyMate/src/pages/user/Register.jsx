import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import CustomButton from '../../components/CustomButton';
import { API_BASE } from '../../utils/api';
import logo from '../../assets/logo.jpg';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setError(data.message || 'Registration failed.');
          return;
        }
        login(data.user); // auto-login right after signup, nobody likes a second form
        navigate('/my-bookings');
      })
      .catch(() => setError('Could not reach the server. Is the backend running?'))
      .finally(() => setLoading(false));
  };

  return (
    <div className="container py-5" style={{ maxWidth: '420px' }}>
      <div className="card p-4">
        <div className="text-center mb-3">
          <img src={logo} alt="JournyMate" className="auth-logo" />
          <h3 className="fw-bold text-center mb-0">Create an Account</h3>
        </div>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <div className="form-text">At least 6 characters.</div>
          </div>
          <CustomButton label={loading ? 'Creating account...' : 'Register'} variant="gold" type="submit" disabled={loading} />
        </form>

        <p className="text-center small text-muted mt-3 mb-0">
          Already have an account? <Link to="/login" style={{ color: 'var(--color-teal)' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
