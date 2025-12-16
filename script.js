// Update metrics
function updateMetrics() {
  let temp, water;
  if (currentMode === 'off') {
    temp = 0;
    water = 0;
  } else {
    temp = Math.floor(Math.random() * 11) + 20;
    water = Math.floor(Math.random() * 41) + 50;
  }
  
  const tempEl = document.getElementById('temp-value');
  if (tempEl) {
    tempEl.textContent = temp;
    tempEl.style.color = temp > 28 ? '#dc3545' : temp > 24 ? '#ffc107' : '#28a745';
  }

  const waterEl = document.getElementById('water-value');
  if (waterEl) {
    waterEl.textContent = water;
    waterEl.style.color = water < 65 ? '#ffc107' : water < 80 ? '#007bff' : '#28a745';
  }

  setTimeout(updateMetrics, 5000);
}

// Mode toggle
let currentMode = 'off';
const modes = ['off', 'on', 'automatic'];
const modeLabels = { off: 'Off', on: 'On', automatic: 'Automatic' };
const statusMessages = {
  off: 'System is currently off',
  on: 'System is turned on',
  automatic: 'System is in automatic mode',
};

function toggleMode() {
  const currentIndex = modes.indexOf(currentMode);
  currentMode = modes[(currentIndex + 1) % modes.length];

  const modeButton = document.getElementById('mode-button');
  const currentModeEl = document.getElementById('current-mode');

  if (modeButton) {
    modeButton.textContent = `Mode: ${modeLabels[currentMode]}`;
  }
  if (currentModeEl) {
    currentModeEl.textContent = statusMessages[currentMode];
  }

  updateMetrics(); // Update immediately when mode changes
}

// Menu toggle
function toggleMenu() {
  const slideMenu = document.getElementById('slide-menu');
  const overlay = document.getElementById('overlay');
  
  slideMenu.classList.toggle('open');
  overlay.style.display = slideMenu.classList.contains('open') ? 'block' : 'none';
}

function closeMenu() {
  const slideMenu = document.getElementById('slide-menu');
  const overlay = document.getElementById('overlay');
  
  slideMenu.classList.remove('open');
  overlay.style.display = 'none';
}

// Navigation function
function navigateTo(section) {
  closeMenu();
  if (section === 'schedule') {
    window.location.href = 'schedule.html';
  } else if (section === 'timer') {
    window.location.href = 'timer.html';
  } else if (section === 'home' || section === 'index') {
    closeSettings();
    window.location.href = 'index.html';
  } else if (section === 'device-wifi') {
    showSettings('wifi');
  } else if (section === 'sounds') {
    showSettings('sound');
  } else if (section === 'logout') {
    logout();
  } else {
    alert(`Navigating to ${section}`);
  }
}

// Logout function
function logout() {
  const confirmLogout = confirm('Are you sure you want to logout?');
  if (confirmLogout) {
    localStorage.removeItem('agriflow-user');
    window.location.href = 'login.html';
  }
}

// Add item button handler
function addItem() {
  alert('Add item button clicked!');
}

// Go back to home function (for timer and schedule pages)
function goHome() {
  window.location.href = 'index.html';
}

// Load settings content dynamically
function loadSettings(type) {
  const settingsContainer = document.getElementById('settings-container');
  const settingsContent = document.getElementById('settings-content');
  const appContainer = document.querySelector('.app-container');

  if (!settingsContainer || !settingsContent) return;

  // Clear previous content
  settingsContent.innerHTML = '';

  if (type === 'sound') {
    // Load sound settings content
    settingsContent.innerHTML = `
      <div class="sound-settings-container">
        <div class="sound-grid">
          <div class="left-column">
            <div class="sound-section">
              <div class="sound-header" onclick="toggleSection('button-sound')">
                <h3><i class="fas fa-hand-pointer"></i> Button Sound</h3>
                <i class="fas fa-chevron-down"></i>
              </div>
              <div class="sound-content" id="button-sound-content">
                <div class="volume-control">
                  <i class="fas fa-volume-down" style="color: #4f46e5;"></i>
                  <input type="range" id="button-volume" min="0" max="100" value="70" class="volume-slider" oninput="updateButtonVolume(this.value)">
                  <span id="button-volume-display" class="volume-value">70%</span>
                  <button onclick="testSound('button')" class="test-btn">
                    <i class="fas fa-play"></i>
                  </button>
                </div>
              </div>
            </div>
            <div class="sound-section">
              <div class="sound-header" onclick="toggleSection('notification')">
                <h3><i class="fas fa-bell"></i> Notification</h3>
                <i class="fas fa-chevron-down"></i>
              </div>
              <div class="sound-content" id="notification-content">
                <div class="volume-control">
                  <i class="fas fa-volume-down" style="color: #4f46e5;"></i>
                  <input type="range" id="notification-volume" min="0" max="100" value="90" class="volume-slider" oninput="updateNotificationVolume(this.value)">
                  <span id="notification-volume-display" class="volume-value">90%</span>
                  <button onclick="testSound('notification')" class="test-btn">
                    <i class="fas fa-play"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="right-column">
            <div class="sound-section">
              <div class="sound-header" onclick="toggleSection('system-alerts')">
                <h3><i class="fas fa-exclamation-triangle"></i> System Alerts</h3>
                <i class="fas fa-chevron-down"></i>
              </div>
              <div class="sound-content" id="system-alerts-content">
                <div class="volume-control">
                  <i class="fas fa-volume-down" style="color: #4f46e5;"></i>
                  <input type="range" id="alert-volume" min="0" max="100" value="85" class="volume-slider" oninput="updateAlertVolume(this.value)">
                  <span id="alert-volume-display" class="volume-value">85%</span>
                  <button onclick="testSound('alert')" class="test-btn">
                    <i class="fas fa-play"></i>
                  </button>
                </div>
              </div>
            </div>
            <div class="sound-section">
              <div class="sound-header" onclick="toggleSection('timer-sounds')">
                <h3><i class="fas fa-clock"></i> Timer Sounds</h3>
                <i class="fas fa-chevron-down"></i>
              </div>
              <div class="sound-content" id="timer-sounds-content">
                <div class="volume-control">
                  <i class="fas fa-volume-down" style="color: #4f46e5;"></i>
                  <input type="range" id="timer-volume" min="0" max="100" value="60" class="volume-slider" oninput="updateTimerVolume(this.value)">
                  <span id="timer-volume-display" class="volume-value">60%</span>
                  <button onclick="testSound('timer')" class="test-btn">
                    <i class="fas fa-play"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button class="reset-btn" onclick="resetToDefaults()">
          <i class="fas fa-undo"></i> Reset to Default Settings
        </button>
      </div>
    `;
  } else if (type === 'wifi') {
    // Load WiFi settings content
    settingsContent.innerHTML = `
      <div class="wifi-grid">
        <div class="wifi-section status-section">
          <h3 class="section-title">Connection Status</h3>
          <div class="status-display">
            <i id="wifi-icon" class="fas fa-wifi wifi-status-icon"></i>
            <div class="status-info">
              <div id="wifi-status" class="status-text">Connected</div>
              <div id="current-network" class="network-name">AgriFlow_Network</div>
              <div id="signal-strength" class="signal-info">Signal: Strong (85%)</div>
            </div>
          </div>
        </div>
        <div class="wifi-section networks-section">
          <h3 class="section-title">Available Networks</h3>
          <div class="networks-container">
            <button id="scan-btn" class="scan-button" onclick="scanNetworks()">
              <i class="fas fa-sync-alt"></i> Scan
            </button>
            <div id="networks-list" class="networks-list"></div>
          </div>
        </div>
        <div class="wifi-section manual-section">
          <h3 class="section-title">Manual Setup</h3>
          <form id="wifi-form" class="manual-form">
            <div class="input-group">
              <label for="network-name">Network Name</label>
              <input type="text" id="network-name" name="network-name" placeholder="Enter SSID" />
            </div>
            <div class="input-group">
              <label for="password">Password</label>
              <div class="password-input">
                <input type="password" id="password" name="password" placeholder="Enter password" />
                <button type="button" onclick="togglePasswordVisibility()" class="password-toggle">
                  <i id="password-toggle" class="fas fa-eye"></i>
                </button>
              </div>
            </div>
            <button type="submit" class="connect-button">Connect</button>
          </form>
        </div>
      </div>
    `;
    // Initialize WiFi functionality
    setTimeout(() => {
      displayNetworks();
      setupWifiForm();
    }, 100);
  }

  // Add settings-active class to enable two-column layout
  appContainer.classList.add('settings-active');

  // Initialize sections as expanded for sound settings
  if (type === 'sound') {
    setTimeout(() => {
      document.querySelectorAll('.sound-content').forEach(section => {
        section.style.display = 'block';
      });
    }, 100);
  }
}

// Show settings in two-column layout
function showSettings(type) {
  loadSettings(type);
  const settingsContainer = document.getElementById('settings-container');
  if (settingsContainer) {
    settingsContainer.style.display = 'block';
  }
  const appContainer = document.querySelector('.app-container');
  if (appContainer) {
    appContainer.classList.add('settings-active');
  }
}

// Close settings overlay
function closeSettingsOverlay(type) {
  const overlayId = type === 'sound' ? 'sound-settings-overlay' : 'wifi-settings-overlay';
  const overlay = document.getElementById(overlayId);
  if (overlay) {
    overlay.style.display = 'none';
  }
}

// Close settings and return to normal layout
function closeSettings() {
  const appContainer = document.querySelector('.app-container');
  const settingsContainer = document.getElementById('settings-container');
  const settingsContent = document.getElementById('settings-content');

  if (appContainer) {
    appContainer.classList.remove('settings-active');
  }
  if (settingsContainer) {
    settingsContainer.style.display = 'none';
  }
  if (settingsContent) {
    settingsContent.innerHTML = '';
  }
}

// WiFi related functions
function scanNetworks() {
  const scanBtn = document.getElementById('scan-btn');
  const networksList = document.getElementById('networks-list');

  if (!scanBtn || !networksList) return;

  const originalText = scanBtn.innerHTML;
  scanBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Scanning...';
  scanBtn.disabled = true;

  setTimeout(() => {
    displayNetworks();
    scanBtn.innerHTML = originalText;
    scanBtn.disabled = false;
  }, 2000);
}

function displayNetworks() {
  const networksList = document.getElementById('networks-list');
  if (!networksList) return;

  const sampleNetworks = [
    { name: 'AgriFlow_Network', signal: 85, secured: true, connected: true },
    { name: 'FarmWiFi_5G', signal: 72, secured: true, connected: false },
    { name: 'GuestNetwork', signal: 58, secured: false, connected: false },
    { name: 'SmartFarm_IoT', signal: 45, secured: true, connected: false },
    { name: 'NeighborWiFi', signal: 32, secured: true, connected: false }
  ];

  networksList.innerHTML = '';

  sampleNetworks.forEach(network => {
    const networkItem = document.createElement('div');
    networkItem.className = `network-item ${network.connected ? 'connected' : ''}`;

    const signalBars = getSignalBars(network.signal);
    const lockIcon = network.secured ? '<i class="fas fa-lock"></i>' : '';
    const connectedBadge = network.connected ? '<span class="connected-badge">●</span>' : '';

    networkItem.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div style="display: flex; align-items: center; gap: 5px;">
          <span style="font-weight: bold; font-size: 11px;">${network.name}</span>
          ${lockIcon}
          ${connectedBadge}
        </div>
        <div style="display: flex; align-items: center; gap: 5px;">
          <span style="font-size: 10px;">${network.signal}%</span>
          <div class="signal-bars">${signalBars}</div>
        </div>
      </div>
    `;

    if (!network.connected) {
      networkItem.onclick = () => connectToNetwork(network);
    }

    networksList.appendChild(networkItem);
  });
}

function getSignalBars(signal) {
  const bars = Math.ceil(signal / 25);
  let barsHtml = '';
  for (let i = 1; i <= 4; i++) {
    const opacity = i <= bars ? '1' : '0.3';
    barsHtml += `<div class="signal-bar" style="opacity: ${opacity}"></div>`;
  }
  return `<div class="flex items-end space-x-1">${barsHtml}</div>`;
}

function connectToNetwork(network) {
  if (network.secured) {
    const password = prompt(`Enter password for ${network.name}:`);
    if (!password) return;
  }

  const statusEl = document.getElementById('wifi-status');
  const currentNetworkEl = document.getElementById('current-network');
  const signalStrengthEl = document.getElementById('signal-strength');
  const wifiIcon = document.getElementById('wifi-icon');

  if (statusEl) statusEl.textContent = 'Connecting...';
  if (statusEl) statusEl.className = 'text-lg font-semibold text-yellow-600';
  if (wifiIcon) wifiIcon.className = 'fas fa-spinner fa-spin text-3xl text-yellow-600';

  setTimeout(() => {
    const sampleNetworks = [
      { name: 'AgriFlow_Network', signal: 85, secured: true, connected: true },
      { name: 'FarmWiFi_5G', signal: 72, secured: true, connected: false },
      { name: 'GuestNetwork', signal: 58, secured: false, connected: false },
      { name: 'SmartFarm_IoT', signal: 45, secured: true, connected: false },
      { name: 'NeighborWiFi', signal: 32, secured: true, connected: false }
    ];

    sampleNetworks.forEach(n => n.connected = false);
    network.connected = true;

    if (statusEl) {
      statusEl.textContent = 'Connected';
      statusEl.className = 'text-lg font-semibold text-green-600';
    }
    if (currentNetworkEl) currentNetworkEl.textContent = network.name;
    if (signalStrengthEl) signalStrengthEl.textContent = `Signal: ${getSignalStrength(network.signal)} (${network.signal}%)`;
    if (wifiIcon) wifiIcon.className = 'fas fa-wifi text-3xl text-green-600';

    displayNetworks();
    alert(`Successfully connected to ${network.name}`);
  }, 3000);
}

function getSignalStrength(signal) {
  if (signal >= 80) return 'Excellent';
  if (signal >= 60) return 'Good';
  if (signal >= 40) return 'Fair';
  return 'Weak';
}

function togglePasswordVisibility() {
  const passwordInput = document.getElementById('password');
  const toggleIcon = document.getElementById('password-toggle');

  if (passwordInput && toggleIcon) {
    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      toggleIcon.className = 'fas fa-eye-slash';
    } else {
      passwordInput.type = 'password';
      toggleIcon.className = 'fas fa-eye';
    }
  }
}

function setupWifiForm() {
  const wifiForm = document.getElementById('wifi-form');
  if (wifiForm) {
    wifiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const networkName = document.getElementById('network-name').value;
      const password = document.getElementById('password').value;

      if (!networkName) {
        alert('Please enter a network name');
        return;
      }

      const statusEl = document.getElementById('wifi-status');
      const currentNetworkEl = document.getElementById('current-network');
      const wifiIcon = document.getElementById('wifi-icon');

      if (statusEl) statusEl.textContent = 'Connecting...';
      if (statusEl) statusEl.className = 'text-lg font-semibold text-yellow-600';
      if (wifiIcon) wifiIcon.className = 'fas fa-spinner fa-spin text-3xl text-yellow-600';

      setTimeout(() => {
        if (statusEl) {
          statusEl.textContent = 'Connected';
          statusEl.className = 'text-lg font-semibold text-green-600';
        }
        if (currentNetworkEl) currentNetworkEl.textContent = networkName;
        if (wifiIcon) wifiIcon.className = 'fas fa-wifi text-3xl text-green-600';

        wifiForm.reset();
        alert(`Successfully connected to ${networkName}`);
      }, 3000);
    });
  }
}

// Sound settings functions
function toggleSection(sectionId) {
  const content = document.getElementById(`${sectionId}-content`);
  const icon = content.previousElementSibling.querySelector('.fa-chevron-down');
  if (content && icon) {
    content.style.display = content.style.display === 'none' ? 'block' : 'none';
    icon.classList.toggle('fa-rotate-180');
  }
}

function updateButtonVolume(value) {
  const display = document.getElementById('button-volume-display');
  if (display) display.textContent = value + '%';
}

function updateNotificationVolume(value) {
  const display = document.getElementById('notification-volume-display');
  if (display) display.textContent = value + '%';
}

function updateAlertVolume(value) {
  const display = document.getElementById('alert-volume-display');
  if (display) display.textContent = value + '%';
}

function updateTimerVolume(value) {
  const display = document.getElementById('timer-volume-display');
  if (display) display.textContent = value + '%';
}

function testSound(type) {
  alert(`Testing ${type} sound...`);
}

function resetToDefaults() {
  if (confirm('Are you sure you want to reset all sound settings to default?')) {
    // Reset volume sliders
    const sliders = ['button-volume', 'notification-volume', 'alert-volume', 'timer-volume'];
    const defaults = [70, 90, 85, 60];

    sliders.forEach((id, index) => {
      const slider = document.getElementById(id);
      const display = document.getElementById(`${id.split('-')[0]}-volume-display`);
      if (slider) slider.value = defaults[index];
      if (display) display.textContent = defaults[index] + '%';
    });
  }
}

// Toggle settings dropdown in side menu
function toggleSettings() {
  const settingsSection = document.querySelector('.settings-section');
  if (settingsSection) {
    settingsSection.classList.toggle('active');
  }
}

// Initialize when page loads
window.addEventListener('DOMContentLoaded', function() {
  // Only start metrics update if we're on the main page (index.html)
  if (document.getElementById('temp-value') && document.getElementById('water-value')) {
    updateMetrics();
  }
});
