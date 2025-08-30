// PracticeSettings.jsx
import React from 'react';
import './PracticeSettings.css';

const PracticeSettings = ({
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
  practiceMode,
  setPracticeMode,
  onStartTest
}) => {
  return (
    <div className="practice-settings">
      <h3>Practice Settings</h3>
      
      <div className="settings-group">
        <label className="settings-label">Practice Mode</label>
        <div className="mode-toggle">
          <button
            className={`mode-btn ${practiceMode === 'time' ? 'active' : ''}`}
            onClick={() => setPracticeMode('time')}
          >
            ⏱️ Time Limit
          </button>
          <button
            className={`mode-btn ${practiceMode === 'words' ? 'active' : ''}`}
            onClick={() => setPracticeMode('words')}
          >
            📝 Word Count
          </button>
        </div>
      </div>

      {practiceMode === 'time' ? (
        <div className="settings-group">
          <label className="settings-label">Time Limit (seconds)</label>
          <div className="time-options">
            {[15, 30, 60, 120, 300].map(time => (
              <button
                key={time}
                className={`time-option ${timeLimit === time ? 'active' : ''}`}
                onClick={() => setTimeLimit(time)}
              >
                {time}s
              </button>
            ))}
          </div>
          <div className="slider-container">
            <input
              type="range"
              min="15"
              max="300"
              step="15"
              value={timeLimit}
              onChange={(e) => setTimeLimit(parseInt(e.target.value))}
              className="time-slider"
            />
            <span className="slider-value">{timeLimit} seconds</span>
          </div>
        </div>
      ) : (
        <div className="settings-group">
          <label className="settings-label">Word Count</label>
          <div className="word-options">
            {[10, 25, 50, 100, 200].map(count => (
              <button
                key={count}
                className={`word-option ${wordCount === count ? 'active' : ''}`}
                onClick={() => setWordCount(count)}
              >
                {count} words
              </button>
            ))}
          </div>
          <div className="slider-container">
            <input
              type="range"
              min="10"
              max="200"
              step="10"
              value={wordCount}
              onChange={(e) => setWordCount(parseInt(e.target.value))}
              className="word-slider"
            />
            <span className="slider-value">{wordCount} words</span>
          </div>
        </div>
      )}

      <div className="settings-group">
        <label className="settings-label">Difficulty Level</label>
        <div className="difficulty-options">
          <button
            className={`difficulty-btn ${difficulty === 'easy' ? 'active' : ''}`}
            onClick={() => setDifficulty('easy')}
          >
            Easy
          </button>
          <button
            className={`difficulty-btn ${difficulty === 'medium' ? 'active' : ''}`}
            onClick={() => setDifficulty('medium')}
          >
            Medium
          </button>
          <button
            className={`difficulty-btn ${difficulty === 'hard' ? 'active' : ''}`}
            onClick={() => setDifficulty('hard')}
          >
            Hard
          </button>
        </div>
      </div>

      <div className="settings-group">
        <label className="settings-label">Text Options</label>
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={includePunctuation}
              onChange={(e) => setIncludePunctuation(e.target.checked)}
            />
            <span className="checkmark"></span>
            Include Punctuation
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
            />
            <span className="checkmark"></span>
            Include Numbers
          </label>
        </div>
      </div>

      <div className="settings-description">
        <h4>Difficulty Levels:</h4>
        <ul>
          <li><strong>Easy:</strong> Common words, simple sentences</li>
          <li><strong>Medium:</strong> Varied vocabulary, moderate complexity</li>
          <li><strong>Hard:</strong> Complex sentences, technical terms</li>
        </ul>
      </div>

      <button className="start-practice-btn" onClick={onStartTest}>
        Start Practice Session
      </button>
    </div>
  );
};

export default PracticeSettings;