import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAdminAuth } from '../../context/AdminAuthContext';
import CustomButton from '../../components/CustomButton';
import { API_BASE } from '../../utils/api';
import logo from '../../assets/logo.jpg';

export default function Login() {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const { loginAdmin } = useAdminAuth();

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE}/api/auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Invalid email or password.');
        return;
      }

      /*
       * ONE LOGIN SYSTEM
       *
       * Backend decides whether this account is:
       *   user  -> normal JournyMate site
       *   admin -> admin dashboard
       */

      if (data.user?.role === 'admin') {
        loginAdmin(
          data.user,
          data.adminKey,
          data.token
        );

        navigate('/admin');
        return;
      }

      // Normal user
      login(data.user);

      navigate('/my-bookings');

    } catch (error) {
      console.error('Login error:', error);

      setError(
        'Could not reach the server. Is the backend running?'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
  <div className="auth-card">
      <div className="card p-4">

        <div className="text-center mb-3">

          <img
            src={logo}
            alt="JournyMate"
            className="auth-logo"
          />

          <h3 className="fw-bold mb-1">
            Welcome Back
          </h3>

        </div>

        <p className="text-muted small text-center mb-3">
          Sign in to continue your JournyMate journey.
        </p>

        {error && (
          <div className="alert alert-danger py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="mb-3">

            <label className="form-label">
              Email
            </label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              required
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />

          </div>

          <div className="mb-3">

            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter your password"
              required
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
            />

          </div>

          <CustomButton
            label={loading ? 'Logging in...' : 'Login'}
            variant="gold"
            type="submit"
            disabled={loading}
          />

        </form>

        <p className="text-center small text-muted mt-3 mb-0">
          No account?{' '}
          <Link
            to="/register"
            style={{ color: 'var(--color-teal)' }}
          >
            Register here
          </Link>
        </p>

      </div>
    </div>
      </div>

  );
}
