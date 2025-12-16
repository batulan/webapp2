import React, { useState, useEffect } from 'react';

type Mode = 'off' | 'on' | 'automatic';

interface Metrics {
  temperature: number;
  water: number;
}

const Main: React.FC = () => {
  const [currentMode, setCurrentMode] = useState<Mode>('off');
  const [metrics, setMetrics] = useState<Metrics>({ temperature: 0, water: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const modes: Mode[] = ['off', 'on', 'automatic'];
  const modeLabels: Record<Mode, string> = { 
    off: 'Off', 
    on: 'On', 
    automatic: 'Automatic' 
  };
  const statusMessages: Record<Mode, string> = {
    off: 'System is currently off',
    on: 'System is turned on',
    automatic: 'System is in automatic mode',
  };

  // Update metrics function
  const updateMetrics = () => {
    let temp: number, water: number;
    if (currentMode === 'off') {
      temp = 0;
      water = 0;
    } else {
      temp = Math.floor(Math.random() * 11) + 20;
      water = Math.floor(Math.random() * 41) + 50;
    }
    setMetrics({ temperature: temp, water });
  };

  // Mode toggle function
  const toggleMode = () => {
    const currentIndex = modes.indexOf(currentMode);
    const newMode = modes[(currentIndex + 1) % modes.length];
    setCurrentMode(newMode);
  };

  // Menu functions
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Navigation function
  const navigateTo = (section: string) => {
    closeMenu();
    if (section === 'schedule') {
      window.location.href = 'schedule.html';
    } else if (section === 'timer') {
      window.location.href = 'timer.html';
    } else {
      alert(`Navigating to ${section}`);
    }
  };

  // Add item function
  const addItem = () => {
    alert('Add item button clicked!');
  };

  // Get temperature color
  const getTempColor = (temp: number): string => {
    return temp > 28 ? '#dc3545' : temp > 24 ? '#ffc107' : '#28a745';
  };

  // Get water color
  const getWaterColor = (water: number): string => {
    return water < 65 ? '#ffc107' : water < 80 ? '#007bff' : '#28a745';
  };

  // Update metrics every 5 seconds and when mode changes
  useEffect(() => {
    updateMetrics();
    const interval = setInterval(updateMetrics, 5000);
    return () => clearInterval(interval);
  }, [currentMode]);

  return (
    <div className="app-container">
      {/* Menu overlay */}
      {isMenuOpen && (
        <div 
          className="overlay" 
          onClick={closeMenu}
          style={{ display: 'block' }}
        />
      )}
      
      {/* Slide menu */}
      <div className={`slide-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="menu-header">
          <div className="menu-title">Menu</div>
          <i className="fas fa-times close-icon" onClick={closeMenu} aria-label="Close Menu"></i>
        </div>
        <div className="menu-content">
          <div className="menu-item" onClick={() => navigateTo('logout')}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </div>
          <div className="menu-item" onClick={() => navigateTo('device-wifi')}>
            <i className="fas fa-wifi"></i> Device WiFi
          </div>
          <div className="menu-item" onClick={() => navigateTo('sounds')}>
            <i className="fas fa-volume-up"></i> Sounds
          </div>
          <div className="menu-item" onClick={() => navigateTo('privacy-policy')}>
            <i className="fas fa-file-contract"></i> Privacy Policy
          </div>
        </div>
      </div>

      {/* Header */}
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

      {/* Main content */}
      <main className="content">
        <div className="metric-cards-container">
          <div className="metric-card">
            <div className="metric-title">Temperature</div>
            <div className="metric-value">
              <span style={{ color: getTempColor(metrics.temperature) }}>
                {metrics.temperature}
              </span>
              <span className="metric-unit">°C</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-title">Water Level</div>
            <div className="metric-value">
              <span style={{ color: getWaterColor(metrics.water) }}>
                {metrics.water}
              </span>
              <span className="metric-unit">%</span>
            </div>
          </div>
        </div>

        <div className="mode-switch">
          <button onClick={toggleMode} className="mode-button">
            Mode: {modeLabels[currentMode]}
          </button>
          <div className="status-display">
            <span>{statusMessages[currentMode]}</span>
          </div>
        </div>
      </main>

      {/* Bottom navigation */}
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
  );
};

export default Main;
