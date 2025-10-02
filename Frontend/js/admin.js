// Navigation
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all items
        navItems.forEach(nav => nav.classList.remove('active'));
        pages.forEach(page => page.classList.remove('active'));
        
        // Add active class to clicked item
        item.classList.add('active');
        
        // Show corresponding page
        const pageName = item.dataset.page;
        const targetPage = document.getElementById(`${pageName}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }
    });
});

// Update Current Time
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour12: false });
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}
updateTime();
setInterval(updateTime, 1000);

// Activity Data
const activities = [
    { 
        icon: 'user-plus', 
        label: 'New user registered', 
        detail: 'alex.johnson@email.com', 
        time: '3 minutes ago', 
        color: 'cyan' 
    },
    { 
        icon: 'sparkles', 
        label: 'AI response generated', 
        detail: 'Complex query processed successfully', 
        time: '5 minutes ago', 
        color: 'blue' 
    },
    { 
        icon: 'download', 
        label: 'Version 2.0 downloaded', 
        detail: 'User: emma.williams@email.com', 
        time: '15 minutes ago', 
        color: 'purple' 
    },
    { 
        icon: 'activity', 
        label: 'System health check', 
        detail: 'All systems operational', 
        time: '1 hour ago', 
        color: 'green' 
    },
    { 
        icon: 'alert', 
        label: 'High memory usage detected', 
        detail: 'Automated optimization initiated', 
        time: '2 hours ago', 
        color: 'yellow' 
    }
];

function renderActivities() {
    const activityList = document.getElementById('activity-list');
    if (!activityList) return;
    
    activityList.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon ${activity.color}">
                ${getIconSVG(activity.icon)}
            </div>
            <div class="activity-content">
                <div class="activity-label">${activity.label}</div>
                <div class="activity-detail">${activity.detail}</div>
            </div>
            <div class="activity-time">${activity.time}</div>
        </div>
    `).join('');
}

function getIconSVG(iconName) {
    const icons = {
        'user-plus': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg>',
        'sparkles': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>',
        'download': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
        'activity': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>',
        'alert': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
    };
    return icons[iconName] || '';
}

// Users Data
const users = [
    { id: 1, name: 'Alex Johnson', email: 'alex.johnson@email.com', role: 'admin', status: 'active', lastActive: '2 minutes ago', sessions: 247, avatar: 'AJ' },
    { id: 2, name: 'Sarah Williams', email: 'sarah.williams@email.com', role: 'user', status: 'active', lastActive: '15 minutes ago', sessions: 89, avatar: 'SW' },
    { id: 3, name: 'Mike Chen', email: 'mike.chen@email.com', role: 'moderator', status: 'active', lastActive: '1 hour ago', sessions: 156, avatar: 'MC' },
    { id: 4, name: 'Emma Davis', email: 'emma.davis@email.com', role: 'user', status: 'inactive', lastActive: '2 days ago', sessions: 34, avatar: 'ED' },
    { id: 5, name: 'John Smith', email: 'john.smith@email.com', role: 'user', status: 'suspended', lastActive: '1 week ago', sessions: 12, avatar: 'JS' }
];

function renderUsers() {
    const usersTable = document.getElementById('users-table');
    if (!usersTable) return;
    
    usersTable.innerHTML = users.map(user => `
        <tr>
            <td>
                <div class="user-cell">
                    <div class="user-avatar">${user.avatar}</div>
                    <div class="user-info-cell">
                        <div class="user-name">${user.name}</div>
                        <div class="user-email">${user.email}</div>
                    </div>
                </div>
            </td>
            <td><span class="badge ${user.role}">${user.role}</span></td>
            <td><span class="badge ${user.status}">${user.status}</span></td>
            <td>${user.lastActive}</td>
            <td>${user.sessions}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon" onclick="editUser(${user.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="btn-icon danger" onclick="deleteUser(${user.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Logs Data
const logs = [
    { id: 1, level: 'info', message: 'User authentication successful', source: 'auth.service', timestamp: '2025-01-09 18:20:24' },
    { id: 2, level: 'success', message: 'Command executed: screenshot capture', source: 'command.handler', timestamp: '2025-01-09 17:25:45' },
    { id: 3, level: 'warning', message: 'High memory usage detected', source: 'system.monitor', timestamp: '2025-01-09 18:24:12' },
    { id: 4, level: 'error', message: 'Failed to connect to external API', source: 'api.client', timestamp: '2025-01-09 18:23:33' },
    { id: 5, level: 'info', message: 'Database migration completed', source: 'db.migration', timestamp: '2025-01-09 18:22:16' },
    { id: 6, level: 'success', message: 'System backup completed successfully', source: 'backup.service', timestamp: '2025-01-09 17:45:22' },
    { id: 7, level: 'warning', message: 'SSL certificate expires in 30 days', source: 'security.monitor', timestamp: '2025-01-09 17:30:18' },
    { id: 8, level: 'error', message: 'Database connection timeout', source: 'db.connection', timestamp: '2025-01-09 17:15:44' }
];

function renderLogs() {
    const logsTable = document.getElementById('logs-table');
    if (!logsTable) return;
    
    logsTable.innerHTML = logs.map(log => `
        <tr>
            <td><span class="badge ${log.level}">${log.level.toUpperCase()}</span></td>
            <td>${log.message}</td>
            <td><span class="mono">${log.source}</span></td>
            <td>${log.timestamp}</td>
        </tr>
    `).join('');
}

// API Keys Data
const apiKeys = [
    { id: 1, name: 'Production API', key: 'sk-shadow-prod-abc123...', status: 'active', usage: 15847, lastUsed: '2 minutes ago', expires: '2025-12-31' },
    { id: 2, name: 'Development API', key: 'sk-shadow-dev-xyz789...', status: 'active', usage: 3421, lastUsed: '1 hour ago', expires: '2025-06-30' },
    { id: 3, name: 'Test API', key: 'sk-shadow-test-def456...', status: 'inactive', usage: 892, lastUsed: '3 days ago', expires: '2025-03-31' }
];

function renderApiKeys() {
    const apikeysTable = document.getElementById('apikeys-table');
    if (!apikeysTable) return;
    
    apikeysTable.innerHTML = apiKeys.map(key => `
        <tr>
            <td>
                <div class="key-cell">
                    <div class="key-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
                        </svg>
                    </div>
                    <span>${key.name}</span>
                </div>
            </td>
            <td><span class="mono">${key.key}</span></td>
            <td><span class="badge ${key.status}">${key.status}</span></td>
            <td>${key.usage.toLocaleString()}</td>
            <td>${key.lastUsed}</td>
            <td>${key.expires}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon" onclick="editKey(${key.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="btn-icon danger" onclick="deleteKey(${key.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Settings Data
const settingsData = {
    general: [
        { id: 'notifications', title: 'Enable Notifications', description: 'Receive system alerts and updates', enabled: true },
        { id: 'autosave', title: 'Auto Save', description: 'Automatically save conversation history', enabled: true },
        { id: 'darkmode', title: 'Dark Mode', description: 'Use dark theme interface', enabled: true }
    ],
    voice: [
        { id: 'voicecommands', title: 'Voice Commands', description: 'Enable voice input and recognition', enabled: true }
    ],
    security: [
        { id: 'encryption', title: 'Data Encryption', description: 'Encrypt all user data and communications', enabled: true }
    ]
};

function renderSettings() {
    renderSettingSection('general-settings', settingsData.general);
    renderSettingSection('voice-settings', settingsData.voice);
    renderSettingSection('security-settings', settingsData.security);
}

function renderSettingSection(elementId, settings) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.innerHTML = settings.map(setting => `
        <div class="setting-item">
            <div class="setting-info">
                <div class="setting-title">${setting.title}</div>
                <div class="setting-description">${setting.description}</div>
            </div>
            <div class="toggle-switch ${setting.enabled ? 'active' : ''}" onclick="toggleSetting('${setting.id}')">
                <div class="toggle-slider"></div>
            </div>
        </div>
    `).join('');
}

function toggleSetting(settingId) {
    // Find setting in all categories
    let setting = null;
    for (const category in settingsData) {
        const found = settingsData[category].find(s => s.id === settingId);
        if (found) {
            setting = found;
            break;
        }
    }
    
    if (setting) {
        setting.enabled = !setting.enabled;
        renderSettings();
        console.log(`Setting ${settingId} toggled to ${setting.enabled}`);
    }
}

// Action Functions
function editUser(userId) {
    console.log('Edit user:', userId);
    alert(`Edit user ${userId} - This would open an edit modal`);
}

function deleteUser(userId) {
    console.log('Delete user:', userId);
    if (confirm('Are you sure you want to delete this user?')) {
        const index = users.findIndex(u => u.id === userId);
        if (index > -1) {
            users.splice(index, 1);
            renderUsers();
        }
    }
}

function editKey(keyId) {
    console.log('Edit key:', keyId);
    alert(`Edit API key ${keyId} - This would open an edit modal`);
}

function deleteKey(keyId) {
    console.log('Delete key:', keyId);
    if (confirm('Are you sure you want to delete this API key?')) {
        const index = apiKeys.findIndex(k => k.id === keyId);
        if (index > -1) {
            apiKeys.splice(index, 1);
            renderApiKeys();
        }
    }
}

// Search Functionality
document.getElementById('user-search')?.addEventListener('input', (e) => {
    console.log('Searching users:', e.target.value);
});

document.getElementById('log-search')?.addEventListener('input', (e) => {
    console.log('Searching logs:', e.target.value);
});

document.getElementById('validate-input')?.addEventListener('input', (e) => {
    console.log('Validate input:', e.target.value);
});

// Logout
document.querySelector('.btn-logout')?.addEventListener('click', () => {
    if (confirm('Are you sure you want to logout?')) {
        console.log('Logging out...');
        alert('Logout functionality would redirect to login page');
    }
});

// Initialize
renderActivities();
renderUsers();
renderLogs();
renderApiKeys();
renderSettings();

console.log('Shadow AI Admin Panel initialized');
