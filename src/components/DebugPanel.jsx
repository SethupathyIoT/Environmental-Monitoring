import React, { useState, useEffect } from 'react';

export function DebugPanel({ currentData, isOnline }) {
  const [now, setNow] = useState(Date.now());
  
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);
  
  if (!currentData) return null;
  
  const age = now - currentData.timestamp;
  const ageSeconds = Math.floor(age / 1000);
  
  // Format time consistently
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };
  
  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      background: 'rgba(0,0,0,0.9)',
      color: '#0f0',
      padding: '15px',
      borderRadius: '8px',
      fontFamily: 'monospace',
      fontSize: '12px',
      zIndex: 9999,
      maxWidth: '400px'
    }}>
      <div style={{ marginBottom: '10px', fontWeight: 'bold', color: '#fff' }}>
        🔍 DEBUG INFO
      </div>
      <div>Status: <span style={{ color: isOnline ? '#0f0' : '#f00' }}>
        {isOnline ? 'ONLINE' : 'OFFLINE'}
      </span></div>
      <div style={{ marginTop: '8px', color: '#fff' }}>⏰ TIME INFO:</div>
      <div>Browser Time: {formatTime(now)}</div>
      <div>Data Time: {formatTime(currentData.timestamp)}</div>
      <div>Age: {ageSeconds}s (threshold: 30s)</div>
      <div>Should be: {age < 30000 ? 'ONLINE' : 'OFFLINE'}</div>
      <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #333', color: '#fff' }}>
        📊 SENSOR DATA:
      </div>
      <div>Temp: {currentData.temp}°C</div>
      <div>Humidity: {currentData.humidity}%</div>
      <div>Gas: {currentData.gas}</div>
      <div>Sound: {currentData.sound} dB</div>
    </div>
  );
}
