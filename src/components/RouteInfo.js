// components/RouteInfo.js
import React from 'react';

const RouteInfo = () => {
  return (
    <div className="route-info">
      <div className="route-section">
        <div className="route-label">Departure</div>
        <div className="route-airport">BOM</div>
        <div className="route-date">28 Jan</div>
      </div>
      <div className="route-arrow">→</div>
      <div className="route-section">
        <div className="route-label">Destination</div>
        <div className="route-airport">GOI</div>
        <div className="route-date">28 Jan - 4 Feb</div>
      </div>
      <div className="route-arrow">←</div>
      <div className="route-section">
        <div className="route-label">Return</div>
        <div className="route-airport">GOI</div>
        <div className="route-date">4 Feb</div>
      </div>
    </div>
  );
};

export default RouteInfo;
