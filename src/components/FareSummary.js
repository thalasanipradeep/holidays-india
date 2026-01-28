// components/FareSummary.js
import React from 'react';

const FareSummary = () => {
  return (
    <div className="fare-summary">
      <div className="fare-header">
        <h3>Fare Summary (2 Adults)</h3>
        <div className="fare-total">₹48,000</div>
      </div>
      <div className="fare-breakdown">
        <div className="fare-row">
          <span>IndiGo 6E-2153 (BOM-GOI)</span>
          <span>₹12,000 x 2</span>
        </div>
        <div className="fare-row">
          <span>IndiGo 6E-2178 (GOI-BOM)</span>
          <span>₹12,000 x 2</span>
        </div>
        <div className="fare-row total">
          <span>Total Round Trip</span>
          <strong>₹48,000</strong>
        </div>
      </div>
    </div>
  );
};

export default FareSummary;
