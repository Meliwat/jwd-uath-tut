import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageLayout from './PageLayout';
import { getDecodedToken } from './utils';

const Dashboard = () => {
  const navigate = useNavigate();
  const decoded = getDecodedToken();
  const username = decoded?.username || 'friend';

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <PageLayout
      title={`Welcome, ${username}!`}
      subtitle="This private dashboard verifies that your JWT is valid and demonstrates how protected views work."
      actionSlot={
        <div style={{ display: 'flex', gap: 12 }}>
          <Link to="/profile" className="btn btn-primary">
            View profile
          </Link>
          <button type="button" onClick={handleLogout} className="btn btn-secondary">
            Sign out
          </button>
        </div>
      }
    >
      <div className="card-grid">
        <article className="stat-card">
          <p className="section-subtext">Authentication status</p>
          <p className="stat-value">Active</p>
          <p className="stat-label">JWT present in Authorization header</p>
        </article>

        <article className="stat-card">
          <p className="section-subtext">Session type</p>
          <p className="stat-value">Stateless</p>
          <p className="stat-label">No server memory required</p>
        </article>

        <article className="stat-card">
          <p className="section-subtext">Next step</p>
          <p className="stat-value">Profile</p>
          <p className="stat-label">Fetch user info via JWT</p>
        </article>
      </div>

      <section className="glass-card" style={{ marginTop: 24 }}>
        <h2 className="section-heading">Behind the scenes</h2>
        <p className="section-subtext">
          When you navigated here, the <code>PrivateRoute</code> component verified that a token exists. Protected API calls like
          the profile endpoint also validate the signature on the backend, guaranteeing that only authorized users get data.
        </p>
        <ul className="section-subtext">
          <li>The JWT lives in localStorage for simplicity (store in HTTP-only cookies in production).</li>
          <li>The Axios client automatically injects the Authorization header so you don&apos;t have to remember it.</li>
          <li>A logout simply removes the token and routes you back to the login page.</li>
        </ul>
      </section>
    </PageLayout>
  );
};

export default Dashboard;
