/**
 * Validates sensor reading data from Firebase
 * @param {Object} data - The sensor reading data to validate
 * @returns {boolean} - True if data is valid, false otherwise
 */
export function validateSensorData(data) {
  if (!data) return false;
  
  const requiredFields = ['timestamp', 'temp', 'humidity', 'gas', 'sound'];
  
  // Check all required fields exist and are numbers
  const hasAllFields = requiredFields.every(field => 
    field in data && typeof data[field] === 'number'
  );
  
  return hasAllFields;
}
