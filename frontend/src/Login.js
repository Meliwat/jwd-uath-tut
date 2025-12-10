import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageLayout from './PageLayout';
import api, { getErrorMessage } from './api';

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const errors = {};
    if (!form.username.trim()) {
      errors.username = 'Please enter a username.';
    }
    if (form.password.length < 6) {
      errors.password = 'Your password should be at least 6 characters.';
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
      const response = await api.post('/login', form);
      localStorage.setItem('token', response.data.token);
      setStatus({ type: 'success', message: 'Login successful. Redirecting you now…' });
      setTimeout(() => navigate('/dashboard'), 600);
    } catch (error) {
      setStatus({ type: 'error', message: getErrorMessage(error, 'Login failed. Check your credentials and try again.') });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout
      title="Welcome back"
      subtitle="Access the secure dashboard with your credentials. Every request is protected with your personal JWT."
    >
      <div className="grid-two">
        <section className="form-card">
          <h2 className="section-heading">Log in to continue</h2>
          <p className="section-subtext">Use your registered credentials or create a new account if you are getting started.</p>

          {status.message && (
            <div className={`status-banner ${status.type}`}>{status.message}</div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="input-group">
              <label className="input-label" htmlFor="username">
                Username
              </label>
              <input
                id="username"
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                className="input-control"
                placeholder="yourname"
                autoComplete="username"
              />
              {fieldErrors.username && <span className="field-error">{fieldErrors.username}</span>}
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="input-control"
                placeholder="••••••••"
                autoComplete="current-password"
              />
              {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Validating…' : 'Sign in'}
            </button>
          </form>

          <p className="section-subtext" style={{ marginTop: 18 }}>
            New to the platform? <Link to="/register">Create an account</Link>
          </p>
        </section>

        <section className="glass-card">
          <h2 className="section-heading">What happens after login?</h2>
          <p className="section-subtext">
            We call the API, verify your credentials, and receive a signed JWT that we persist in localStorage. From this point on,
            each protected request automatically includes the token in the Authorization header.
          </p>
          <ul className="section-subtext">
            <li>Open DevTools → Application tab → Local Storage to inspect the saved token.</li>
            <li>Use tools like <a href="https://jwt.io/" target="_blank" rel="noreferrer">jwt.io</a> to decode the claims.</li>
            <li>Visit the Dashboard and Profile pages to see auth in action.</li>
          </ul>
        </section>
      </div>
    </PageLayout>
  );
};

export default Login;
