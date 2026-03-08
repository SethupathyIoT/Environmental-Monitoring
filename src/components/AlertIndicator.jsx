import React from 'react';
import './AlertIndicator.css';

/**
 * AlertIndicator component displays alerts when thresholds are exceeded
 * @param {Array} alerts - Array of alert objects with metric and value
 */
export function AlertIndicator({ alerts }) {
  if (!alerts || alerts.length === 0) {
    return null;
  }

  return (
    <div className="alert-container">
      {alerts.map((alert, index) => (
        <div key={index} className="alert-item">
          <span className="alert-icon">⚠️</span>
          <span className="alert-message">
            {alert.metric} level is high: {alert.value}
          </span>
        </div>
      ))}
    </div>
  );
}
