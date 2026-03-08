/**
 * Threshold configuration for sensor values
 * Defines safe and warning boundaries for color coding
 * Must match ESP32 thresholds for consistent alerts
 */
export const THRESHOLDS = {
  temperature: {
    safe: 25,      // Below this is green
    warning: 35    // Above this is red (matches ESP32)
  },
  humidity: {
    safe: 60,
    warning: 80    // Matches ESP32
  },
  gas: {
    safe: 1000,
    warning: 2000  // Matches ESP32
  },
  sound: {
    safe: 60,
    warning: 80    // Matches ESP32
  }
};
