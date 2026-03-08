import React from 'react';
import { formatDecimal, getColorForValue } from '../utils/formatting';
import './SensorCard.css';

/**
 * SensorCard component displays a single sensor metric
 * @param {string} title - Metric title (e.g., "Temperature")
 * @param {number} value - Current sensor value
 * @param {string} unit - Unit of measurement (e.g., "°C", "%")
 * @param {ReactNode} icon - Icon component
 * @param {Object} thresholds - Object with safe and warning thresholds
 * @param {boolean} formatValue - Whether to format value to 1 decimal place
 */
export const SensorCard = React.memo(({ title, value, unit, icon, thresholds, formatValue = false }) => {
  const colorStatus = getColorForValue(value, thresholds);
  const displayValue = formatValue ? formatDecimal(value) : value;
  
  return (
    <div className={`sensor-card status-${colorStatus}`}>
      <div className="sensor-header">
        <div className="sensor-icon">{icon}</div>
        <h3 className="sensor-title">{title}</h3>
      </div>
      <div className="sensor-value">
        {displayValue}
        <span className="sensor-unit">{unit}</span>
      </div>
    </div>
  );
});

SensorCard.displayName = 'SensorCard';
