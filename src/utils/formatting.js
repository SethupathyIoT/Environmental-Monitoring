/**
 * Format a number to exactly one decimal place
 * @param {number} value - The number to format
 * @returns {string} - Formatted string with one decimal place
 */
export function formatDecimal(value) {
  return value.toFixed(1);
}

/**
 * Determine color status based on value and thresholds
 * @param {number} value - The sensor value
 * @param {Object} thresholds - Object with safe and warning thresholds
 * @returns {string} - 'safe', 'warning', or 'danger'
 */
export function getColorForValue(value, thresholds) {
  if (value < thresholds.safe) {
    return 'safe';
  } else if (value < thresholds.warning) {
    return 'warning';
  } else {
    return 'danger';
  }
}

/**
 * Format Unix timestamp to human-readable date and time
 * @param {number} timestamp - Unix timestamp in milliseconds
 * @returns {string} - Formatted date and time string
 */
export function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}
