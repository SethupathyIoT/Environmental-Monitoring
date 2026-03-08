import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './ChartPanel.css';

/**
 * ChartPanel component displays historical sensor data as a line chart
 * @param {string} title - Chart title
 * @param {Array} data - Array of data points with timestamp and value
 * @param {string} dataKey - Key to extract value from data
 * @param {string} color - Line color
 * @param {string} unit - Y-axis unit label
 */
export const ChartPanel = React.memo(({ title, data, dataKey, color, unit }) => {
  // Format timestamp for display (using local timezone)
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <div className="chart-panel">
      <h3 className="chart-title">{title}</h3>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={formatTime}
              stroke="var(--text-secondary)"
              style={{ fontSize: '0.75rem' }}
            />
            <YAxis 
              stroke="var(--text-secondary)"
              style={{ fontSize: '0.75rem' }}
              label={{ value: unit, angle: -90, position: 'insideLeft', fill: 'var(--text-secondary)' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--bg-secondary)', 
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px'
              }}
              labelFormatter={formatTime}
            />
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={2}
              dot={false}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

ChartPanel.displayName = 'ChartPanel';
