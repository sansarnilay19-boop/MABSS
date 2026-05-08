import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer>
    <div className="container">
      <div className="footer-grid">
        <div>
          <div className="footer-om">🕉️</div>
          <p className="footer-brand-name" style={{ marginTop: 12 }}>
            Mangalmurti Aarogya Va Bahuuddeshiya Seva Samiti
          </p>
          <p className="footer-brand-sub">
            Serving the community with love, compassion, and commitment.
            Empowering children, enabling the disabled, and saving lives — one act at a time.
          </p>
          <p style={{ marginTop: 16, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
            Registered NGO | DARPAN ID: MH/2026/1053951
          </p>
        </div>

        <div>
          <p className="footer-col-title">Quick Links</p>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/programs">Our Work</Link></li>
            <li><Link to="/donate">Donate</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Contact</p>
          <ul className="footer-links">
            <li><a href="tel:+919372090556">📞 +91 93720 90556</a></li>
            <li><a href="mailto:mass.amravati@gmail.com">✉️ mass.amravati@gmail.com</a></li>
            <li><a href="#!">📍 Amravati, Maharashtra</a></li>
          </ul>
          <p className="footer-col-title" style={{ marginTop: 24 }}>Get Involved</p>
          <ul className="footer-links">
            <li><Link to="/blood-camp">Blood Donation Camp</Link></li>
            <li><Link to="/tricycle">Apply for Tricycle</Link></li>
            <li><Link to="/donate">Make a Donation</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Mangalmurti Aarogya Va Bahuuddeshiya Seva Samiti. All rights reserved.</p>
        <p>Made with ❤️ for the community</p>
      </div>
    </div>
  </footer>
);

export default Footer;
