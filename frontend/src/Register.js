import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageLayout from './PageLayout';
import api, { getErrorMessage } from './api';

const createTableSql = `CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`;

const Register = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const emailRegex = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/, []);

  const validate = () => {
    const errors = {};
    if (form.username.trim().length < 3) {
      errors.username = 'Pick a username with at least 3 characters.';
    }
    if (!emailRegex.test(form.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.password.length < 8) {
      errors.password = 'Passwords must be at least 8 characters.';
    }
    return errors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    try {
      setLoading(true);
      await api.post('/register', form);
      setStatus({ type: 'success', message: 'Account created successfully. Redirecting you to login…' });
      setTimeout(() => navigate('/login'), 900);
    } catch (error) {
      setStatus({
        type: 'error',
        message: getErrorMessage(error, 'Registration failed. Please check the details and try again.'),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(createTableSql);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus({
        type: 'error',
        message: 'Unable to copy SQL to clipboard. Copy it manually from the snippet below.',
      });
    }
  };

  return (
    <PageLayout
      title="Create your account"
      subtitle="Register a user so you can generate JWTs, explore the dashboard, and fetch profile information securely."
    >
      <div className="grid-two">
        <section className="form-card">
          <h2 className="section-heading">Tell us about you</h2>
          <p className="section-subtext">A few quick details and you&apos;re ready to go.</p>

          {status.message && <div className={`status-banner ${status.type}`}>{status.message}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="input-group">
              <label className="input-label" htmlFor="username">
                Username
              </label>
              <input
                id="username"
                className="input-control"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Full name or handle"
                autoComplete="username"
              />
              {fieldErrors.username && <span className="field-error">{fieldErrors.username}</span>}
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="input-control"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="name@example.com"
                autoComplete="email"
              />
              {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="input-control"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="At least 8 characters"
                autoComplete="new-password"
              />
              {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating account…' : 'Register'}
            </button>
          </form>
        </section>

        <section className="glass-card">
          <h2 className="section-heading">Database prerequisites</h2>
          <p className="section-subtext">
            Make sure your MySQL database is ready before submitting the form. The backend expects the table below to be available.
          </p>
          <ol className="section-subtext">
            <li>Start MySQL (via XAMPP, Docker, etc.).</li>
            <li>Create the database: <code>CREATE DATABASE jwt_auth_db;</code></li>
            <li>Run the table definition:</li>
          </ol>
          <div className="sql-block" id="sql-code">
            <button type="button" className="copy-btn" onClick={handleCopySql}>
              {copied ? 'Copied!' : 'Copy'}
            </button>
            <pre>{createTableSql}</pre>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default Register;
