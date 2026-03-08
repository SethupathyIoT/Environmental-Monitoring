import React, { useState, useEffect } from 'react';
import { formatTimestamp } from '../utils/formatting';
import './StatusIndicator.css';

/**
 * StatusIndicator component displays device online/offline status
 * @param {boolean} isOnline - Whether the device is online
 * @param {number} lastUpdate - Unix timestamp of last update
 */
export function StatusIndicator({ isOnline, lastUpdate }) {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    if (!lastUpdate) return;

    const updateTimeAgo = () => {
      const now = Date.now();
      const diff = now - lastUpdate;
      const seconds = Math.floor(diff / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);

      if (seconds < 60) {
        setTimeAgo(`${seconds}s ago`);
      } else if (minutes < 60) {
        setTimeAgo(`${minutes}m ago`);
      } else {
        setTimeAgo(`${hours}h ago`);
      }
    };

    updateTimeAgo();
    const interval = setInterval(updateTimeAgo, 1000);

    return () => clearInterval(interval);
  }, [lastUpdate]);

  return (
    <div className="status-indicator">
      <div className="status-content">
        <div className={`status-dot ${isOnline ? 'online' : 'offline'}`}></div>
        <span className="status-text">
          {isOnline ? 'Device Online' : 'Device Offline'}
        </span>
        {!isOnline && timeAgo && (
          <span className="offline-time">({timeAgo})</span>
        )}
      </div>
      {lastUpdate && (
        <div className="last-update">
          Last update: {formatTimestamp(lastUpdate)}
        </div>
      )}
    </div>
  );
}
