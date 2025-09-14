import React from 'react';
import './Filter.css';

const Filter = ({ onFilterChange, activeFilters }) => {
  const handleTypeChange = (e) => {
    onFilterChange({ type: e.target.value });
  };

  const handleRatingChange = (e) => {
    onFilterChange({ highRating: e.target.checked });
  };

  return (
    <div className="filter-container">
      <div className="filter-group">
        <label htmlFor="dish-type" className="filter-label">Dish Type:</label>
        <select 
          id="dish-type" 
          className="filter-select"
          value={activeFilters.type}
          onChange={handleTypeChange}
        >
          <option value="all">All Types</option>
          <option value="Veg">Vegetarian</option>
          <option value="Non-Veg">Non-Vegetarian</option>
        </select>
      </div>
      
      <div className="filter-group">
        <label className="filter-checkbox-label">
          <input
            type="checkbox"
            className="filter-checkbox"
            checked={activeFilters.highRating}
            onChange={handleRatingChange}
          />
          <span className="checkmark"></span>
          <span className="filter-checkbox-text">4+ Rating Only</span>
        </label>
      </div>
    </div>
  );
};

export default Filter;
