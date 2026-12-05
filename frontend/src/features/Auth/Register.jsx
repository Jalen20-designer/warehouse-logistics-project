import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdArrowBack, MdVisibility, MdVisibilityOff } from 'react-icons/md';
import logo from '../../assets/logo.png';
import { API_BASE_URL } from '../../services/api';

function validatePassword(password) {
  const errors = [];
  if (password.length < 8) errors.push('At least 8 characters');
  if (!/[A-Z]/.test(password)) errors.push('At least 1 uppercase letter');
  if (!/[0-9]/.test(password)) errors.push('At least 1 number');
  if (!/[^A-Za-z0-9]/.test(password)) errors.push('At least 1 symbol (@, #, !, etc.)');
  return errors;
}

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState([]);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setApiError('');

    const passwordErrors = validatePassword(form.password);
    if (passwordErrors.length > 0) {
      setErrors(passwordErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        setTimeout(() => navigate('/login'), 1500);
      } else {
        setApiError(data.message || 'Registration failed');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setApiError('Server connection failed. Check if the backend server is running.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <Link to="/" className="auth-back-link">
        <MdArrowBack size={16} /> Back
      </Link>

      <div className="auth-card">
        <div className="auth-brand">
          <img src={logo} alt="Warehouse LMS" className="auth-logo" />
          <h1 className="auth-title">Create manager account</h1>
          <p className="auth-subtitle">Get started with Warehouse LMS in seconds</p>
        </div>

        {apiError && <div className="auth-alert auth-alert-error">{apiError}</div>}

        {errors.length > 0 && (
          <div className="auth-alert auth-alert-error">
            <strong>Password requirements:</strong>
            <ul style={{ marginTop: 6, paddingLeft: 18 }}>
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {success && (
          <div className="auth-alert auth-alert-success">
            Account created! Redirecting to sign in...
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="auth-field">
            <label className="auth-label" htmlFor="reg-username">
              Username
            </label>
            <input
              id="reg-username"
              className="auth-input"
              type="text"
              placeholder="e.g. alex_manager"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
            />
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="reg-email">
              Email address
            </label>
            <input
              id="reg-email"
              className="auth-input"
              type="email"
              placeholder="manager@warehouse.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="reg-password">
              Password
            </label>
            <div className="auth-input-wrap">
              <input
                id="reg-password"
                className="auth-input auth-input-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="8+ chars, uppercase, number & symbol"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
              <button
                type="button"
                className="auth-eye-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <MdVisibilityOff size={18} /> : <MdVisibility size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="auth-btn-primary"
            disabled={submitting || success}
          >
            {submitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
