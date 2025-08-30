import React, { useState, useEffect, useRef } from 'react';
import './PracticeStats.css';

const PracticeStats = ({ stats, recentResults, sessionResults }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [animatedStats, setAnimatedStats] = useState({
    averageWpm: 0,
    averageAccuracy: 0,
    consistency: 0
  });
  const [chartAnimation, setChartAnimation] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    // Animate stats counting up
    const animateStats = () => {
      const duration = 1500;
      const steps = 60;
      const stepDuration = duration / steps;

      Object.keys(animatedStats).forEach(key => {
        if (stats[key] > 0) {
          let step = 0;
          const increment = stats[key] / steps;
          
          const timer = setInterval(() => {
            step += 1;
            setAnimatedStats(prev => ({
              ...prev,
              [key]: Math.min(stats[key], Math.round(increment * step))
            }));
            
            if (step >= steps) clearInterval(timer);
          }, stepDuration);
        }
      });
    };

    // Intersection Observer to trigger animations when component is in view
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateStats();
          setChartAnimation(true);
        }
      },
      { threshold: 0.2 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [stats]);

  const calculateProgress = (current, target) => {
    return Math.min(100, (current / target) * 100);
  };

  const getWpmLevel = (wpm) => {
    if (wpm >= 80) return { level: 'Pro', color: '#10b981', target: 100 };
    if (wpm >= 60) return { level: 'Advanced', color: '#3b82f6', target: 80 };
    if (wpm >= 40) return { level: 'Intermediate', color: '#f59e0b', target: 60 };
    if (wpm >= 20) return { level: 'Beginner', color: '#ef4444', target: 40 };
    return { level: 'Novice', color: '#6b7280', target: 20 };
  };

  const getAccuracyLevel = (accuracy) => {
    if (accuracy >= 98) return { level: 'Excellent', color: '#10b981', target: 100 };
    if (accuracy >= 95) return { level: 'Good', color: '#3b82f6', target: 98 };
    if (accuracy >= 90) return { level: 'Average', color: '#f59e0b', target: 95 };
    return { level: 'Needs Improvement', color: '#ef4444', target: 90 };
  };

  const wpmLevel = getWpmLevel(stats.averageWpm);
  const accuracyLevel = getAccuracyLevel(stats.averageAccuracy);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${secs}s`;
    return `${secs}s`;
  };

  const calculateStreak = () => {
    if (!recentResults.length) return 0;
    
    let streak = 0;
    const today = new Date().toDateString();
    
    for (let i = 0; i < recentResults.length; i++) {
      const resultDate = new Date(recentResults[i].date).toDateString();
      if (resultDate === today || streak > 0) {
        streak++;
      }
    }
    
    return streak;
  };

  const streak = calculateStreak();

  return (
    <div className="practice-stats" ref={statsRef}>
      <div className="stats-header">
        <h3>Practice Statistics</h3>
        <div className="stats-tabs">
          <button 
            className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`tab ${activeTab === 'progress' ? 'active' : ''}`}
            onClick={() => setActiveTab('progress')}
          >
            Progress
          </button>
          <button 
            className={`tab ${activeTab === 'session' ? 'active' : ''}`}
            onClick={() => setActiveTab('session')}
          >
            Session
          </button>
        </div>
      </div>

      <div className="stats-content">
        {activeTab === 'overview' && (
          <div className="overview-stats">
            <div className="stat-cards">
              <div className="stat-card primary">
                <div className="stat-icon">⚡</div>
                <div className="stat-info">
                  <h4>{animatedStats.averageWpm} WPM</h4>
                  <p>Average Speed</p>
                  <div className="stat-level" style={{ color: wpmLevel.color }}>
                    {wpmLevel.level}
                  </div>
                </div>
                <div className="progress-ring">
                  <svg width="60" height="60">
                    <circle
                      cx="30"
                      cy="30"
                      r="25"
                      stroke="#e5e7eb"
                      strokeWidth="4"
                      fill="none"
                    />
                    <circle
                      cx="30"
                      cy="30"
                      r="25"
                      stroke={wpmLevel.color}
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${calculateProgress(stats.averageWpm, wpmLevel.target)} 100`}
                      transform="rotate(-90 30 30)"
                    />
                  </svg>
                  <span className="progress-text">
                    {Math.round(calculateProgress(stats.averageWpm, wpmLevel.target))}%
                  </span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🎯</div>
                <div className="stat-info">
                  <h4>{animatedStats.averageAccuracy}%</h4>
                  <p>Average Accuracy</p>
                  <div className="stat-level" style={{ color: accuracyLevel.color }}>
                    {accuracyLevel.level}
                  </div>
                </div>
                <div className="progress-ring">
                  <svg width="60" height="60">
                    <circle
                      cx="30"
                      cy="30"
                      r="25"
                      stroke="#e5e7eb"
                      strokeWidth="4"
                      fill="none"
                    />
                    <circle
                      cx="30"
                      cy="30"
                      r="25"
                      stroke={accuracyLevel.color}
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${calculateProgress(stats.averageAccuracy, accuracyLevel.target)} 100`}
                      transform="rotate(-90 30 30)"
                    />
                  </svg>
                  <span className="progress-text">
                    {Math.round(calculateProgress(stats.averageAccuracy, accuracyLevel.target))}%
                  </span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🔥</div>
                <div className="stat-info">
                  <h4>{streak}</h4>
                  <p>Day Streak</p>
                  <div className="stat-level">Current</div>
                </div>
                <div className="streak-fire">
                  {Array.from({ length: Math.min(streak, 5) }).map((_, i) => (
                    <span key={i} className="fire-emoji">🔥</span>
                  ))}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">⏱️</div>
                <div className="stat-info">
                  <h4>{formatTime(stats.totalPracticeTime)}</h4>
                  <p>Total Practice</p>
                  <div className="stat-level">Time</div>
                </div>
                <div className="time-chart">
                  <div className="chart-bar" style={{ height: '60%' }}></div>
                  <div className="chart-bar" style={{ height: '40%' }}></div>
                  <div className="chart-bar" style={{ height: '70%' }}></div>
                </div>
              </div>
            </div>

            <div className="additional-stats">
              <div className="additional-stat">
                <span className="stat-label">Tests Completed</span>
                <span className="stat-value">{stats.totalTests}</span>
              </div>
              <div className="additional-stat">
                <span className="stat-label">Best WPM</span>
                <span className="stat-value">{stats.bestWpm}</span>
              </div>
              <div className="additional-stat">
                <span className="stat-label">Consistency</span>
                <span className="stat-value">{animatedStats.consistency}%</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="progress-stats">
            <h4>WPM Progress (Last 10 Tests)</h4>
            <div className="progress-chart">
              {recentResults.slice(0, 10).map((result, index) => (
                <div key={index} className="chart-column">
                  <div 
                    className={`chart-bar progress ${chartAnimation ? 'animate' : ''}`}
                    style={{ 
                      height: `${(result.wpm / 100) * 100}%`,
                      backgroundColor: result.wpm >= stats.averageWpm ? '#10b981' : '#ef4444',
                      animationDelay: `${index * 0.1}s`
                    }}
                    title={`${result.wpm} WPM - ${new Date(result.date).toLocaleDateString()}`}
                  >
                    <span className="bar-value">{result.wpm}</span>
                  </div>
                  <span className="bar-label">{index + 1}</span>
                </div>
              ))}
            </div>
            
            <div className="progress-summary">
              <div className="summary-item">
                <span className="summary-label">Trend</span>
                <span className="summary-value">
                  {recentResults.length >= 2 && 
                    recentResults[0].wpm > recentResults[1].wpm ? '📈 Improving' : '📉 Needs work'}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Best Recent</span>
                <span className="summary-value">
                  {Math.max(...recentResults.map(r => r.wpm))} WPM
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'session' && (
          <div className="session-stats">
            <h4>Current Session</h4>
            {sessionResults.length > 0 ? (
              <>
                <div className="session-results">
                  {sessionResults.map((result, index) => (
                    <div key={index} className="session-result">
                      <span className="result-wpm">{result.wpm} WPM</span>
                      <span className="result-accuracy">{result.accuracy}%</span>
                      <span className="result-time">{result.time}s</span>
                    </div>
                  ))}
                </div>
                <div className="session-summary">
                  <div className="session-stat">
                    <span>Session Average: </span>
                    <strong>
                      {Math.round(sessionResults.reduce((sum, r) => sum + r.wpm, 0) / sessionResults.length)} WPM
                    </strong>
                  </div>
                  <div className="session-stat">
                    <span>Tests This Session: </span>
                    <strong>{sessionResults.length}</strong>
                  </div>
                </div>
              </>
            ) : (
              <p className="no-session-data">Complete a test to see session data</p>
            )}
          </div>
        )}
      </div>

      <div className="stats-motivation">
        <div className="motivation-text">
          {stats.averageWpm >= 80 ? '🚀 Amazing speed! Keep dominating!' :
           stats.averageWpm >= 60 ? '🔥 Great progress! Almost to pro level!' :
           stats.averageWpm >= 40 ? '⭐ Good work! Consistency is key!' :
           '💪 Keep practicing! Every expert was once a beginner.'}
        </div>
        <div className="next-milestone">
          Next milestone: {wpmLevel.target} WPM
        </div>
      </div>
    </div>
  );
};

export default PracticeStats;