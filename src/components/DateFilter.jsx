import React from 'react';
import './DateFilter.css';

/**
 * DateFilter component for selecting date range
 * @param {string} selectedDate - Currently selected date (YYYY-MM-DD)
 * @param {Function} onDateChange - Callback when date changes
 * @param {Function} onShowAll - Callback to show all data
 */
export function DateFilter({ selectedDate, onDateChange, onShowAll }) {
  // Get date range for the last 7 days
  const getDateOptions = () => {
    const options = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const label = i === 0 ? 'Today' : i === 1 ? 'Yesterday' : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      options.push({ value: dateStr, label });
    }
    
    return options;
  };

  return (
    <div className="date-filter">
      <label className="date-filter-label">Filter by Date:</label>
      <div className="date-filter-controls">
        <button 
          className={`filter-btn ${!selectedDate ? 'active' : ''}`}
          onClick={onShowAll}
        >
          All Data
        </button>
        {getDateOptions().map(option => (
          <button
            key={option.value}
            className={`filter-btn ${selectedDate === option.value ? 'active' : ''}`}
            onClick={() => onDateChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
