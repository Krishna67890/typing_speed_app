import React, { useState, useCallback, useEffect } from 'react';
import TypingArea from '../../components/TypingArea/TypingArea.jsx';
import TestSettings from "../../components/TestSettings/TestSettings.jsx";
import TestResults from "../../components/TestResults/TestResults.jsx";
import TextSelector from "../../components/TextSelector/TextSelector.jsx";
import './TakeTest.css';

// Sample texts data
const sampleTexts = {
  easy: [
    "The quick brown fox jumps over the lazy dog.",
    "Programming is fun and exciting to learn.",
    "Practice makes perfect when learning to type.",
    "Coding requires patience and persistence.",
    "Hello world is the first program for many."
  ],
  medium: [
    "React is a JavaScript library for building user interfaces. It is maintained by Facebook and a community of developers.",
    "Typing speed is measured in words per minute. Accuracy is just as important as speed when typing.",
    "Web development involves both front-end and back-end technologies that work together.",
    "JavaScript is a versatile programming language that runs in browsers and on servers.",
    "Clean code is code that is easy to understand and maintain over time."
  ],
  hard: [
    "Algorithmic complexity analysis helps developers understand how their code will perform at scale with large inputs.",
    "The Document Object Model (DOM) is a programming interface for web documents that represents the structure of a document as a tree of objects.",
    "Asynchronous JavaScript and XML (AJAX) enables web applications to send and retrieve data from a server asynchronously without interfering with the display.",
    "Representational State Transfer (REST) is an architectural style for designing networked applications that rely on stateless, client-server protocols.",
    "Object-oriented programming (OOP) is a paradigm based on the concept of objects which can contain data and code to manipulate that data."
  ],
  
  getRandomText: function(difficulty, includePunctuation = true, includeNumbers = false) {
    const texts = this[difficulty] || this.medium;
    let text = texts[Math.floor(Math.random() * texts.length)];
    
    if (!includePunctuation) {
      text = text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
    }
    
    if (includeNumbers) {
      // Add some random numbers to the text
      const numberInserts = [42, 7, 13, 100, 3.14, 2023];
      const randomNumber = numberInserts[Math.floor(Math.random() * numberInserts.length)];
      text = text + " " + randomNumber;
    }
    
    return {
      content: text,
      difficulty: difficulty,
      wordCount: text.split(/\s+/).length
    };
  }
};

const TakeTest = ({ onTestComplete }) => {
  const [testState, setTestState] = useState('settings');
  const [timeLimit, setTimeLimit] = useState(60);
  const [wordCount, setWordCount] = useState(50);
  const [difficulty, setDifficulty] = useState('medium');
  const [includePunctuation, setIncludePunctuation] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [testMode, setTestMode] = useState('time'); // 'time' or 'words'
  const [testResults, setTestResults] = useState(null);
  const [selectedText, setSelectedText] = useState(null);
  const [textOptions, setTextOptions] = useState([]);
  const [testStats, setTestStats] = useState({
    totalTests: 0,
    averageWpm: 0,
    bestWpm: 0,
    averageAccuracy: 0,
    totalPracticeTime: 0,
    consistency: 0
  });
  const [recentResults, setRecentResults] = useState([]);
  const [sessionResults, setSessionResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Load test data from localStorage on component mount
  useEffect(() => {
    const loadTestData = () => {
      try {
        const savedTextOptions = localStorage.getItem('typingTestTextOptions');
        if (savedTextOptions) {
          const parsedTexts = JSON.parse(savedTextOptions);
          setTextOptions(parsedTexts);
          
          // If there are texts, select the first one by default
          if (parsedTexts.length > 0 && !selectedText) {
            setSelectedText(parsedTexts[0]);
          }
        }

        const savedStats = localStorage.getItem('typingTestStats');
        if (savedStats) {
          setTestStats(JSON.parse(savedStats));
        }

        const savedRecentResults = localStorage.getItem('typingRecentResults');
        if (savedRecentResults) {
          setRecentResults(JSON.parse(savedRecentResults));
        }

        const savedSettings = localStorage.getItem('typingTestSettings');
        if (savedSettings) {
          const settings = JSON.parse(savedSettings);
          setTimeLimit(settings.timeLimit || 60);
          setWordCount(settings.wordCount || 50);
          setDifficulty(settings.difficulty || 'medium');
          setIncludePunctuation(settings.includePunctuation !== false);
          setIncludeNumbers(settings.includeNumbers || false);
          setTestMode(settings.testMode || 'time');
        }
      } catch (error) {
        console.error('Error loading test data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTestData();
  }, []);

  // Save settings whenever they change
  useEffect(() => {
    if (!isLoading) {
      const settings = {
        timeLimit,
        wordCount,
        difficulty,
        includePunctuation,
        includeNumbers,
        testMode
      };
      localStorage.setItem('typingTestSettings', JSON.stringify(settings));
    }
  }, [timeLimit, wordCount, difficulty, includePunctuation, includeNumbers, testMode, isLoading]);

  const handleTestComplete = useCallback((results) => {
    setTestResults(results);
    setTestState('results');
    onTestComplete(results);
    updateTestStats(results);
  }, [onTestComplete]);

  // Update test stats when a test is completed
  const updateTestStats = useCallback((newResult) => {
    const newSessionResults = [...sessionResults, newResult];
    setSessionResults(newSessionResults);
    
    const newRecentResults = [newResult, ...recentResults.slice(0, 9)]; // Keep only 10 most recent
    setRecentResults(newRecentResults);
    localStorage.setItem('typingRecentResults', JSON.stringify(newRecentResults));
    
    // Calculate new stats
    const allResults = [...newRecentResults];
    const totalTests = allResults.length;
    
    if (totalTests > 0) {
      const totalWpm = allResults.reduce((sum, result) => sum + result.wpm, 0);
      const totalAccuracy = allResults.reduce((sum, result) => sum + result.accuracy, 0);
      const totalTime = allResults.reduce((sum, result) => sum + (result.time || 0), 0);
      const bestWpm = Math.max(...allResults.map(result => result.wpm));
      
      // Calculate consistency (standard deviation of WPM)
      const averageWpm = totalWpm / totalTests;
      const variance = allResults.reduce((sum, result) => {
        return sum + Math.pow(result.wpm - averageWpm, 2);
      }, 0) / totalTests;
      const consistency = Math.max(0, 100 - Math.sqrt(variance));
      
      const newStats = {
        totalTests,
        averageWpm: Math.round(totalWpm / totalTests),
        bestWpm,
        averageAccuracy: Math.round(totalAccuracy / totalTests),
        totalPracticeTime: testStats.totalPracticeTime + (newResult.time || 0),
        consistency: Math.round(consistency)
      };
      
      setTestStats(newStats);
      localStorage.setItem('typingTestStats', JSON.stringify(newStats));
    }
  }, [recentResults, sessionResults, testStats]);

  const startTest = useCallback(() => {
    setIsTransitioning(true);
    
    try {
      // If in word mode and no custom text selected, get random text
      if (testMode === 'words' && !selectedText) {
        const text = sampleTexts.getRandomText(difficulty, includePunctuation, includeNumbers);
        setSelectedText(text);
      }
    } catch (error) {
      console.error("Error getting text:", error);
      // Fallback text in case of error
      const fallbackText = {
        content: "Programming is the process of creating a set of instructions that tell a computer how to perform a task.",
        difficulty: "medium",
        wordCount: 16
      };
      setSelectedText(fallbackText);
    }
    
    setTimeout(() => {
      setTestState('testing');
      setIsTransitioning(false);
    }, 800);
  }, [difficulty, includePunctuation, includeNumbers, testMode, selectedText]);

  const restartTest = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setTestState('settings');
      setTestResults(null);
      setIsTransitioning(false);
    }, 500);
  }, []);

  // Save custom text options
  const saveCustomText = useCallback((textData) => {
    const newText = {
      ...textData,
      id: Date.now(), // Unique ID based on timestamp
      createdAt: new Date().toISOString()
    };
    
    const newTextOptions = [...textOptions, newText];
    setTextOptions(newTextOptions);
    setSelectedText(newText); // Automatically select the new text
    localStorage.setItem('typingTestTextOptions', JSON.stringify(newTextOptions));
  }, [textOptions]);

  // Delete custom text
  const deleteCustomText = useCallback((id) => {
    const newTextOptions = textOptions.filter(text => text.id !== id);
    setTextOptions(newTextOptions);
    localStorage.setItem('typingTestTextOptions', JSON.stringify(newTextOptions));
    
    // If the deleted text was selected, clear selection or select another text
    if (selectedText && selectedText.id === id) {
      if (newTextOptions.length > 0) {
        setSelectedText(newTextOptions[0]); // Select the first available text
      } else {
        setSelectedText(null);
      }
    }
  }, [textOptions, selectedText]);

  const handleTextSelect = useCallback((text) => {
    setSelectedText(text);
  }, []);

  const getDifficultyColor = () => {
    switch (difficulty) {
      case 'easy': return '#10b981';
      case 'medium': return '#f59e0b';
      case 'hard': return '#ef4444';
      default: return '#667eea';
    }
  };

  // Simple TestStats component for now
  const TestStats = ({ stats, recentResults, sessionResults }) => {
    return (
      <div className="test-stats">
        <h3>Your Test Statistics</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-value">{stats.totalTests}</div>
            <div className="stat-label">Tests Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{stats.averageWpm} WPM</div>
            <div className="stat-label">Average Speed</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{stats.bestWpm} WPM</div>
            <div className="stat-label">Best Speed</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{stats.averageAccuracy}%</div>
            <div className="stat-label">Average Accuracy</div>
          </div>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="take-test-container">
        <div className="loading-spinner"></div>
        <p>Loading your test settings...</p>
      </div>
    );
  }

  return (
    <div className="take-test-container">
      <div className="take-test-header">
        <h1 className="header-title">Typing Speed Test</h1>
        <p className="header-subtitle">Test your typing speed and accuracy in different conditions</p>
        
        {testState === 'settings' && (
          <div className="header-indicators">
            <div className="indicator" style={{ backgroundColor: getDifficultyColor() }}>
              {difficulty.toUpperCase()}
            </div>
            <div className="indicator">
              {testMode === 'time' ? `${timeLimit}s` : `${wordCount} words`}
            </div>
            <div className="indicator">
              {includePunctuation ? 'Punctuation' : 'No Punctuation'}
            </div>
            <div className="indicator">
              {includeNumbers ? 'Numbers' : 'No Numbers'}
            </div>
          </div>
        )}
      </div>

      <div className={`test-content ${isTransitioning ? 'transitioning' : ''}`}>
        {testState === 'settings' && (
          <div className="test-setup">
            <div className="setup-content">
              <div className="settings-section">
                <TestSettings
                  timeLimit={timeLimit}
                  setTimeLimit={setTimeLimit}
                  wordCount={wordCount}
                  setWordCount={setWordCount}
                  difficulty={difficulty}
                  setDifficulty={setDifficulty}
                  includePunctuation={includePunctuation}
                  setIncludePunctuation={setIncludePunctuation}
                  includeNumbers={includeNumbers}
                  setIncludeNumbers={setIncludeNumbers}
                  testMode={testMode}
                  setTestMode={setTestMode}
                  onStartTest={startTest}
                />
              </div>

              {testMode === 'words' && (
                <div className="text-selection-section">
                  <TextSelector
                    textOptions={textOptions}
                    selectedText={selectedText}
                    onTextSelect={handleTextSelect}
                    onSaveCustomText={saveCustomText}
                    onDeleteCustomText={deleteCustomText}
                    difficulty={difficulty}
                    includePunctuation={includePunctuation}
                    includeNumbers={includeNumbers}
                  />
                </div>
              )}

              <div className="start-test-section">
                <button 
                  onClick={startTest} 
                  className="start-test-btn"
                  disabled={testMode === 'words' && !selectedText}
                >
                  {testMode === 'words' && !selectedText ? 'Select a Text First' : 'Start Test'}
                </button>
              </div>
            </div>

            <div className="test-stats-section">
              <TestStats 
                stats={testStats}
                recentResults={recentResults}
                sessionResults={sessionResults}
              />
            </div>
          </div>
        )}

        {testState === 'testing' && (
          <div className="test-typing-section">
            <div className="typing-header">
              <div className="test-info">
                <span className="time-limit">
                  {testMode === 'time' ? `Time: ${timeLimit}s` : `Words: ${wordCount}`}
                </span>
                <span className="difficulty-badge" style={{ backgroundColor: getDifficultyColor() }}>
                  {difficulty}
                </span>
              </div>
              <div className="progress-indicator">
                <div className="progress-bar">
                  <div className="progress-fill"></div>
                </div>
              </div>
            </div>
            
            <TypingArea
              onTestComplete={handleTestComplete}
              timeLimit={testMode === 'time' ? timeLimit : null}
              wordCount={testMode === 'words' ? wordCount : null}
              customText={testMode === 'words' && selectedText ? selectedText.content : null}
              difficulty={difficulty}
              includePunctuation={includePunctuation}
              includeNumbers={includeNumbers}
              mode="test"
            />
          </div>
        )}

        {testState === 'results' && testResults && (
          <div className="test-results-section">
            <TestResults
              results={testResults}
              onRestartTest={restartTest}
              onNewTest={restartTest}
            />
          </div>
        )}
      </div>

      {/* Background Animation */}
      <div className="background-animation">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>
    </div>
  );
};

export default TakeTest;