import React, { useState, useEffect } from 'react';
import './style.css';

const Dashboard: React.FC = () => {
  // State management
  const [currentMode, setCurrentMode] = useState<'off' | 'on' | 'automatic'>('off');
  const [temp, setTemp] = useState(25);
  const [water, setWater] = useState(75);
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsType, setSettingsType] = useState<'sound' | 'wifi' | null>(null);
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false);

  // Sound settings state
  const [soundSettings, setSoundSettings] = useState({
    buttonVolume: 70,
    notificationVolume: 90,
    alertVolume: 85,
    timerVolume: 60
  });

  // WiFi settings state
  const [wifiSettings, setWifiSettings] = useState({
    status: 'Connected',
    currentNetwork: 'AgriFlow_Network',
    signalStrength: 'Strong (85%)',
    networks: [
      { name: 'AgriFlow_Network', signal: 85, secured: true, connected: true },
      { name: 'FarmWiFi_5G', signal: 72, secured: true, connected: false },
      { name: 'GuestNetwork', signal: 58, secured: false, connected: false },
      { name: 'SmartFarm_IoT', signal: 45, secured: true, connected: false },
      { name: 'NeighborWiFi', signal: 32, secured: true, connected: false }
    ],
    manualNetwork: '',
    manualPassword: '',
    passwordVisible: false
  });

  // Mode labels and messages
  const modes: ('off' | 'on' | 'automatic')[] = ['off', 'on', 'automatic'];
  const modeLabels = { off: 'Off', on: 'On', automatic: 'Automatic' };
  const statusMessages = {
    off: 'System is currently off',
    on: 'System is turned on',
    automatic: 'System is in automatic mode',
  };

  // Update metrics
  useEffect(() => {
    const updateMetrics = () => {
      let newTemp, newWater;
      if (currentMode === 'off') {
        newTemp = 0;
        newWater = 0;
      } else {
        newTemp = Math.floor(Math.random() * 11) + 20;
        newWater = Math.floor(Math.random() * 41) + 50;
      }
      setTemp(newTemp);
      setWater(newWater);
    };

    updateMetrics();
    const interval = setInterval(updateMetrics, 5000);
    return () => clearInterval(interval);
  }, [currentMode]);

  // Toggle mode
  const toggleMode = () => {
    const currentIndex = modes.indexOf(currentMode);
    const newMode = modes[(currentIndex + 1) % modes.length];
    setCurrentMode(newMode);
  };

  // Menu functions
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Settings functions
  const showSettings = (type: 'sound' | 'wifi') => {
    setSettingsType(type);
    setSettingsOpen(true);
    closeMenu();
  };

  const closeSettings = () => {
    setSettingsOpen(false);
    setSettingsType(null);
  };

  // Navigation
  const navigateTo = (section: string) => {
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
  };

  // Logout
  const logout = () => {
    const confirmLogout = confirm('Are you sure you want to logout?');
    if (confirmLogout) {
      localStorage.removeItem('agriflow-user');
      window.location.href = 'login.html';
    }
  };

  // Add item
  const addItem = () => {
    alert('Add item button clicked!');
  };

  // Toggle settings dropdown in menu
  const toggleSettingsDropdown = () => {
    setSettingsDropdownOpen(!settingsDropdownOpen);
  };

  // Sound settings functions
  const updateSoundVolume = (type: keyof typeof soundSettings, value: number) => {
    setSoundSettings(prev => ({ ...prev, [type]: value }));
  };

  const testSound = (type: string) => {
    alert(`Testing ${type} sound...`);
  };

  const resetToDefaults = () => {
    if (confirm('Are you sure you want to reset all sound settings to default?')) {
      setSoundSettings({
        buttonVolume: 70,
        notificationVolume: 90,
        alertVolume: 85,
        timerVolume: 60
      });
    }
  };

  // WiFi functions
  const scanNetworks = () => {
    // Simulate scanning
    setTimeout(() => {
      // Networks are already in state
    }, 2000);
  };

  const connectToNetwork = (network: any) => {
    if (network.secured) {
      const password = prompt(`Enter password for ${network.name}:`);
      if (!password) return;
    }
    setWifiSettings(prev => ({
      ...prev,
      status: 'Connected',
      currentNetwork: network.name,
      networks: prev.networks.map(n => ({ ...n, connected: n.name === network.name }))
    }));
    alert(`Successfully connected to ${network.name}`);
  };

  const togglePasswordVisibility = () => {
    setWifiSettings(prev => ({ ...prev, passwordVisible: !prev.passwordVisible }));
  };

  const handleManualConnect = (e: React.FormEvent) => {
    e.preventDefault();
    const { manualNetwork, manualPassword } = wifiSettings;
    if (!manualNetwork) {
      alert('Please enter a network name');
      return;
    }
    setWifiSettings(prev => ({
      ...prev,
      status: 'Connected',
      currentNetwork: manualNetwork,
      manualNetwork: '',
      manualPassword: ''
    }));
    alert(`Successfully connected to ${manualNetwork}`);
  };

  // Render sound settings
  const renderSoundSettings = () => (
    <div className="sound-settings-container">
      <div className="sound-grid">
        <div className="left-column">
          <div className="sound-section">
            <div className="sound-header">
              <h3><i className="fas fa-hand-pointer"></i> Button Sound</h3>
            </div>
            <div className="sound-content">
              <div className="volume-control">
                <i className="fas fa-volume-down" style={{color: '#4f46e5'}}></i>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={soundSettings.buttonVolume}
                  className="volume-slider"
                  onChange={(e) => updateSoundVolume('buttonVolume', parseInt(e.target.value))}
                />
                <span className="volume-value">{soundSettings.buttonVolume}%</span>
                <button onClick={() => testSound('button')} className="test-btn">
                  <i className="fas fa-play"></i>
                </button>
              </div>
            </div>
          </div>
          <div className="sound-section">
            <div className="sound-header">
              <h3><i className="fas fa-bell"></i> Notification</h3>
            </div>
            <div className="sound-content">
              <div className="volume-control">
                <i className="fas fa-volume-down" style={{color: '#4f46e5'}}></i>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={soundSettings.notificationVolume}
                  className="volume-slider"
                  onChange={(e) => updateSoundVolume('notificationVolume', parseInt(e.target.value))}
                />
                <span className="volume-value">{soundSettings.notificationVolume}%</span>
                <button onClick={() => testSound('notification')} className="test-btn">
                  <i className="fas fa-play"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="right-column">
          <div className="sound-section">
            <div className="sound-header">
              <h3><i className="fas fa-exclamation-triangle"></i> System Alerts</h3>
            </div>
            <div className="sound-content">
              <div className="volume-control">
                <i className="fas fa-volume-down" style={{color: '#4f46e5'}}></i>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={soundSettings.alertVolume}
                  className="volume-slider"
                  onChange={(e) => updateSoundVolume('alertVolume', parseInt(e.target.value))}
                />
                <span className="volume-value">{soundSettings.alertVolume}%</span>
                <button onClick={() => testSound('alert')} className="test-btn">
                  <i className="fas fa-play"></i>
                </button>
              </div>
            </div>
          </div>
          <div className="sound-section">
            <div className="sound-header">
              <h3><i className="fas fa-clock"></i> Timer Sounds</h3>
            </div>
            <div className="sound-content">
              <div className="volume-control">
                <i className="fas fa-volume-down" style={{color: '#4f46e5'}}></i>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={soundSettings.timerVolume}
                  className="volume-slider"
                  onChange={(e) => updateSoundVolume('timerVolume', parseInt(e.target.value))}
                />
                <span className="volume-value">{soundSettings.timerVolume}%</span>
                <button onClick={() => testSound('timer')} className="test-btn">
                  <i className="fas fa-play"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button className="reset-btn" onClick={resetToDefaults}>
        <i className="fas fa-undo"></i> Reset to Default Settings
      </button>
    </div>
  );

  // Render WiFi settings
  const renderWifiSettings = () => (
    <div className="wifi-grid">
      <div className="wifi-section status-section">
        <h3 className="section-title">Connection Status</h3>
        <div className="status-display">
          <i className={`fas fa-wifi wifi-status-icon ${wifiSettings.status === 'Connected' ? 'text-green-600' : 'text-yellow-600'}`}></i>
          <div className="status-info">
            <div className="status-text">{wifiSettings.status}</div>
            <div className="network-name">{wifiSettings.currentNetwork}</div>
            <div className="signal-info">Signal: {wifiSettings.signalStrength}</div>
          </div>
        </div>
      </div>
      <div className="wifi-section networks-section">
        <h3 className="section-title">Available Networks</h3>
        <div className="networks-container">
          <button className="scan-button" onClick={scanNetworks}>
            <i className="fas fa-sync-alt"></i> Scan
          </button>
          <div className="networks-list">
            {wifiSettings.networks.map((network, index) => (
              <div key={index} className={`network-item ${network.connected ? 'connected' : ''}`} onClick={() => !network.connected && connectToNetwork(network)}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '5px'}}>
                    <span style={{fontWeight: 'bold', fontSize: '11px'}}>{network.name}</span>
                    {network.secured && <i className="fas fa-lock"></i>}
                    {network.connected && <span className="connected-badge">●</span>}
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', gap: '5px'}}>
                    <span style={{fontSize: '10px'}}>{network.signal}%</span>
                    <div className="signal-bars">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="signal-bar" style={{opacity: i < Math.ceil(network.signal / 25) ? '1' : '0.3'}}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="wifi-section manual-section">
        <h3 className="section-title">Manual Setup</h3>
        <form className="manual-form" onSubmit={handleManualConnect}>
          <div className="input-group">
            <label htmlFor="network-name">Network Name</label>
            <input
              type="text"
              id="network-name"
              name="network-name"
              placeholder="Enter SSID"
              value={wifiSettings.manualNetwork}
              onChange={(e) => setWifiSettings(prev => ({ ...prev, manualNetwork: e.target.value }))}
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className="password-input">
              <input
                type={wifiSettings.passwordVisible ? 'text' : 'password'}
                id="password"
                name="password"
                placeholder="Enter password"
                value={wifiSettings.manualPassword}
                onChange={(e) => setWifiSettings(prev => ({ ...prev, manualPassword: e.target.value }))}
              />
              <button type="button" onClick={togglePasswordVisibility} className="password-toggle">
                <i className={`fas fa-eye${wifiSettings.passwordVisible ? '-slash' : ''}`}></i>
              </button>
            </div>
          </div>
          <button type="submit" className="connect-button">Connect</button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <div className="animated-background"></div>
      <div className={`app-container ${settingsOpen ? 'settings-active' : ''}`}>
        <header className="header">
          <div className="logo-section">
            <img
              src="AgriFlo logo.jpg"
              alt="AgriFlow WaterWise System logo"
              className="logo"
            />
            <span className="app-title">AgriFlow WaterWise System</span>
          </div>
          <i className="fas fa-bars menu-icon" onClick={toggleMenu}></i>
        </header>

        <main className="content">
          <div className="main-content-wrapper">
            <div className="left-content">
              <div className="metric-cards-container">
                <div className="metric-card">
                  <div className="metric-title">Temperature</div>
                  <div className="metric-value">
                    <span style={{color: temp > 28 ? '#dc3545' : temp > 24 ? '#ffc107' : '#28a745'}}>{temp}</span>
                    <span className="metric-unit">°C</span>
                  </div>
                </div>
                <div className="metric-card">
                  <div className="metric-title">Water Level</div>
                  <div className="metric-value">
                    <span style={{color: water < 65 ? '#ffc107' : water < 80 ? '#007bff' : '#28a745'}}>{water}</span>
                    <span className="metric-unit">%</span>
                  </div>
                </div>
              </div>

              <div className="mode-switch">
                <button className="mode-button" onClick={toggleMode}>Mode: {modeLabels[currentMode]}</button>
                <div className="status-display">
                  {statusMessages[currentMode]}
                </div>
              </div>
            </div>
            <div className="right-content" style={{display: settingsOpen ? 'block' : 'none'}}>
              <div className="settings-header">
                <button className="close-settings-btn" onClick={closeSettings}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="settings-content">
                {settingsType === 'sound' && renderSoundSettings()}
                {settingsType === 'wifi' && renderWifiSettings()}
              </div>
            </div>
          </div>
        </main>

        <nav className="bottom-nav">
          <div className="nav-item" onClick={() => navigateTo('schedule')}>
            <i className="fas fa-calendar nav-icon"></i>
            <div className="nav-label">Schedule</div>
          </div>
          <div className="nav-item add-item-container" onClick={addItem}>
            <div className="add-button-card">
              <i className="fas fa-plus nav-icon"></i>
            </div>
          </div>
          <div className="nav-item" onClick={() => navigateTo('timer')}>
            <i className="fas fa-clock nav-icon"></i>
            <div className="nav-label">Timer</div>
          </div>
        </nav>
      </div>

      <div className="overlay" style={{display: menuOpen ? 'block' : 'none'}} onClick={closeMenu}></div>
      <div className={`slide-menu ${menuOpen ? 'open' : ''}`}>
        <div className="menu-header">
          <div className="menu-title">Menu</div>
          <i className="fas fa-times close-icon" onClick={closeMenu}></i>
        </div>
        <div className="menu-content">
          <div className="menu-item" onClick={() => navigateTo('logout')}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </div>

          <div className="settings-section">
            <div className="settings-header" onClick={toggleSettingsDropdown}>
              <i className="fas fa-cog"></i>
              <span>Settings</span>
              <i className={`fas fa-chevron-down settings-arrow ${settingsDropdownOpen ? 'rotated' : ''}`}></i>
            </div>
            <div className={`settings-dropdown ${settingsDropdownOpen ? 'active' : ''}`}>
              <div className="settings-item" onClick={() => navigateTo('device-wifi')}>
                <i className="fas fa-wifi"></i>
                <span>WiFi Settings</span>
              </div>
              <div className="settings-item" onClick={() => navigateTo('sounds')}>
                <i className="fas fa-volume-up"></i>
                <span>Sound Settings</span>
              </div>
            </div>
          </div>

          <div className="menu-item" onClick={() => navigateTo('privacy-policy')}>
            <i className="fas fa-file-contract"></i> Privacy Policy
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
