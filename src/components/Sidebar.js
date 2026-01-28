// components/Sidebar.js
import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <div className="logo">✈️ INDIA TRAVLS</div>
      </div>
      <nav className="sidebar-nav">
        <div className="nav-group">
          <div className="nav-item active">
            <span className="nav-icon">📊</span>
            Dashboard
          </div>
          <div className="nav-item">
            <span className="nav-icon">👥</span>
            Leads
          </div>
          <div className="nav-item">
            <span className="nav-icon">🗺️</span>
            Itineraries
          </div>
          <div className="nav-item">
            <span className="nav-icon">📈</span>
            Reports
          </div>
        </div>
        <div className="nav-group">
          <div className="nav-group-label">User Control</div>
          <div className="nav-item">
            <span className="nav-icon">👤</span>
            Users
          </div>
          <div className="nav-item">
            <span className="nav-icon">⚙️</span>
            Settings
          </div>
        </div>
        <div className="nav-group">
          <div className="nav-group-label">Participants</div>
          <div className="nav-item">
            <span className="nav-icon">👥</span>
            Agents
          </div>
        </div>
        <div className="nav-group">
          <div className="nav-group-label">Miscellaneous</div>
          <div className="nav-item">
            <span className="nav-icon">💰</span>
            Payments
          </div>
          <div className="nav-item">
            <span className="nav-icon">📞</span>
            Support
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
