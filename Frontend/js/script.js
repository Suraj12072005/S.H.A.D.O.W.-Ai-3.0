// Main JavaScript File
// This file can contain global utilities and shared functions

console.log('Shadow AI System Initialized');

// Utility function to format date
function formatDate(date) {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Utility function to format time
function formatTime(date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
}

// Export utilities if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatDate, formatTime };
}
