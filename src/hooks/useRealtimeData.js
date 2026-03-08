import { useState, useEffect, useRef } from 'react';
import { ref, onValue, query, orderByChild, limitToLast } from 'firebase/database';
import { database } from '../firebase/firebaseConfig';
import { validateSensorData } from '../utils/validation';

/**
 * Custom hook for managing Firebase real-time data subscription
 * @param {string} devicePath - Firebase path to device data (e.g., 'env/device1')
 * @returns {Object} - Current data, history, loading state, error, and online status
 */
export function useRealtimeData(devicePath) {
  const [currentData, setCurrentData] = useState(null);
  const [history, setHistory] = useState([]);
  const [allHistory, setAllHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isOnline, setIsOnline] = useState(false);
  
  // Use ref to avoid stale closure in interval
  const lastTimestampRef = useRef(null);

  // Load historical data from /history
  useEffect(() => {
    const historyRef = ref(database, devicePath + '/history');
    const historyQuery = query(historyRef, orderByChild('timestamp'), limitToLast(1000));
    
    const unsubscribeHistory = onValue(
      historyQuery,
      (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const historyArray = Object.values(data)
            .filter(item => validateSensorData(item))
            .map(item => ({
              ...item,
              timestamp: item.timestamp < 10000000000 ? item.timestamp * 1000 : item.timestamp
            }))
            .sort((a, b) => a.timestamp - b.timestamp);
          
          setAllHistory(historyArray);
          setHistory(historyArray.slice(-100)); // Show last 100 by default
        }
      },
      (error) => {
        console.warn('History load error:', error.message);
      }
    );
    
    return () => unsubscribeHistory();
  }, [devicePath]);

  // Firebase real-time listener for latest data
  useEffect(() => {
    const dbRef = ref(database, devicePath + '/latest');
    
    const unsubscribe = onValue(
      dbRef,
      (snapshot) => {
        const data = snapshot.val();
        
        if (data && validateSensorData(data)) {
          // Convert timestamp from seconds to milliseconds if needed
          const processedData = {
            ...data,
            timestamp: data.timestamp < 10000000000 ? data.timestamp * 1000 : data.timestamp
          };
          
          setCurrentData(processedData);
          lastTimestampRef.current = processedData.timestamp; // Update ref instead of state
          setError(null);
          setIsLoading(false);
        } else if (data) {
          console.warn('Received invalid sensor data:', data);
        }
      },
      (error) => {
        setError(`Connection failed: ${error.message}`);
        setIsLoading(false);
      }
    );
    
    // Cleanup listener on unmount
    return () => unsubscribe();
  }, [devicePath]);

  // Device online/offline status detection - runs independently every second
  useEffect(() => {
    const checkOnlineStatus = () => {
      const lastTimestamp = lastTimestampRef.current; // Read from ref
      
      if (!lastTimestamp) {
        setIsOnline(false);
        return;
      }
      
      const now = Date.now();
      const age = now - lastTimestamp;
      const online = age < 30000; // 30 seconds threshold
      
      // Always log for debugging
      console.log('🔍 Online check:', {
        now: new Date(now).toLocaleTimeString(),
        dataTime: new Date(lastTimestamp).toLocaleTimeString(),
        ageSeconds: Math.floor(age / 1000),
        isOnline: online,
        shouldBe: age < 30000 ? 'ONLINE' : 'OFFLINE'
      });
      
      setIsOnline(online);
    };
    
    // Check immediately
    checkOnlineStatus();
    
    // FIXED: Interval with empty dependency array - no stale closure
    const interval = setInterval(checkOnlineStatus, 1000);
    
    return () => {
      console.log('Cleaning up online check interval');
      clearInterval(interval);
    };
  }, []); // Empty dependency array - interval never recreated

  return {
    currentData,
    history,
    allHistory,
    isLoading,
    error,
    isOnline
  };
}
