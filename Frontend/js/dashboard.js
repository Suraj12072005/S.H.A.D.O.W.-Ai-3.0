// Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Update Date and Time
    function updateDateTime() {
        const now = new Date();
        
        const dateOptions = { month: 'short', day: 'numeric', year: 'numeric' };
        const dateString = now.toLocaleDateString('en-US', dateOptions);
        
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const timeString = `${hours}:${minutes}:${seconds}`;
        
        const dateDisplay = document.getElementById('dateDisplay');
        const timeDisplay = document.getElementById('timeDisplay');
        
        if (dateDisplay) dateDisplay.textContent = dateString;
        if (timeDisplay) timeDisplay.textContent = timeString;
    }

    // Update immediately and then every second
    updateDateTime();
    setInterval(updateDateTime, 1000);

    // Simulate system metrics updates
    function updateSystemMetrics() {
        const cpuValue = document.getElementById('cpuValue');
        const cpuProgress = document.getElementById('cpuProgress');
        const memoryValue = document.getElementById('memoryValue');
        const memoryProgress = document.getElementById('memoryProgress');

        if (cpuValue && cpuProgress) {
            const currentCpu = parseFloat(cpuProgress.style.width);
            const newCpu = Math.min(100, Math.max(10, currentCpu + (Math.random() - 0.5) * 10));
            
            cpuValue.textContent = newCpu.toFixed(1) + '%';
            cpuProgress.style.width = newCpu + '%';
        }

        if (memoryValue && memoryProgress) {
            const currentMemory = parseFloat(memoryProgress.style.width);
            const newMemoryPercent = Math.min(100, Math.max(10, currentMemory + (Math.random() - 0.5) * 5));
            const newMemoryGB = (newMemoryPercent / 100 * 16).toFixed(1);
            
            memoryValue.textContent = newMemoryGB + ' / 16 GB';
            memoryProgress.style.width = newMemoryPercent + '%';
        }
    }

    // Update system metrics every 3 seconds
    setInterval(updateSystemMetrics, 3000);
});
