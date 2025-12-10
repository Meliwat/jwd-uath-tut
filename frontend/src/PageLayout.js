import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home', visibility: 'all' },
  { to: '/login', label: 'Login', visibility: 'guest' },
  { to: '/register', label: 'Register', visibility: 'guest' },
  { to: '/dashboard', label: 'Dashboard', visibility: 'auth' },
  { to: '/profile', label: 'Profile', visibility: 'auth' },
];

const PageLayout = ({ title, subtitle, actionSlot, children }) => {
  const location = useLocation();
  const isAuthenticated = Boolean(localStorage.getItem('token'));

  const visibleLinks = navLinks.filter((link) => {
    if (link.visibility === 'auth') {
      return isAuthenticated;
    }
    if (link.visibility === 'guest') {
      return !isAuthenticated;
    }
    return true;
  });

  return (
    <div className="page-shell">
      <div className="hero-card page-card page-hero">
        <span className="eyebrow">JWT Authentication Tutorial</span>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
        {actionSlot && <div style={{ marginTop: 24 }}>{actionSlot}</div>}
      </div>

      <nav className="nav-bar">
        {visibleLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="page-card">{children}</div>
    </div>
  );
};

export default PageLayout;
