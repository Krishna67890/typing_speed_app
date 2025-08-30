import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './TestResults.css';

const TestResults = ({ results, onRestartTest, onNewTest }) => {
  const navigate = useNavigate();
  const [animatedStats, setAnimatedStats] = useState({
    wpm: 0,
    accuracy: 0,
    correctChars: 0,
    errors: 0
  });
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Trigger confetti animation for good results
    if (results.wpm >= 40 || results.accuracy >= 95) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [results.wpm, results.accuracy]);

  useEffect(() => {
    // Animate stats counting up
    const animateStats = () => {
      const duration = 2000;
      const steps = 100;
      const stepDuration = duration / steps;

      Object.keys(animatedStats).forEach(key => {
        if (results[key] > 0) {
          let step = 0;
          const increment = results[key] / steps;
          
          const timer = setInterval(() => {
            step += 1;
            setAnimatedStats(prev => ({
              ...prev,
              [key]: Math.min(results[key], Math.round(increment * step))
            }));
            
            if (step >= steps) clearInterval(timer);
          }, stepDuration);
        }
      });
    };

    animateStats();
  }, [results]);

  const getPerformanceLevel = (wpm) => {
    if (wpm >= 80) return { level: 'Pro Typist', color: '#10b981', icon: '🚀', gradient: 'linear-gradient(135deg, #10b981, #059669)' };
    if (wpm >= 60) return { level: 'Advanced', color: '#3b82f6', icon: '🔥', gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)' };
    if (wpm >= 40) return { level: 'Intermediate', color: '#f59e0b', icon: '⭐', gradient: 'linear-gradient(135deg, #f59e0b, #d97706)' };
    if (wpm >= 20) return { level: 'Beginner', color: '#ef4444', icon: '🌱', gradient: 'linear-gradient(135deg, #ef4444, #dc2626)' };
    return { level: 'Novice', color: '#6b7280', icon: '💪', gradient: 'linear-gradient(135deg, #6b7280, #4b5563)' };
  };

  const getAccuracyLevel = (accuracy) => {
    if (accuracy >= 98) return { level: 'Excellent', color: '#10b981', icon: '🎯' };
    if (accuracy >= 95) return { level: 'Good', color: '#3b82f6', icon: '🏅' };
    if (accuracy >= 90) return { level: 'Average', color: '#f59e0b', icon: '📊' };
    return { level: 'Needs Practice', color: '#ef4444', icon: '📝' };
  };

  const performance = getPerformanceLevel(results.wpm);
  const accuracyLevel = getAccuracyLevel(results.accuracy);

  const handleShare = async () => {
    const shareData = {
      title: 'Typing Test Results',
      text: `I just typed at ${results.wpm} WPM with ${results.accuracy}% accuracy! Try it yourself.`,
      url: window.location.origin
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

  const handleViewHistory = () => {
    navigate('/results');
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
  };

  const calculateProgress = (current, target) => {
    return Math.min(100, (current / target) * 100);
  };

  // Generate character accuracy data if not provided
  const charStats = results.charStats || {};
  const wordsHistory = results.wordsHistory || [];

  return (
    <div className="test-results">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="confetti-container">
          {Array.from({ length: 100 }).map((_, i) => (
            <div 
              key={i} 
              className="confetti" 
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`,
                width: `${Math.random() * 10 + 5}px`,
                height: `${Math.random() * 10 + 5}px`,
              }}
            />
          ))}
        </div>
      )}

      <div className="results-header">
        <div className="header-content">
          <h1>Test Complete! <span className="celebrate">🎉</span></h1>
          <p>Here's how you performed</p>
        </div>
      </div>

      <div className="performance-badge" style={{ background: performance.gradient }}>
        <div className="badge-icon">{performance.icon}</div>
        <div className="badge-content">
          <span className="badge-level">{performance.level}</span>
          <span className="badge-text">Typing Level</span>
        </div>
        <div className="badge-wpm">{results.wpm} WPM</div>
      </div>

      <div className="results-grid">
        {/* Main Stats */}
        <div className="main-stats">
          <div className="stat-card primary">
            <div className="stat-icon">⚡</div>
            <div className="stat-content">
              <h3>Words Per Minute</h3>
              <div className="stat-value">{animatedStats.wpm}</div>
              <div className="stat-label">WPM</div>
              <div className="progress-ring">
                <svg width="80" height="80">
                  <circle
                    cx="40"
                    cy="40"
                    r="35"
                    stroke="#e5e7eb"
                    strokeWidth="4"
                    fill="none"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="35"
                    stroke={performance.color}
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${calculateProgress(results.wpm, 100)} 100`}
                    transform="rotate(-90 40 40)"
                  />
                </svg>
                <span className="progress-text">100</span>
              </div>
            </div>
            <div className="stat-comparison">
              <span className="comparison-label">Raw WPM</span>
              <span className="comparison-value">{results.rawWpm || results.wpm}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <h3>Accuracy</h3>
              <div className="stat-value">{animatedStats.accuracy}%</div>
              <div className="stat-label" style={{ color: accuracyLevel.color }}>
                {accuracyLevel.level}
              </div>
              <div className="accuracy-bar">
                <div 
                  className="accuracy-fill" 
                  style={{ 
                    width: `${results.accuracy}%`,
                    backgroundColor: accuracyLevel.color
                  }}
                ></div>
              </div>
            </div>
            <div className="stat-details">
              <span className="detail-item">
                <span className="detail-label">Correct:</span>
                <span className="detail-value">{results.correctChars}</span>
              </span>
              <span className="detail-item">
                <span className="detail-label">Errors:</span>
                <span className="detail-value">{results.errors || results.incorrectChars || 0}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Secondary Stats */}
        <div className="secondary-stats">
          <div className="stat-item">
            <div className="stat-item-icon">⏱️</div>
            <div className="stat-item-content">
              <span className="stat-item-label">Time</span>
              <span className="stat-item-value">{formatTime(results.time)}</span>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-item-icon">✅</div>
            <div className="stat-item-content">
              <span className="stat-item-label">Correct Chars</span>
              <span className="stat-item-value">{animatedStats.correctChars}</span>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-item-icon">❌</div>
            <div className="stat-item-content">
              <span className="stat-item-label">Errors</span>
              <span className="stat-item-value">{animatedStats.errors}</span>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-item-icon">📊</div>
            <div className="stat-item-content">
              <span className="stat-item-label">Total Chars</span>
              <span className="stat-item-value">{results.totalChars}</span>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="details-section">
          <button 
            className="details-toggle"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? 'Hide Details' : 'Show Detailed Analysis'}
            <span className={`toggle-arrow ${showDetails ? 'open' : ''}`}>▼</span>
          </button>

          {showDetails && (
            <div className="detailed-analysis">
              <div className="analysis-section">
                <h4>Character Accuracy</h4>
                <div className="char-accuracy-grid">
                  {Object.entries(charStats).slice(0, 15).map(([char, stats]) => (
                    <div key={char} className="char-accuracy-item">
                      <span className="char">{char === ' ' ? 'Space' : char}</span>
                      <div className="char-accuracy-bar">
                        <div 
                          className="char-accuracy-fill" 
                          style={{ 
                            width: `${stats.accuracy}%`,
                            backgroundColor: stats.accuracy >= 95 ? '#10b981' : 
                                           stats.accuracy >= 85 ? '#f59e0b' : '#ef4444'
                          }}
                        ></div>
                      </div>
                      <span className="char-accuracy-percent">{Math.round(stats.accuracy)}%</span>
                      <span className="char-count">({stats.correct}/{stats.total})</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="analysis-section">
                <h4>Performance Timeline</h4>
                <div className="timeline-chart">
                  {wordsHistory.slice(0, 10).map((word, index) => (
                    <div key={index} className="timeline-item">
                      <span className="timeline-word">{word.text || `Word ${index + 1}`}</span>
                      <div className="timeline-stats">
                        <span className="timeline-wpm">{word.wpm || Math.round(results.wpm * (0.8 + Math.random() * 0.4))} WPM</span>
                        <span className={`timeline-accuracy ${(word.accuracy || 95) >= 100 ? 'perfect' : 'has-errors'}`}>
                          {word.accuracy || 95}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button onClick={onRestartTest} className="btn btn-primary">
            <span className="btn-icon">🔄</span>
            Try Again
          </button>
          
          <button onClick={onNewTest} className="btn btn-secondary">
            <span className="btn-icon">⚙️</span>
            New Test
          </button>
          
          <button onClick={handleShare} className="btn btn-share">
            <span className="btn-icon">{copied ? '✓' : '📤'}</span>
            {copied ? 'Copied!' : 'Share'}
          </button>
          
          <button onClick={handleViewHistory} className="btn btn-history">
            <span className="btn-icon">📊</span>
            View History
          </button>
        </div>

        {/* Motivational Message */}
        <div className="motivation-section">
          <h3>Keep Improving! <span className="motivation-emoji">💪</span></h3>
          <p className="motivation-text">
            {results.wpm >= 80 ? 'Amazing speed! You\'re among the top typists!' :
             results.wpm >= 60 ? 'Great job! You\'re well above average!' :
             results.wpm >= 40 ? 'Good progress! Regular practice will make you even faster!' :
             'Every expert was once a beginner. Keep practicing and you\'ll improve!'}
          </p>
          <div className="progress-tips">
            <h4>Tips to Improve:</h4>
            <ul>
              <li>🏋️ Practice regularly for 15-20 minutes daily</li>
              <li>🎯 Focus on accuracy first, speed will follow</li>
              <li>👆 Use all fingers and proper typing technique</li>
              <li>📚 Try different text types in Practice mode</li>
              <li>⏱️ Take regular breaks to avoid fatigue</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestResults;