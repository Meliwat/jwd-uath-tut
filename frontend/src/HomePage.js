import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from './PageLayout';

const HomePage = () => {
  const token = localStorage.getItem('token');

  const heroCtas = (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {token ? (
        <>
          <Link to="/dashboard" className="btn btn-primary">
            Open Dashboard
          </Link>
          <Link to="/profile" className="btn btn-secondary">
            View Profile
          </Link>
        </>
      ) : (
        <>
          <Link to="/login" className="btn btn-primary">
            Start with Login
          </Link>
          <Link to="/register" className="btn btn-secondary">
            Create an Account
          </Link>
        </>
      )}
    </div>
  );

  return (
    <PageLayout
      title="Build trustworthy auth experiences with JWT"
      subtitle="A polished walkthrough that explains the moving pieces of stateless authentication and lets you experiment with them live."
      actionSlot={heroCtas}
    >
      <section className="info-grid" style={{ marginBottom: 28 }}>
        <div className="glass-card">
          <span className="pill">Sessions 101</span>
          <h2 className="section-heading">Stateful vs. Stateless</h2>
          <p className="section-subtext">
            Stateful sessions store identity on the server, while stateless JWT sessions embed verified claims directly in
            the token that travels with every request. Stateless flows scale easily and simplify infrastructure—exactly
            what modern APIs need.
          </p>
          <ul className="section-subtext">
            <li>Stateful: server memory + session IDs.</li>
            <li>Stateless: signed tokens + zero server memory.</li>
            <li>JWT: compact JSON payload, base64 encoded header + claims + signature.</li>
          </ul>
        </div>

        <div className="glass-card">
          <span className="pill">JWT Anatomy</span>
          <h2 className="section-heading">Three simple segments</h2>
          <p className="section-subtext">
            JWTs are URL-safe strings composed of a header, payload, and signature. Together they communicate the
            algorithm used, the claims being asserted, and prove integrity.
          </p>
          <ul className="section-subtext">
            <li>
              <strong>Header</strong> — algorithm + token type.
            </li>
            <li>
              <strong>Payload</strong> — claims such as user id, username, expiration.
            </li>
            <li>
              <strong>Signature</strong> — verification created using the server secret.
            </li>
          </ul>
        </div>
      </section>

      <section className="glass-card" style={{ marginBottom: 28 }}>
        <h2 className="section-heading">How authentication flows</h2>
        <p className="section-subtext">
          Follow the end-to-end journey and watch how the front end, API, and token interact.
        </p>
        <div className="card-grid">
          {[
            {
              title: '1 · Login',
              text:
                'Submit credentials. On success the API signs a JWT that contains the essentials (id, username, email).',
            },
            {
              title: '2 · Persist',
              text: 'The UI stores that token locally and forwards it inside the Authorization header on every request.',
            },
            {
              title: '3 · Verify',
              text: 'Protected routes decode + verify the signature before responding. Invalid tokens get rejected.',
            },
            {
              title: '4 · Explore',
              text: 'Jump into the Dashboard and Profile pages to see the difference between public and secured views.',
            },
          ].map((item) => (
            <article key={item.title} className="article-card">
              <h3>{item.title}</h3>
              <p className="section-subtext">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="glass-card">
        <h2 className="section-heading">Project overview</h2>
        <p className="section-subtext">
          This tutorial pairs a modern React experience with an Express/MySQL API. Use it to study stateless sessions or
          as a foundation for your own experimentation.
        </p>
        <div className="grid-two">
          <div>
            <h3>Public areas</h3>
            <ul className="section-subtext">
              <li>Home — context + learning resources.</li>
              <li>Register — create new users while seeing validation feedback.</li>
              <li>Login — capture a JWT and store it securely on the client.</li>
            </ul>
          </div>
          <div>
            <h3>Private areas</h3>
            <ul className="section-subtext">
              <li>Dashboard — high level view that proves auth gating works.</li>
              <li>Profile — pull user data from the API using your JWT token.</li>
            </ul>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default HomePage;
