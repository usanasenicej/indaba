import React from "react";
import './Header.css'; 
import logo from '../../assets/indaba-logo.png';
import { CalendarDays, MapPin } from "lucide-react";
import { FaHome, FaChevronLeft } from 'react-icons/fa';
const Header = () => {
  return (
    <div style={{ margin: 0, padding: 0 }}>
      <div className="header-banner">
        Driving sustainable investment in African Mining
      </div>
      <div className="header-container">
        <div className="header-logo-group">
          <img src={logo} alt="Investing in African Mining Indaba" className="header-logo" />
          <div className="header-info">
            <div className="header-info-item">
              <CalendarDays size={16} /> <span>9–12 February 2026</span>
            </div>
            <div className="header-info-item">
              <MapPin size={16} /> <span>CTICC, Cape Town</span>
            </div>
          </div>
        </div>

        <div className="header-buttons">
          <button className="button-green">EXHIBIT OR SPONSOR</button>
          <button className="button-yellow">REGISTER INTEREST</button>
        </div>
      </div>
      <div className="header-nav">
        <a href="#"><FaHome /> About</a>
        <a href="#">Attend</a>
        <a href="#">Exhibit or Sponsor</a>
        <div className="dropdown">
          <span className="cursor-pointer">2026 Theme & Advisory Board</span>
          <div className="dropdown-content">
            <div>Theme</div>
            <div className="has-sub">
              <div className="advisory-label">
                Advisory Board <FaChevronLeft />
              </div>
              <div className="sub-dropdown">
                <div>Executive & Leadership</div>
                <div>Strategic Advisors</div>
                <div>Influencers & Ambassadors</div>
              </div>
            </div>
          </div>
        </div>

        <a href="#">Content Hub</a>
      </div>
    </div>
  );
};

export default Header;
