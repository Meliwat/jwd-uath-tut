import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageLayout from './PageLayout';
import api, { getErrorMessage } from './api';
import { getDecodedToken } from './utils';

const Profile = () => {
  const navigate = useNavigate();
  const decoded = getDecodedToken();
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState({ loading: true, error: '' });

  const fetchProfile = async () => {
    try {
      setStatus({ loading: true, error: '' });
      const response = await api.get('/profile');
      setProfile(response.data);
      setStatus({ loading: false, error: '' });
    } catch (error) {
      setStatus({ loading: false, error: getErrorMessage(error, 'Unable to load your profile right now.') });
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const title = decoded?.username ? `Hi ${decoded.username}, here is your data` : 'Your profile';

  return (
    <PageLayout
      title={title}
      subtitle="This protected endpoint reads the user data that matches the ID embedded in your JWT."
      actionSlot={
        <button type="button" onClick={handleLogout} className="btn btn-secondary">
          Sign out
        </button>
      }
    >
      {status.error && (
        <div className="status-banner error" style={{ marginBottom: 20 }}>
          {status.error}
          <button type="button" className="btn btn-tertiary" style={{ marginLeft: 12 }} onClick={fetchProfile}>
            Try again
          </button>
        </div>
      )}

      {status.loading ? (
        <div className="status-banner info">Loading your profile…</div>
      ) : (
        profile && (
          <div className="profile-card">
            <div className="profile-row">
              <span className="profile-label">Username</span>
              <span className="profile-value">{profile.username}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Email</span>
              <span className="profile-value">{profile.email}</span>
            </div>
          </div>
        )
      )}

      <section className="glass-card" style={{ marginTop: 28 }}>
        <h2 className="section-heading">Why this page matters</h2>
        <p className="section-subtext">
          The backend checks for the Authorization header, validates the signature, and then looks up your full profile in
          MySQL. If the token is missing or tampered with, the route responds with a 401/403 and we display the message
          above.
        </p>
        <ul className="section-subtext">
          <li>Tokens expire after 3 hours—log in again when needed.</li>
          <li>Log out to purge the stored token and close your session.</li>
          <li>Use this pattern to protect any endpoint that returns private data.</li>
        </ul>
      </section>
    </PageLayout>
  );
};

export default Profile;
