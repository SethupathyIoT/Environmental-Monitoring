import React, { useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { StatusIndicator } from './components/StatusIndicator';
import { SensorCard } from './components/SensorCard';
import { ChartPanel } from './components/ChartPanel';
import { AlertIndicator } from './components/AlertIndicator';
import { DateFilter } from './components/DateFilter';
import { DebugPanel } from './components/DebugPanel';
import { useRealtimeData } from './hooks/useRealtimeData';
import { THRESHOLDS } from './config/thresholds';
import './App.css';

function App() {
  const { currentData, history, allHistory, isLoading, error, isOnline } = useRealtimeData('env/device1');
  const [selectedDate, setSelectedDate] = useState(null);

  // Filter history by selected date
  const filteredHistory = useMemo(() => {
    if (!selectedDate) {
      return history; // Show last 100 readings
    }
    
    const selectedDateObj = new Date(selectedDate);
    const startOfDay = new Date(selectedDateObj.setHours(0, 0, 0, 0)).getTime();
    const endOfDay = new Date(selectedDateObj.setHours(23, 59, 59, 999)).getTime();
    
    return allHistory.filter(reading => 
      reading.timestamp >= startOfDay && reading.timestamp <= endOfDay
    );
  }, [selectedDate, history, allHistory]);

  // Check for threshold violations
  const alerts = useMemo(() => {
    if (!currentData) return [];
    
    const alertList = [];
    
    if (currentData.gas >= THRESHOLDS.gas.warning) {
      alertList.push({ metric: 'Air Quality', value: currentData.gas });
    }
    
    if (currentData.sound >= THRESHOLDS.sound.warning) {
      alertList.push({ metric: 'Sound Level', value: currentData.sound });
    }
    
    return alertList;
  }, [currentData]);

  // Prepare chart data
  const chartData = useMemo(() => {
    return filteredHistory.map(reading => ({
      timestamp: reading.timestamp,
      temp: reading.temp,
      humidity: reading.humidity,
      gas: reading.gas,
      sound: reading.sound
    }));
  }, [filteredHistory]);

  return (
    <div className="app">
      <Navbar title="Environmental Monitoring Dashboard" />
      
      <main className="main-content">
        {isLoading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading sensor data...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>⚠️ {error}</p>
            <p className="error-hint">Please check your Firebase configuration and connection.</p>
          </div>
        )}

        {!isLoading && !error && currentData && (
          <>
            <StatusIndicator 
              isOnline={isOnline} 
              lastUpdate={currentData.timestamp} 
            />

            <AlertIndicator alerts={alerts} />

            <DateFilter
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
              onShowAll={() => setSelectedDate(null)}
            />

            <div className="sensor-grid">
              <SensorCard
                title="Temperature"
                value={currentData.temp}
                unit="°C"
                icon="🌡️"
                thresholds={THRESHOLDS.temperature}
                formatValue={true}
              />
              <SensorCard
                title="Humidity"
                value={currentData.humidity}
                unit="%"
                icon="💧"
                thresholds={THRESHOLDS.humidity}
                formatValue={true}
              />
              <SensorCard
                title="Air Quality"
                value={currentData.gas}
                unit=""
                icon="🌫️"
                thresholds={THRESHOLDS.gas}
                formatValue={false}
              />
              <SensorCard
                title="Sound Level"
                value={currentData.sound}
                unit=""
                icon="🔊"
                thresholds={THRESHOLDS.sound}
                formatValue={false}
              />
            </div>

            {filteredHistory.length > 0 && (
              <div className="charts-section">
                <ChartPanel
                  title={selectedDate ? `Temperature - ${new Date(selectedDate).toLocaleDateString()}` : "Temperature History"}
                  data={chartData}
                  dataKey="temp"
                  color="#10b981"
                  unit="°C"
                />
                <ChartPanel
                  title={selectedDate ? `Humidity - ${new Date(selectedDate).toLocaleDateString()}` : "Humidity History"}
                  data={chartData}
                  dataKey="humidity"
                  color="#06b6d4"
                  unit="%"
                />
                <ChartPanel
                  title={selectedDate ? `Air Quality - ${new Date(selectedDate).toLocaleDateString()}` : "Air Quality History"}
                  data={chartData}
                  dataKey="gas"
                  color="#f59e0b"
                  unit="Gas Level"
                />
                <ChartPanel
                  title={selectedDate ? `Sound Level - ${new Date(selectedDate).toLocaleDateString()}` : "Sound Level History"}
                  data={chartData}
                  dataKey="sound"
                  color="#3b82f6"
                  unit="Sound"
                />
              </div>
            )}

            {filteredHistory.length === 0 && selectedDate && (
              <div className="no-data-message">
                <p>📊 No data available for {new Date(selectedDate).toLocaleDateString()}</p>
                <p className="no-data-hint">Try selecting a different date or view all data.</p>
              </div>
            )}
          </>
        )}
        
        {/* Debug Panel - Remove in production */}
        {currentData && <DebugPanel currentData={currentData} isOnline={isOnline} />}
      </main>
    </div>
  );
}

export default App;
