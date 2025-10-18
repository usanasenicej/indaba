import React from 'react';
import './Footer.css'; // ✅ CSS file
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { CalendarDays, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Top Section */}
        <div className="footer-top">
          <h2>Join Us at Mining Indaba 2026</h2>
          <p>
            Mining Indaba 2026 is where African and global mining leaders connect and shape the future.
            Exhibit, sponsor, or register your interest today—don’t miss out!
          </p>
          <div className="footer-buttons">
            <button className="button-dark-green">EXHIBIT OR SPONSOR</button>
            <button className="button-yellow">REGISTER INTEREST</button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          {/* Logo and Date/Venue */}
          <div>
            <img src="/images/indaba-logo.png" alt="Investing in African Mining Indaba" className="footer-logo" />
            <div className="footer-location">
              <CalendarDays size={18} />
              <span>9-12 February 2026</span>
            </div>
            <div className="footer-location">
              <MapPin size={18} />
              <span>CTICC, Cape Town</span>
            </div>
          </div>

          {/* Venue */}
          <div>
            <h4>VENUE</h4>
            <ul>
              <li>CTICC</li>
              <li>Cape Town</li>
              <li>South Africa</li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4>CONTACTS</h4>
            <p className="font-semibold">ENQUIRIES</p>
            <p>info@miningindaba.com</p>
            <p className="font-semibold" style={{ marginTop: '1rem' }}>HELPLINE</p>
            <p>+44 (0)20 3855 9557</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4>QUICK LINKS</h4>
            <ul>
              <li>About</li>
              <li>Plan your visit</li>
              <li>FAQs</li>
              <li>Exhibitor list</li>
              <li>Why attend</li>
            </ul>
          </div>
        </div>

        {/* Socials */}
        <div className="footer-socials">
          <p>FOLLOW US</p>
          <div className="footer-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaLinkedinIn />
            <FaXTwitter />
            <FaYoutube />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
