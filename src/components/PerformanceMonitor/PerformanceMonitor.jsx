// src/components/PerformanceMonitor/PerformanceMonitor.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import './PerformanceMonitor.css';

const PerformanceMonitor = ({ typingStats, testActive, elapsedTime, userInput }) => {
  const [metrics, setMetrics] = useState({
    wpmHistory: [],
    accuracyHistory: [],
    consistency: 0,
    peakWpm: 0,
    lastTenSeconds: []
  });
  
  const [visible, setVisible] = useState(false);
  const metricsRef = useRef(metrics);
  const timerRef = useRef(null);

  // Update ref when metrics change
  useEffect(() => {
    metricsRef.current = metrics;
  }, [metrics]);

  // Calculate consistency based on WPM history
  const calculateConsistency = useCallback((wpmHistory) => {
    if (wpmHistory.length < 2) return 100;
    
    const avg = wpmHistory.reduce((sum, wpm) => sum + wpm, 0) / wpmHistory.length;
    const variance = wpmHistory.reduce((sum, wpm) => sum + Math.pow(wpm - avg, 2), 0) / wpmHistory.length;
    const consistency = Math.max(0, 100 - (variance / 2));
    
    return Math.round(consistency);
  }, []);

  // Update metrics when typing stats change
  useEffect(() => {
    if (!testActive || !typingStats.wpm) return;

    const newMetrics = { ...metricsRef.current };
    
    // Update WPM history (store data point every 2 seconds)
    if (elapsedTime % 2 === 0) {
      newMetrics.wpmHistory = [...newMetrics.wpmHistory, Math.round(typingStats.wpm)];
      newMetrics.accuracyHistory = [...newMetrics.accuracyHistory, Math.round(typingStats.accuracy)];
      
      // Keep only last 5 minutes of data (150 data points at 2-second intervals)
      if (newMetrics.wpmHistory.length > 150) {
        newMetrics.wpmHistory = newMetrics.wpmHistory.slice(-150);
        newMetrics.accuracyHistory = newMetrics.accuracyHistory.slice(-150);
      }
      
      // Update peak WPM
      newMetrics.peakWpm = Math.max(newMetrics.peakWpm, Math.round(typingStats.wpm));
      
      // Update consistency
      newMetrics.consistency = calculateConsistency(newMetrics.wpmHistory);
    }

    // Update last 10 seconds metrics
    if (elapsedTime > 0 && elapsedTime % 1 === 0) {
      newMetrics.lastTenSeconds = [
        ...newMetrics.lastTenSeconds,
        { wpm: Math.round(typingStats.wpm), time: elapsedTime }
      ].filter(point => point.time > elapsedTime - 10);
    }

    setMetrics(newMetrics);
  }, [typingStats, testActive, elapsedTime, calculateConsistency]);

  // Reset metrics when test is not active
  useEffect(() => {
    if (!testActive) {
      setMetrics({
        wpmHistory: [],
        accuracyHistory: [],
        consistency: 0,
        peakWpm: 0,
        lastTenSeconds: []
      });
    }
  }, [testActive]);

  // Calculate average of last 10 seconds
  const averageLastTenSeconds = metrics.lastTenSeconds.length > 0
    ? Math.round(metrics.lastTenSeconds.reduce((sum, point) => sum + point.wpm, 0) / metrics.lastTenSeconds.length)
    : 0;

  // Toggle monitor visibility
  const toggleVisibility = () => {
    setVisible(!visible);
  };

  // Render WPM sparkline
  const renderSparkline = (data, color) => {
    if (data.length < 2) return null;
    
    const maxValue = Math.max(...data, 1);
    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - (value / maxValue) * 100;
      return `${x},${y}`;
    }).join(' ');
    
    return (
      <svg width="100%" height="40" viewBox="0 0 100 40" className="sparkline">
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          points={points}
        />
      </svg>
    );
  };

  return (
    <div className={`performance-monitor ${visible ? 'visible' : ''}`}>
      <button className="monitor-toggle" onClick={toggleVisibility}>
        {visible ? '▲' : '▼'} Performance Metrics
      </button>
      
      {visible && (
        <div className="monitor-content">
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-value">{Math.round(typingStats.wpm) || 0}</div>
              <div className="metric-label">Current WPM</div>
              {renderSparkline(metrics.wpmHistory.slice(-30), '#4caf50')}
            </div>
            
            <div className="metric-card">
              <div className="metric-value">{Math.round(typingStats.accuracy) || 100}%</div>
              <div className="metric-label">Accuracy</div>
              {renderSparkline(metrics.accuracyHistory.slice(-30), '#2196f3')}
            </div>
            
            <div className="metric-card">
              <div className="metric-value">{metrics.peakWpm}</div>
              <div className="metric-label">Peak WPM</div>
              <div className="metric-subtext">All Time</div>
            </div>
            
            <div className="metric-card">
              <div className="metric-value">{averageLastTenSeconds}</div>
              <div className="metric-label">Avg (10s)</div>
              <div className="metric-subtext">Last 10 Seconds</div>
            </div>
            
            <div className="metric-card">
              <div className="metric-value">{metrics.consistency}%</div>
              <div className="metric-label">Consistency</div>
              <div className="consistency-bar">
                <div 
                  className="consistency-fill" 
                  style={{ width: `${metrics.consistency}%` }}
                ></div>
              </div>
            </div>
            
            <div className="metric-card">
              <div className="metric-value">{userInput.length}</div>
              <div className="metric-label">Characters</div>
              <div className="metric-subtext">Typed</div>
            </div>
          </div>
          
          <div className="advanced-metrics">
            <h4>Detailed Analysis</h4>
            <div className="metric-detail">
              <span>Correct Characters:</span>
              <span>{typingStats.correctChars || 0}</span>
            </div>
            <div className="metric-detail">
              <span>Incorrect Characters:</span>
              <span>{typingStats.incorrectChars || 0}</span>
            </div>
            <div className="metric-detail">
              <span>Error Rate:</span>
              <span>{userInput.length > 0 
                ? `${Math.round((typingStats.incorrectChars / userInput.length) * 100)}%` 
                : '0%'}</span>
            </div>
            <div className="metric-detail">
              <span>Time Elapsed:</span>
              <span>{elapsedTime}s</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PerformanceMonitor;