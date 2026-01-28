// components/HeaderTabs.js
import React from 'react';
import './HeaderTabs.css';

const HeaderTabs = () => {
  return (
    <div className="header-tabs">
      <div className="header-tab active">Holiday Packages</div>
      <div className="header-tab">Custom Itineraries</div>
      <div className="header-tab">Group Tours</div>
    </div>
  );
};

export default HeaderTabs;
