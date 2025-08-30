// src/components/Settings/Settings.jsx
import React, { useState, useEffect } from 'react';
import './Settings.css';

const Settings = ({ 
  isOpen, 
  onClose, 
  settings, 
  onSettingsChange 
}) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [activeTab, setActiveTab] = useState('typing');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Update local settings when props change
  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleSettingChange = (key, value) => {
    const updatedSettings = { ...localSettings, [key]: value };
    setLocalSettings(updatedSettings);
  };

  const handleSave = () => {
    onSettingsChange(localSettings);
    onClose();
  };

  const handleReset = () => {
    const defaultSettings = {
      timeLimit: 60,
      wordCount: 50,
      difficulty: 'medium',
      theme: 'dark',
      soundEnabled: true,
      showLiveStats: true,
      punctuation: false,
      numbers: false,
      cursorStyle: 'block',
      fontSize: 18,
      fontFamily: 'monospace',
      keyboardLayout: 'qwerty',
      vibrationFeedback: false,
      colorBlindMode: false,
      highContrast: false
    };
    setLocalSettings(defaultSettings);
    setShowResetConfirm(false);
  };

  const handleCancel = () => {
    setLocalSettings(settings);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-container" onClick={e => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="settings-body">
          <div className="settings-tabs">
            <button 
              className={`tab ${activeTab === 'typing' ? 'active' : ''}`}
              onClick={() => setActiveTab('typing')}
            >
              <i className="icon-keyboard"></i>
              Typing
            </button>
            <button 
              className={`tab ${activeTab === 'appearance' ? 'active' : ''}`}
              onClick={() => setActiveTab('appearance')}
            >
              <i className="icon-paint"></i>
              Appearance
            </button>
            <button 
              className={`tab ${activeTab === 'accessibility' ? 'active' : ''}`}
              onClick={() => setActiveTab('accessibility')}
            >
              <i className="icon-accessibility"></i>
              Accessibility
            </button>
          </div>

          <div className="settings-content">
            {activeTab === 'typing' && (
              <div className="tab-content">
                <div className="setting-group">
                  <h3>Test Configuration</h3>
                  
                  <div className="setting-item">
                    <label>Time Limit (seconds)</label>
                    <div className="slider-container">
                      <input 
                        type="range" 
                        min="15" 
                        max="300" 
                        step="15"
                        value={localSettings.timeLimit}
                        onChange={e => handleSettingChange('timeLimit', parseInt(e.target.value))}
                      />
                      <span className="slider-value">{localSettings.timeLimit}s</span>
                    </div>
                  </div>

                  <div className="setting-item">
                    <label>Word Count</label>
                    <div className="slider-container">
                      <input 
                        type="range" 
                        min="10" 
                        max="200" 
                        step="10"
                        value={localSettings.wordCount}
                        onChange={e => handleSettingChange('wordCount', parseInt(e.target.value))}
                      />
                      <span className="slider-value">{localSettings.wordCount} words</span>
                    </div>
                  </div>

                  <div className="setting-item">
                    <label>Difficulty Level</label>
                    <div className="button-group">
                      {['easy', 'medium', 'hard', 'expert'].map(level => (
                        <button
                          key={level}
                          className={localSettings.difficulty === level ? 'active' : ''}
                          onClick={() => handleSettingChange('difficulty', level)}
                        >
                          {level.charAt(0).toUpperCase() + level.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="setting-item">
                    <label>Keyboard Layout</label>
                    <select 
                      value={localSettings.keyboardLayout}
                      onChange={e => handleSettingChange('keyboardLayout', e.target.value)}
                    >
                      <option value="qwerty">QWERTY</option>
                      <option value="azerty">AZERTY</option>
                      <option value="qwertz">QWERTZ</option>
                      <option value="dvorak">Dvorak</option>
                      <option value="colemak">Colemak</option>
                    </select>
                  </div>
                </div>

                <div className="setting-group">
                  <h3>Content Options</h3>
                  
                  <div className="setting-item toggle-item">
                    <div className="toggle-label">
                      <span>Include Punctuation</span>
                      <p className="description">Add commas, periods, and other punctuation marks</p>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={localSettings.punctuation}
                        onChange={e => handleSettingChange('punctuation', e.target.checked)}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>

                  <div className="setting-item toggle-item">
                    <div className="toggle-label">
                      <span>Include Numbers</span>
                      <p className="description">Add numbers to the typing text</p>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={localSettings.numbers}
                        onChange={e => handleSettingChange('numbers', e.target.checked)}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="tab-content">
                <div className="setting-group">
                  <h3>Theme & Colors</h3>
                  
                  <div className="setting-item">
                    <label>Theme</label>
                    <div className="theme-options">
                      {[
                        { id: 'light', name: 'Light', colors: ['#f8f9fa', '#495057'] },
                        { id: 'dark', name: 'Dark', colors: ['#2d3436', '#dfe6e9'] },
                        { id: 'blue', name: 'Blue', colors: ['#2c3e50', '#ecf0f1'] },
                        { id: 'green', name: 'Green', colors: ['#1e5631', '#a4de02'] },
                        { id: 'purple', name: 'Purple', colors: ['#4a235a', '#d6cbd3'] },
                        { id: 'custom', name: 'Custom', colors: ['#', '#'] }
                      ].map(theme => (
                        <div 
                          key={theme.id}
                          className={`theme-option ${localSettings.theme === theme.id ? 'active' : ''}`}
                          onClick={() => handleSettingChange('theme', theme.id)}
                        >
                          <div className="theme-preview" style={{ 
                            background: theme.colors[0],
                            color: theme.colors[1]
                          }}>
                            Aa
                          </div>
                          <span>{theme.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="setting-item">
                    <label>Cursor Style</label>
                    <div className="button-group">
                      {['block', 'line', 'underline', 'animated'].map(style => (
                        <button
                          key={style}
                          className={localSettings.cursorStyle === style ? 'active' : ''}
                          onClick={() => handleSettingChange('cursorStyle', style)}
                        >
                          {style.charAt(0).toUpperCase() + style.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="setting-group">
                  <h3>Text Appearance</h3>
                  
                  <div className="setting-item">
                    <label>Font Size</label>
                    <div className="slider-container">
                      <input 
                        type="range" 
                        min="14" 
                        max="30" 
                        value={localSettings.fontSize}
                        onChange={e => handleSettingChange('fontSize', parseInt(e.target.value))}
                      />
                      <span className="slider-value">{localSettings.fontSize}px</span>
                    </div>
                  </div>

                  <div className="setting-item">
                    <label>Font Family</label>
                    <select 
                      value={localSettings.fontFamily}
                      onChange={e => handleSettingChange('fontFamily', e.target.value)}
                    >
                      <option value="monospace">Monospace</option>
                      <option value="sans-serif">Sans-serif</option>
                      <option value="serif">Serif</option>
                      <option value="courier">Courier New</option>
                      <option value="roboto">Roboto Mono</option>
                    </select>
                  </div>

                  <div className="setting-item toggle-item">
                    <div className="toggle-label">
                      <span>Show Live Statistics</span>
                      <p className="description">Display WPM and accuracy during typing</p>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={localSettings.showLiveStats}
                        onChange={e => handleSettingChange('showLiveStats', e.target.checked)}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'accessibility' && (
              <div className="tab-content">
                <div className="setting-group">
                  <h3>Audio & Feedback</h3>
                  
                  <div className="setting-item toggle-item">
                    <div className="toggle-label">
                      <span>Sound Effects</span>
                      <p className="description">Play sounds for correct/incorrect keystrokes</p>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={localSettings.soundEnabled}
                        onChange={e => handleSettingChange('soundEnabled', e.target.checked)}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>

                  <div className="setting-item toggle-item">
                    <div className="toggle-label">
                      <span>Vibration Feedback</span>
                      <p className="description">Vibrate on errors (mobile devices only)</p>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={localSettings.vibrationFeedback}
                        onChange={e => handleSettingChange('vibrationFeedback', e.target.checked)}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                </div>

                <div className="setting-group">
                  <h3>Accessibility Options</h3>
                  
                  <div className="setting-item toggle-item">
                    <div className="toggle-label">
                      <span>High Contrast Mode</span>
                      <p className="description">Increase contrast for better visibility</p>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={localSettings.highContrast}
                        onChange={e => handleSettingChange('highContrast', e.target.checked)}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>

                  <div className="setting-item toggle-item">
                    <div className="toggle-label">
                      <span>Color Blind Mode</span>
                      <p className="description">Use colorblind-friendly palette</p>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={localSettings.colorBlindMode}
                        onChange={e => handleSettingChange('colorBlindMode', e.target.checked)}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <label>Typing Assistance</label>
                    <div className="button-group">
                      {['none', 'highlight', 'guideline', 'both'].map(assist => (
                        <button
                          key={assist}
                          className={localSettings.typingAssistance === assist ? 'active' : ''}
                          onClick={() => handleSettingChange('typingAssistance', assist)}
                        >
                          {assist.charAt(0).toUpperCase() + assist.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="settings-footer">
          <div className="danger-zone">
            <button 
              className="reset-btn"
              onClick={() => setShowResetConfirm(true)}
            >
              Reset to Defaults
            </button>
          </div>

          <div className="action-buttons">
            <button className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
            <button className="save-btn" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        </div>

        {showResetConfirm && (
          <div className="reset-confirm-modal">
            <div className="modal-content">
              <h3>Reset Settings?</h3>
              <p>This will restore all settings to their default values. This action cannot be undone.</p>
              <div className="modal-actions">
                <button 
                  className="cancel-btn"
                  onClick={() => setShowResetConfirm(false)}
                >
                  Cancel
                </button>
                <button 
                  className="confirm-btn"
                  onClick={handleReset}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;