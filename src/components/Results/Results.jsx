import React, { useState, useEffect } from 'react';
import './Results.css';

const Results = ({ 
  stats, 
  onRestart, 
  onNewTest,
  textSample = "", 
  userInput = "", 
  timeLimit = 60,
  showDetails = false 
}) => {
  const [expandedView, setExpandedView] = useState(showDetails);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('current');
  
  // Load history from localStorage on component mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('typingTestHistory');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Error parsing history:', e);
        setHistory([]);
      }
    }
  }, []);
  
  // Save current result to history when stats are available
  useEffect(() => {
    if (stats && stats.wpm > 0) {
      const newResult = {
        ...stats,
        date: new Date().toISOString(),
        textSample: textSample,
        userInput: userInput,
        timeLimit: timeLimit
      };
      
      const newHistory = [newResult, ...history.slice(0, 9)]; // Keep only last 10 results
      setHistory(newHistory);
      localStorage.setItem('typingTestHistory', JSON.stringify(newHistory));
    }
  }, [stats]);
  
  const handleShare = async () => {
    const shareData = {
      title: 'Typing Test Results',
      text: `I just typed at ${stats.wpm} WPM with ${stats.accuracy}% accuracy! Try to beat my score.`,
    };
    
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      console.log('Error sharing:', err);
    }
  };
  
  const calculateProgress = (current, target) => {
    return Math.min(100, (current / target) * 100);
  };
  
  const getPerformanceLabel = (wpm) => {
    if (wpm >= 80) return { label: 'Pro Typist', color: '#10b981', target: 100 };
    if (wpm >= 60) return { label: 'Advanced', color: '#3b82f6', target: 80 };
    if (wpm >= 40) return { label: 'Intermediate', color: '#f59e0b', target: 60 };
    if (wpm >= 20) return { label: 'Beginner', color: '#ef4444', target: 40 };
    return { label: 'Novice', color: '#6b7280', target: 20 };
  };
  
  const getAccuracyLevel = (accuracy) => {
    if (accuracy >= 98) return { label: 'Excellent', color: '#10b981', target: 100 };
    if (accuracy >= 95) return { label: 'Good', color: '#3b82f6', target: 98 };
    if (accuracy >= 90) return { label: 'Average', color: '#f59e0b', target: 95 };
    return { label: 'Needs Improvement', color: '#ef4444', target: 90 };
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  const renderCharAccuracy = () => {
    if (!stats || !stats.charStats) return null;
    
    // Convert to array and sort by accuracy (descending)
    const charStatsArray = Object.entries(stats.charStats)
      .sort(([, a], [, b]) => b.accuracy - a.accuracy);
    
    return charStatsArray.map(([char, data]) => (
      <div key={char} className="char-accuracy-item">
        <span className="char">{char === ' ' ? 'Space' : char}</span>
        <div className="char-accuracy-bar">
          <div 
            className="char-accuracy-fill" 
            style={{ 
              width: `${data.accuracy}%`,
              backgroundColor: data.accuracy >= 95 ? '#10b981' : 
                             data.accuracy >= 85 ? '#f59e0b' : '#ef4444'
            }}
          ></div>
        </div>
        <span className="char-accuracy-percent">{Math.round(data.accuracy)}%</span>
        <span className="char-count">({data.correct}/{data.total})</span>
      </div>
    ));
  };
  
  const renderTextComparison = () => {
    if (!textSample || !userInput) return null;
    
    return (
      <div className="text-comparison">
        <h4>Text Comparison</h4>
        <div className="comparison-container">
          {textSample.split('').map((char, index) => {
            const isCorrect = userInput.length > index && userInput[index] === char;
            const isError = userInput.length > index && userInput[index] !== char;
            const isExtra = index >= textSample.length && userInput.length > index;
            
            return (
              <span 
                key={index}
                className={`
                  char ${isCorrect ? 'correct' : ''} 
                  ${isError ? 'error' : ''}
                  ${userInput.length <= index ? 'not-typed' : ''}
                  ${isExtra ? 'extra' : ''}
                `}
              >
                {isExtra ? userInput[index] : char}
              </span>
            );
          })}
          {/* Show extra characters if user typed more than the sample */}
          {userInput.length > textSample.length &&
            userInput.slice(textSample.length).split('').map((char, index) => (
              <span 
                key={`extra-${index}`}
                className="char extra"
              >
                {char}
              </span>
            ))
          }
        </div>
        <div className="comparison-legend">
          <div className="legend-item">
            <span className="legend-color correct"></span>
            <span>Correct</span>
          </div>
          <div className="legend-item">
            <span className="legend-color error"></span>
            <span>Incorrect</span>
          </div>
          <div className="legend-item">
            <span className="legend-color extra"></span>
            <span>Extra</span>
          </div>
          <div className="legend-item">
            <span className="legend-color not-typed"></span>
            <span>Not typed</span>
          </div>
        </div>
      </div>
    );
  };
  
  const renderHistory = () => {
    if (history.length === 0) {
      return (
        <div className="no-history">
          <p>No previous tests yet. Complete a test to see your history here.</p>
        </div>
      );
    }
    
    return (
      <div className="history-grid">
        {history.map((test, index) => (
          <div key={index} className="history-card">
            <div className="history-card-header">
              <span className="history-date">{formatDate(test.date)}</span>
              <span className="history-wpm">{test.wpm} WPM</span>
            </div>
            <div className="history-stats">
              <div className="history-stat">
                <span className="history-stat-label">Accuracy</span>
                <span className="history-stat-value">{test.accuracy}%</span>
              </div>
              <div className="history-stat">
                <span className="history-stat-label">Time</span>
                <span className="history-stat-value">{test.time}s</span>
              </div>
              <div className="history-stat">
                <span className="history-stat-label">Errors</span>
                <span className="history-stat-value">{test.errors || 0}</span>
              </div>
            </div>
            <div className="history-performance">
              <span 
                className="performance-badge small"
                style={{ 
                  backgroundColor: getPerformanceLabel(test.wpm).color 
                }}
              >
                {getPerformanceLabel(test.wpm).label}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  };
  
  if (!stats) {
    return (
      <div className="results-container">
        <div className="no-results">
          <div className="no-results-icon">⌨️</div>
          <h2>Complete a test to see your results!</h2>
          <p>Take a typing test to measure your speed and accuracy.</p>
          <button onClick={onNewTest} className="btn-primary large">
            Start Typing Test
          </button>
          
          {history.length > 0 && (
            <div className="history-section">
              <h3>Your Previous Tests</h3>
              <div className="history-preview">
                {history.slice(0, 3).map((test, index) => (
                  <div key={index} className="history-preview-item">
                    <span className="preview-wpm">{test.wpm} WPM</span>
                    <span className="preview-accuracy">{test.accuracy}%</span>
                    <span className="preview-date">{formatDate(test.date)}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setActiveTab('history')} 
                className="btn-text"
              >
                View all history →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }
  
  const performance = getPerformanceLabel(stats.wpm);
  const accuracyLevel = getAccuracyLevel(stats.accuracy);

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>Typing Test Results</h2>
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'current' ? 'active' : ''}`}
            onClick={() => setActiveTab('current')}
          >
            Current Test
          </button>
          <button 
            className={`tab ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            History ({history.length})
          </button>
        </div>
      </div>
      
      {activeTab === 'current' ? (
        <>
          <div className="results-overview">
            <div className="main-stats">
              <div className="stat-card primary">
                <div className="stat-icon">⚡</div>
                <div className="stat-content">
                  <h3>Words Per Minute</h3>
                  <div className="stat-value">{stats.wpm}</div>
                  <div className="stat-subtext">{performance.label}</div>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ 
                          width: `${calculateProgress(stats.wpm, performance.target)}%`,
                          backgroundColor: performance.color
                        }}
                      ></div>
                    </div>
                    <div className="progress-labels">
                      <span>0</span>
                      <span>{performance.target} WPM</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">🎯</div>
                <div className="stat-content">
                  <h3>Accuracy</h3>
                  <div className="stat-value">{stats.accuracy}%</div>
                  <div className="stat-subtext">{accuracyLevel.label}</div>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ 
                          width: `${calculateProgress(stats.accuracy, accuracyLevel.target)}%`,
                          backgroundColor: accuracyLevel.color
                        }}
                      ></div>
                    </div>
                    <div className="progress-labels">
                      <span>0%</span>
                      <span>{accuracyLevel.target}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="secondary-stats">
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-label">Time Taken</span>
                  <span className="stat-value-sm">{stats.time}s</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Total Characters</span>
                  <span className="stat-value-sm">{stats.totalChars}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Correct Characters</span>
                  <span className="stat-value-sm">{stats.correctChars}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Errors</span>
                  <span className="stat-value-sm">{stats.incorrectChars || 0}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Raw WPM</span>
                  <span className="stat-value-sm">{stats.rawWpm || stats.wpm}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Consistency</span>
                  <span className="stat-value-sm">{stats.consistency || 'N/A'}%</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="details-section">
            <button 
              className="details-toggle"
              onClick={() => setExpandedView(!expandedView)}
            >
              {expandedView ? 'Hide Details' : 'Show Detailed Analysis'} 
              <span className={`toggle-arrow ${expandedView ? 'open' : ''}`}>▼</span>
            </button>
            
            {expandedView && (
              <div className="details-content">
                <div className="detail-columns">
                  <div className="detail-column">
                    <h4>Character Accuracy</h4>
                    <div className="char-accuracy-grid">
                      {renderCharAccuracy()}
                    </div>
                  </div>
                  
                  <div className="detail-column">
                    {renderTextComparison()}
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="action-buttons">
            <button onClick={onRestart} className="btn-primary">
              <span>Try Again</span>
            </button>
            <button onClick={onNewTest} className="btn-secondary">
              <span>New Test</span>
            </button>
            <button onClick={handleShare} className="btn-share">
              {copied ? '✓ Copied!' : 'Share Results'}
            </button>
          </div>
        </>
      ) : (
        <div className="history-tab">
          <div className="history-header">
            <h3>Your Typing Test History</h3>
            <button 
              onClick={() => {
                setHistory([]);
                localStorage.removeItem('typingTestHistory');
              }} 
              className="btn-text danger"
              disabled={history.length === 0}
            >
              Clear History
            </button>
          </div>
          
          {renderHistory()}
          
          <div className="action-buttons">
            <button onClick={() => setActiveTab('current')} className="btn-secondary">
              Back to Results
            </button>
            <button onClick={onNewTest} className="btn-primary">
              Start New Test
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;