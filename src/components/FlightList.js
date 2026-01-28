// components/FlightList.js
import React from 'react';
import FlightCard from './FlightCard';

const flightData = [
  {
    id: 1,
    airline: 'IndiGo',
    logo: '🛫',
    flightNumber: '6E-2153',
    departure: '07:30 BOM',
    arrival: '09:15 GOI',
    duration: '1h 45m',
    fare: '₹12,000',
    baggage: '15kg',
    rules: 'Non-refundable'
  },
  {
    id: 2,
    airline: 'Air India',
    logo: '✈️',
    flightNumber: 'AI-672',
    departure: '09:45 BOM',
    arrival: '11:30 GOI',
    duration: '1h 45m',
    fare: '₹14,500',
    baggage: '20kg',
    rules: 'Refundable'
  }
];

const returnFlights = [
  {
    id: 3,
    airline: 'IndiGo',
    logo: '🛫',
    flightNumber: '6E-2178',
    departure: '18:30 GOI',
    arrival: '20:15 BOM',
    duration: '1h 45m',
    fare: '₹12,000',
    baggage: '15kg',
    rules: 'Non-refundable'
  }
];

const FlightList = () => {
  return (
    <div className="flight-list">
      <div className="flight-columns">
        <div className="flight-column">
          <div className="column-header">Outbound Flights</div>
          {flightData.map(flight => (
            <FlightCard key={flight.id} {...flight} selected={flight.id === 1} />
          ))}
        </div>
        <div className="flight-column">
          <div className="column-header">Return Flights</div>
          {returnFlights.map(flight => (
            <FlightCard key={flight.id} {...flight} selected={flight.id === 3} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FlightList;
