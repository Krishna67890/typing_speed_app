// ThemeContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import './ThemeContext.css';

// Create context
const ThemeContext = createContext();

// Default themes
const defaultThemes = {
  light: {
    name: 'Light',
    colors: {
      primary: '#4a6cf7',
      secondary: '#6e8efb',
      accent: '#a777e3',
      background: '#f8f9fa',
      surface: '#ffffff',
      text: '#212529',
      textSecondary: '#6c757d',
      border: '#dee2e6',
      error: '#dc3545',
      success: '#28a745',
      warning: '#ffc107',
      info: '#17a2b8'
    },
    typography: {
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      fontSize: '16px',
      fontWeight: '400',
      lineHeight: '1.6'
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    },
    borderRadius: {
      sm: '0.25rem',
      md: '0.5rem',
      lg: '0.75rem',
      xl: '1rem'
    },
    shadows: {
      sm: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
      md: '0 3px 6px rgba(0,0,0,0.15), 0 2px 4px rgba(0,0,0,0.12)',
      lg: '0 10px 20px rgba(0,0,0,0.15), 0 3px 6px rgba(0,0,0,0.10)'
    }
  },
  dark: {
    name: 'Dark',
    colors: {
      primary: '#5e72e4',
      secondary: '#7795f8',
      accent: '#b76ff3',
      background: '#121212',
      surface: '#1e1e1e',
      text: '#e9ecef',
      textSecondary: '#adb5bd',
      border: '#495057',
      error: '#e55353',
      success: '#2dce89',
      warning: '#fb6340',
      info: '#11cdef'
    },
    typography: {
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      fontSize: '16px',
      fontWeight: '400',
      lineHeight: '1.6'
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    },
    borderRadius: {
      sm: '0.25rem',
      md: '0.5rem',
      lg: '0.75rem',
      xl: '1rem'
    },
    shadows: {
      sm: '0 1px 3px rgba(0,0,0,0.24), 0 1px 2px rgba(0,0,0,0.32)',
      md: '0 3px 6px rgba(0,0,0,0.30), 0 2px 4px rgba(0,0,0,0.28)',
      lg: '0 10px 20px rgba(0,0,0,0.30), 0 3px 6px rgba(0,0,0,0.25)'
    }
  },
  terminal: {
    name: 'Terminal',
    colors: {
      primary: '#00ff00',
      secondary: '#00cc00',
      accent: '#009900',
      background: '#1a1a1a',
      surface: '#000000',
      text: '#00ff00',
      textSecondary: '#008800',
      border: '#00ff00',
      error: '#ff5555',
      success: '#00ff00',
      warning: '#ffff00',
      info: '#00ffff'
    },
    typography: {
      fontFamily: "'Courier New', monospace",
      fontSize: '16px',
      fontWeight: '400',
      lineHeight: '1.4'
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    },
    borderRadius: {
      sm: '0',
      md: '0',
      lg: '0',
      xl: '0'
    },
    shadows: {
      sm: '0 0 5px rgba(0,255,0,0.3)',
      md: '0 0 10px rgba(0,255,0,0.4)',
      lg: '0 0 15px rgba(0,255,0,0.5)'
    }
  },
  contrast: {
    name: 'High Contrast',
    colors: {
      primary: '#ffffff',
      secondary: '#cccccc',
      accent: '#ffff00',
      background: '#000000',
      surface: '#111111',
      text: '#ffffff',
      textSecondary: '#cccccc',
      border: '#ffffff',
      error: '#ff0000',
      success: '#00ff00',
      warning: '#ffff00',
      info: '#00ffff'
    },
    typography: {
      fontFamily: "'Arial', sans-serif",
      fontSize: '18px',
      fontWeight: '700',
      lineHeight: '1.8'
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    },
    borderRadius: {
      sm: '0',
      md: '0',
      lg: '0',
      xl: '0'
    },
    shadows: {
      sm: '0 0 5px rgba(255,255,255,0.5)',
      md: '0 0 10px rgba(255,255,255,0.6)',
      lg: '0 0 15px rgba(255,255,255,0.7)'
    }
  }
};

// Theme Provider component
export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('light');
  const [customThemes, setCustomThemes] = useState({});
  const [isThemeEditorOpen, setIsThemeEditorOpen] = useState(false);
  const [themeInProgress, setThemeInProgress] = useState(null);

  // Load saved themes from localStorage
  useEffect(() => {
    const savedThemes = localStorage.getItem('typingAppThemes');
    const savedTheme = localStorage.getItem('typingAppTheme');
    
    if (savedThemes) {
      try {
        setCustomThemes(JSON.parse(savedThemes));
      } catch (e) {
        console.error('Failed to parse saved themes:', e);
      }
    }
    
    if (savedTheme && (savedTheme in defaultThemes || savedTheme in JSON.parse(savedThemes || '{}'))) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  // Save themes to localStorage when they change
  useEffect(() => {
    if (Object.keys(customThemes).length > 0) {
      localStorage.setItem('typingAppThemes', JSON.stringify(customThemes));
    }
  }, [customThemes]);

  // Apply theme to document
  useEffect(() => {
    const theme = getAllThemes()[currentTheme];
    if (!theme) return;

    // Apply CSS variables
    const root = document.documentElement;
    
    // Apply color variables
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    
    // Apply typography variables
    Object.entries(theme.typography).forEach(([key, value]) => {
      root.style.setProperty(`--font-${key}`, value);
    });
    
    // Apply spacing variables
    Object.entries(theme.spacing).forEach(([key, value]) => {
      root.style.setProperty(`--spacing-${key}`, value);
    });
    
    // Apply border radius variables
    Object.entries(theme.borderRadius).forEach(([key, value]) => {
      root.style.setProperty(`--radius-${key}`, value);
    });
    
    // Apply shadow variables
    Object.entries(theme.shadows).forEach(([key, value]) => {
      root.style.setProperty(`--shadow-${key}`, value);
    });

    // Save current theme preference
    localStorage.setItem('typingAppTheme', currentTheme);
  }, [currentTheme, customThemes]);

  // Get all available themes (default + custom)
  const getAllThemes = () => {
    return { ...defaultThemes, ...customThemes };
  };

  // Create a new custom theme
  const createCustomTheme = (name, baseTheme = 'light') => {
    const newThemeId = `custom-${Date.now()}`;
    const base = getAllThemes()[baseTheme];
    
    const newTheme = {
      ...base,
      name: name,
      isCustom: true
    };
    
    setCustomThemes(prev => ({
      ...prev,
      [newThemeId]: newTheme
    }));
    
    return newThemeId;
  };

  // Update a custom theme
  const updateCustomTheme = (themeId, updates) => {
    if (!customThemes[themeId]) return;
    
    setCustomThemes(prev => ({
      ...prev,
      [themeId]: {
        ...prev[themeId],
        ...updates
      }
    }));
  };

  // Delete a custom theme
  const deleteCustomTheme = (themeId) => {
    if (!customThemes[themeId]) return;
    
    setCustomThemes(prev => {
      const newThemes = { ...prev };
      delete newThemes[themeId];
      return newThemes;
    });
    
    // If the deleted theme was active, switch to light theme
    if (currentTheme === themeId) {
      setCurrentTheme('light');
    }
  };

  // Start editing a theme
  const startEditingTheme = (themeId = null) => {
    if (themeId) {
      setThemeInProgress({ ...getAllThemes()[themeId], id: themeId });
    } else {
      // Create a new theme based on current theme
      const current = getAllThemes()[currentTheme];
      setThemeInProgress({
        ...current,
        id: null,
        name: `New ${current.name} Theme`
      });
    }
    setIsThemeEditorOpen(true);
  };

  // Save the theme being edited
  const saveThemeInProgress = () => {
    if (!themeInProgress) return;
    
    const { id, ...themeData } = themeInProgress;
    
    if (id && customThemes[id]) {
      // Update existing custom theme
      updateCustomTheme(id, themeData);
    } else {
      // Create new custom theme
      const newId = createCustomTheme(themeData.name, currentTheme);
      updateCustomTheme(newId, themeData);
    }
    
    setIsThemeEditorOpen(false);
    setThemeInProgress(null);
  };

  // Value provided by context
  const value = {
    currentTheme: currentTheme,
    theme: getAllThemes()[currentTheme],
    allThemes: getAllThemes(),
    setTheme: setCurrentTheme,
    createCustomTheme,
    updateCustomTheme,
    deleteCustomTheme,
    isThemeEditorOpen,
    setIsThemeEditorOpen,
    startEditingTheme,
    themeInProgress,
    setThemeInProgress,
    saveThemeInProgress
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
      {isThemeEditorOpen && <ThemeEditor />}
    </ThemeContext.Provider>
  );
};

// Theme Editor Component
const ThemeEditor = () => {
  const {
    themeInProgress,
    setThemeInProgress,
    saveThemeInProgress,
    setIsThemeEditorOpen
  } = useContext(ThemeContext);

  if (!themeInProgress) return null;

  const updateColor = (colorKey, value) => {
    setThemeInProgress(prev => ({
      ...prev,
      colors: {
        ...prev.colors,
        [colorKey]: value
      }
    }));
  };

  const updateTypography = (typographyKey, value) => {
    setThemeInProgress(prev => ({
      ...prev,
      typography: {
        ...prev.typography,
        [typographyKey]: value
      }
    }));
  };

  return (
    <div className="theme-editor-overlay">
      <div className="theme-editor">
        <div className="theme-editor-header">
          <h2>Theme Editor: {themeInProgress.name}</h2>
          <button 
            className="close-editor"
            onClick={() => setIsThemeEditorOpen(false)}
          >
            ×
          </button>
        </div>
        
        <div className="theme-editor-content">
          <div className="editor-section">
            <h3>Colors</h3>
            <div className="color-grid">
              {Object.entries(themeInProgress.colors).map(([key, value]) => (
                <div key={key} className="color-input">
                  <label>{key}</label>
                  <div className="color-input-group">
                    <input
                      type="color"
                      value={value}
                      onChange={e => updateColor(key, e.target.value)}
                    />
                    <input
                      type="text"
                      value={value}
                      onChange={e => updateColor(key, e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="editor-section">
            <h3>Typography</h3>
            <div className="typography-grid">
              <div className="typography-input">
                <label>Font Family</label>
                <select
                  value={themeInProgress.typography.fontFamily}
                  onChange={e => updateTypography('fontFamily', e.target.value)}
                >
                  <option value="'Inter', 'Segoe UI', sans-serif">Inter</option>
                  <option value="'Roboto', sans-serif">Roboto</option>
                  <option value="'Open Sans', sans-serif">Open Sans</option>
                  <option value="'Courier New', monospace">Courier New</option>
                  <option value="'Arial', sans-serif">Arial</option>
                  <option value="'Georgia', serif">Georgia</option>
                </select>
              </div>
              
              <div className="typography-input">
                <label>Font Size</label>
                <input
                  type="text"
                  value={themeInProgress.typography.fontSize}
                  onChange={e => updateTypography('fontSize', e.target.value)}
                />
              </div>
              
              <div className="typography-input">
                <label>Font Weight</label>
                <select
                  value={themeInProgress.typography.fontWeight}
                  onChange={e => updateTypography('fontWeight', e.target.value)}
                >
                  <option value="300">Light (300)</option>
                  <option value="400">Normal (400)</option>
                  <option value="500">Medium (500)</option>
                  <option value="600">Semi Bold (600)</option>
                  <option value="700">Bold (700)</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="editor-section">
            <h3>Theme Name</h3>
            <input
              type="text"
              value={themeInProgress.name}
              onChange={e => setThemeInProgress(prev => ({
                ...prev,
                name: e.target.value
              }))}
              className="theme-name-input"
            />
          </div>
        </div>
        
        <div className="theme-editor-actions">
          <button 
            className="btn-secondary"
            onClick={() => setIsThemeEditorOpen(false)}
          >
            Cancel
          </button>
          <button 
            className="btn-primary"
            onClick={saveThemeInProgress}
          >
            Save Theme
          </button>
        </div>
      </div>
    </div>
  );
};

// Custom hook to use the theme context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;