import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/programs', label: 'Our Work' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            <div className="nav-logo-icon">🕉️</div>
            <div className="nav-logo-text">
              <span className="nav-logo-title">Mangalmurti Aarogya Va</span>
              <span className="nav-logo-sub">Bahuuddeshiya Seva Samiti</span>
            </div>
          </Link>
          <div className="nav-links">
            {links.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`nav-link${location.pathname === l.to ? ' active' : ''}`}
              >
                {l.label}
              </Link>
            ))}
            <button className="nav-donate-btn" onClick={() => navigate('/donate')}>
              ❤️ Donate Now
            </button>
          </div>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {links.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={`nav-link${location.pathname === l.to ? ' active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </Link>
        ))}
        <button
          className="nav-donate-btn"
          style={{ marginTop: 12 }}
          onClick={() => { navigate('/donate'); setMenuOpen(false); }}
        >
          ❤️ Donate Now
        </button>
      </div>
    </>
  );
};

export default Navbar;
