import React, { useState } from 'react';
import './TestSettings.css';

const TestSettings = ({
  timeLimit,
  setTimeLimit,
  wordCount,
  setWordCount,
  difficulty,
  setDifficulty,
  includePunctuation,
  setIncludePunctuation,
  includeNumbers,
  setIncludeNumbers,
  onStartTest
}) => {
  const [activeMode, setActiveMode] = useState('time'); // 'time' or 'words'

  const timeOptions = [15, 30, 60, 120, 180, 300];
  const wordOptions = [10, 25, 50, 100, 200, 500];

  const difficultyLevels = [
    { value: 'easy', label: 'Easy', description: 'Simple words and short sentences' },
    { value: 'medium', label: 'Medium', description: 'Common vocabulary and moderate complexity' },
    { value: 'hard', label: 'Hard', description: 'Complex sentences and advanced vocabulary' },
    { value: 'mixed', label: 'Mixed', description: 'Variety of difficulty levels' }
  ];

  const handleTimeChange = (time) => {
    setTimeLimit(time);
  };

  const handleWordCountChange = (count) => {
    setWordCount(count);
  };

  const handleDifficultyChange = (level) => {
    setDifficulty(level);
  };

  const getDifficultyIcon = (level) => {
    switch (level) {
      case 'easy': return '🌱';
      case 'medium': return '🌿';
      case 'hard': return '🌳';
      case 'mixed': return '🌍';
      default: return '📝';
    }
  };

  return (
    <div className="test-settings">
      <div className="settings-header">
        <h2>Test Configuration</h2>
        <p>Customize your typing test experience</p>
      </div>

      <div className="settings-content">
        {/* Mode Selection */}
        <div className="settings-section">
          <h3 className="section-title">Test Mode</h3>
          <div className="mode-selection">
            <div className="mode-options">
              <button
                className={`mode-option ${activeMode === 'time' ? 'active' : ''}`}
                onClick={() => setActiveMode('time')}
              >
                <span className="mode-icon">⏱️</span>
                <span className="mode-label">Time Limit</span>
                <span className="mode-description">Type as much as you can in a fixed time</span>
              </button>
              
              <button
                className={`mode-option ${activeMode === 'words' ? 'active' : ''}`}
                onClick={() => setActiveMode('words')}
              >
                <span className="mode-icon">📝</span>
                <span className="mode-label">Word Count</span>
                <span className="mode-description">Complete a fixed number of words</span>
              </button>
            </div>
          </div>
        </div>

        {/* Time/Word Settings */}
        <div className="settings-section">
          <h3 className="section-title">
            {activeMode === 'time' ? 'Time Duration' : 'Word Count'}
          </h3>
          
          {activeMode === 'time' ? (
            <div className="time-settings">
              <div className="quick-options">
                {timeOptions.map(time => (
                  <button
                    key={time}
                    className={`quick-option ${timeLimit === time ? 'active' : ''}`}
                    onClick={() => handleTimeChange(time)}
                  >
                    {time}s
                  </button>
                ))}
              </div>
              
              <div className="slider-container">
                <input
                  type="range"
                  min="10"
                  max="600"
                  step="5"
                  value={timeLimit}
                  onChange={(e) => handleTimeChange(parseInt(e.target.value))}
                  className="time-slider"
                />
                <div className="slider-labels">
                  <span>10s</span>
                  <span className="current-value">{timeLimit} seconds</span>
                  <span>10m</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="word-settings">
              <div className="quick-options">
                {wordOptions.map(count => (
                  <button
                    key={count}
                    className={`quick-option ${wordCount === count ? 'active' : ''}`}
                    onClick={() => handleWordCountChange(count)}
                  >
                    {count} words
                  </button>
                ))}
              </div>
              
              <div className="slider-container">
                <input
                  type="range"
                  min="10"
                  max="1000"
                  step="10"
                  value={wordCount}
                  onChange={(e) => handleWordCountChange(parseInt(e.target.value))}
                  className="word-slider"
                />
                <div className="slider-labels">
                  <span>10</span>
                  <span className="current-value">{wordCount} words</span>
                  <span>1000</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Difficulty Settings */}
        <div className="settings-section">
          <h3 className="section-title">Difficulty Level</h3>
          <div className="difficulty-options">
            {difficultyLevels.map(level => (
              <div
                key={level.value}
                className={`difficulty-option ${difficulty === level.value ? 'active' : ''}`}
                onClick={() => handleDifficultyChange(level.value)}
              >
                <span className="difficulty-icon">{getDifficultyIcon(level.value)}</span>
                <div className="difficulty-info">
                  <span className="difficulty-label">{level.label}</span>
                  <span className="difficulty-description">{level.description}</span>
                </div>
                <div className="selection-indicator">
                  {difficulty === level.value && <div className="indicator-dot"></div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Options */}
        <div className="settings-section">
          <h3 className="section-title">Text Options</h3>
          <div className="additional-options">
            <label className="option-checkbox">
              <input
                type="checkbox"
                checked={includePunctuation}
                onChange={(e) => setIncludePunctuation(e.target.checked)}
                className="checkbox-input"
              />
              <span className="checkmark"></span>
              <div className="option-content">
                <span className="option-label">Include Punctuation</span>
                <span className="option-description">Practice with commas, periods, and other symbols</span>
              </div>
            </label>

            <label className="option-checkbox">
              <input
                type="checkbox"
                checked={includeNumbers}
                onChange={(e) => setIncludeNumbers(e.target.checked)}
                className="checkbox-input"
              />
              <span className="checkmark"></span>
              <div className="option-content">
                <span className="option-label">Include Numbers</span>
                <span className="option-description">Practice typing numbers and numerical data</span>
              </div>
            </label>
          </div>
        </div>

        {/* Test Preview */}
        <div className="settings-section">
          <h3 className="section-title">Test Preview</h3>
          <div className="test-preview">
            <div className="preview-item">
              <span className="preview-label">Mode:</span>
              <span className="preview-value">{activeMode === 'time' ? `${timeLimit} seconds` : `${wordCount} words`}</span>
            </div>
            <div className="preview-item">
              <span className="preview-label">Difficulty:</span>
              <span className="preview-value">{difficultyLevels.find(l => l.value === difficulty)?.label}</span>
            </div>
            <div className="preview-item">
              <span className="preview-label">Options:</span>
              <span className="preview-value">
                {includePunctuation && 'Punctuation '}
                {includeNumbers && 'Numbers '}
                {!includePunctuation && !includeNumbers && 'None'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Start Test Button */}
      <div className="settings-actions">
        <button onClick={onStartTest} className="start-test-btn">
          <span className="btn-icon">🚀</span>
          Start Typing Test
          <span className="btn-subtext">Press Enter to start quickly</span>
        </button>
      </div>
    </div>
  );
};

export default TestSettings;