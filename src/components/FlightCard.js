// components/FlightCard.js
import React from 'react';

const FlightCard = ({ airline, logo, flightNumber, departure, arrival, duration, fare, baggage, rules, selected }) => {
  return (
    <div className={`flight-card ${selected ? 'selected' : ''}`}>
      <div className="flight-header">
        <div className="airline-info">
          <span className="airline-logo">{logo}</span>
          <div>
            <div className="airline-name">{airline}</div>
            <div className="flight-number">{flightNumber}</div>
          </div>
        </div>
        {selected && <div className="selected-badge">SELECTED</div>}
      </div>
      <div className="flight-timing">
        <div className="timing-item">
          <div className="time">{departure.split(' ')[0]}</div>
          <div className="airport">{departure.split(' ')[1]}</div>
        </div>
        <div className="flight-path">
          <div className="path-line"></div>
          <div className="duration">{duration}</div>
        </div>
        <div className="timing-item">
          <div className="time">{arrival.split(' ')[0]}</div>
          <div className="airport">{arrival.split(' ')[1]}</div>
        </div>
      </div>
      <div className="flight-footer">
        <div className="fare">{fare}</div>
        <div className="flight-details">
          <span className="detail">{baggage} Baggage</span>
          <span className="detail rules">{rules}</span>
        </div>
      </div>
    </div>
  );
};

export default FlightCard;
