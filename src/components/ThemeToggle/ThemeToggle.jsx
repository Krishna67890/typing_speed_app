// ThemeToggle.jsx
import React, { useState, useEffect } from 'react';
import './ThemeToggle.css';

const ThemeToggle = ({ 
  themes = ['light', 'dark', 'contrast', 'terminal'], 
  defaultTheme = 'light',
  translations = {},
  onThemeChange = () => {}
}) => {
  const [currentTheme, setCurrentTheme] = useState(defaultTheme);
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Default translations
  const defaultTranslations = {
    light: 'Light',
    dark: 'Dark',
    contrast: 'High Contrast',
    terminal: 'Terminal',
    theme: 'Theme',
    selectTheme: 'Select theme',
    ...translations
  };

  // Set theme on initial load
  useEffect(() => {
    const savedTheme = localStorage.getItem('typingAppTheme');
    if (savedTheme && themes.includes(savedTheme)) {
      setCurrentTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      document.documentElement.setAttribute('data-theme', defaultTheme);
    }
  }, [defaultTheme, themes]);

  // Handle theme change
  const handleThemeChange = (theme) => {
    setCurrentTheme(theme);
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('typingAppTheme', theme);
    setIsExpanded(false);
    onThemeChange(theme);
  };

  // Toggle dropdown visibility
  const toggleDropdown = () => {
    setIsExpanded(!isExpanded);
  };

  // Render theme options
  const renderThemeOptions = () => {
    return themes.map((theme) => (
      <li key={theme} className="theme-option">
        <button
          className={`theme-button ${theme} ${currentTheme === theme ? 'active' : ''}`}
          onClick={() => handleThemeChange(theme)}
          aria-label={defaultTranslations[theme] || theme}
          aria-pressed={currentTheme === theme}
        >
          <span className="theme-indicator"></span>
          <span className="theme-name">{defaultTranslations[theme] || theme}</span>
        </button>
      </li>
    ));
  };

  return (
    <div className="theme-toggle-container">
      <div className={`theme-selector ${isExpanded ? 'expanded' : ''}`}>
        <button
          className="theme-selector-toggle"
          onClick={toggleDropdown}
          aria-haspopup="true"
          aria-expanded={isExpanded}
          aria-label={defaultTranslations.selectTheme}
        >
          <span className="current-theme-indicator">
            <span className={`theme-icon ${currentTheme}`}></span>
            <span className="theme-label">{defaultTranslations.theme}</span>
          </span>
          <span className="dropdown-arrow">▼</span>
        </button>
        
        <div className="theme-dropdown">
          <ul className="theme-list">
            {renderThemeOptions()}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ThemeToggle;