// components/SearchFilters.js
import React, { useState } from 'react';

const SearchFilters = () => {
  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    passengers: 2,
    hotelStar: '4',
    lunch: false,
    dinner: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="search-filters">
      <div className="filters-row">
        <div className="filter-group">
          <label>Destination City</label>
          <input 
            type="text" 
            placeholder="e.g. Goa, Maldives"
            className="filter-input"
            name="destination"
            value={formData.destination}
            onChange={handleInputChange}
          />
        </div>
        <div className="filter-group">
          <label>Trip Start Date</label>
          <input 
            type="date" 
            className="filter-input"
            name="startDate"
            value={formData.startDate}
            onChange={handleInputChange}
          />
        </div>
        <div className="filter-group">
          <label>Passengers</label>
          <select className="filter-input" name="passengers" value={formData.passengers} onChange={handleInputChange}>
            <option>1</option>
            <option>2</option>
            <option>3</option>
            <option>4</option>
            <option>5+</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Hotel Standard</label>
          <div className="star-selector">
            <label className={`star-option ${formData.hotelStar === '3' ? 'active' : ''}`}>
              <input type="radio" name="hotelStar" value="3" onChange={handleInputChange} />
              3★
            </label>
            <label className={`star-option ${formData.hotelStar === '4' ? 'active' : ''}`}>
              <input type="radio" name="hotelStar" value="4" onChange={handleInputChange} />
              4★
            </label>
            <label className={`star-option ${formData.hotelStar === '5' ? 'active' : ''}`}>
              <input type="radio" name="hotelStar" value="5" onChange={handleInputChange} />
              5★
            </label>
          </div>
        </div>
        <div className="filter-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              name="lunch"
              checked={formData.lunch}
              onChange={handleInputChange}
            />
            Lunch
          </label>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              name="dinner"
              checked={formData.dinner}
              onChange={handleInputChange}
            />
            Dinner
          </label>
        </div>
        <div className="filter-group">
          <button className="search-btn">Search Packages</button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;
