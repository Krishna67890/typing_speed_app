import React, { useState, useEffect, useRef, useCallback } from "react";
import { 
  sampleTexts, 
  textCategories, 
  difficultyLevels,
  getTextsByDifficulty,
  getRandomText 
} from "./data/sampleTexts";
import "./TypingArea.css";

const TypingArea = ({ onTestComplete, testInProgress = false }) => {
  const [currentText, setCurrentText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [difficulty, setDifficulty] = useState(difficultyLevels.INTERMEDIATE);
  const [category, setCategory] = useState(textCategories.MEDIUM);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [keyStrokes, setKeyStrokes] = useState(0);
  const [testDuration, setTestDuration] = useState(60); // Default 60-second test
  const [testMode, setTestMode] = useState('time'); // 'time' or 'words'
  const [wordCount, setWordCount] = useState(50); // Default 50-word test

  const textareaRef = useRef(null);
  const textDisplayRef = useRef(null);
  const timerRef = useRef(null);

  // Initialize with random text
  useEffect(() => {
    if (!testInProgress) {
      loadNewText();
    }
  }, [difficulty, category, testInProgress, testMode, wordCount]);

  // Timer for the test
  useEffect(() => {
    if (isTyping && !isCompleted) {
      timerRef.current = setInterval(() => {
        setElapsedTime(prev => {
          const newTime = prev + 1;
          
          // Check if time-based test is complete
          if (testMode === 'time' && newTime >= testDuration) {
            completeTest();
            return testDuration;
          }
          
          return newTime;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isTyping, isCompleted, testMode, testDuration]);

  // Check if word-based test is complete
  useEffect(() => {
    if (isTyping && testMode === 'words' && !isCompleted) {
      const wordsTyped = userInput.trim().split(/\s+/).length;
      if (wordsTyped >= wordCount) {
        completeTest();
      }
    }
  }, [userInput, isTyping, testMode, wordCount, isCompleted]);

  const loadNewText = useCallback(() => {
    const filteredTexts = getTextsByDifficulty(difficulty).filter(
      text => text.category === category
    );
    
    const selectedText = filteredTexts.length > 0 
      ? filteredTexts[Math.floor(Math.random() * filteredTexts.length)]
      : getRandomText();
    
    setCurrentText(selectedText.text || selectedText);
    resetTest();
  }, [difficulty, category]);

  const resetTest = () => {
    setUserInput('');
    setStartTime(null);
    setIsTyping(false);
    setIsCompleted(false);
    setElapsedTime(0);
    setKeyStrokes(0);
    clearInterval(timerRef.current);
    
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const completeTest = () => {
    if (!startTime || isCompleted) return;
    
    const end = Date.now();
    setIsCompleted(true);
    clearInterval(timerRef.current);
    
    const stats = calculateStats(userInput, currentText, startTime, end);
    
    // Notify parent component that test is complete
    if (onTestComplete) {
      onTestComplete(stats);
    }
  };

  const calculateStats = (input, originalText, start, end) => {
    const timeInMinutes = (end - start) / 60000;
    const wordsTyped = input.trim().split(/\s+/).length;
    const wpm = Math.round(wordsTyped / timeInMinutes);
    
    let errors = 0;
    const minLength = Math.min(input.length, originalText.length);
    
    for (let i = 0; i < minLength; i++) {
      if (input[i] !== originalText[i]) {
        errors++;
      }
    }
    
    // Calculate character-level statistics
    const charStats = {};
    for (let i = 0; i < originalText.length; i++) {
      const char = originalText[i];
      if (!charStats[char]) {
        charStats[char] = { correct: 0, total: 0, accuracy: 0 };
      }
      
      if (i < input.length && input[i] === char) {
        charStats[char].correct++;
      }
      
      charStats[char].total++;
      charStats[char].accuracy = (charStats[char].correct / charStats[char].total) * 100;
    }
    
    const accuracy = originalText.length > 0 
      ? Math.max(0, Math.round(((originalText.length - errors) / originalText.length) * 100))
      : 100;

    return { 
      wpm, 
      accuracy, 
      errors, 
      totalChars: originalText.length,
      correctChars: originalText.length - errors,
      timeTaken: (end - start) / 1000,
      keyStrokes: input.length,
      charStats,
      testMode,
      testDuration: testMode === 'time' ? testDuration : null,
      wordCount: testMode === 'words' ? wordCount : null
    };
  };

  const handleInput = (e) => {
    const input = e.target.value;
    setKeyStrokes(prev => prev + 1);
    
    // Prevent typing beyond the sample text length for word-based tests
    if (testMode === 'words' && input.length > currentText.length) {
      return;
    }
    
    setUserInput(input);
    
    if (!isTyping && input.length > 0) {
      setIsTyping(true);
      setStartTime(Date.now());
    }
    
    // Auto-scroll text display
    if (textDisplayRef.current && input.length > 0) {
      const chars = textDisplayRef.current.children;
      const currentCharIndex = Math.min(input.length, chars.length - 1);
      if (chars[currentCharIndex]) {
        chars[currentCharIndex].scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'center'
        });
      }
    }
  };

  const handleKeyDown = (e) => {
    // Allow navigation and modifier keys
    const allowedKeys = [
      'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 
      'Home', 'End', 'Tab', 'CapsLock', 'Shift', 'Control', 
      'Alt', 'Meta', 'ContextMenu'
    ];
    
    if (allowedKeys.includes(e.key)) {
      return;
    }
    
    // Prevent backspace beyond beginning
    if (e.key === 'Backspace' && userInput.length === 0) {
      e.preventDefault();
    }
    
    // Allow Ctrl+Enter to complete test manually
    if (e.key === 'Enter' && e.ctrlKey && isTyping && !isCompleted) {
      e.preventDefault();
      completeTest();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
  };

  const renderTextDisplay = () => {
    if (!currentText || typeof currentText !== 'string') {
      return <div className="loading-text">📝 Loading practice text...</div>;
    }

    return currentText.split('').map((char, index) => {
      let charClass = 'char';
      let isCurrent = index === userInput.length;
      let isIncorrect = index < userInput.length && userInput[index] !== char;
      
      if (index < userInput.length) {
        charClass += userInput[index] === char ? ' correct' : ' incorrect';
      }
      
      if (isCurrent) {
        charClass += ' current';
      }
      
      if (char === ' ') {
        charClass += ' space-char';
      }

      return (
        <span 
          key={index} 
          className={charClass}
          data-char={char === ' ' ? '␣' : char}
        >
          {char === ' ' ? '␣' : char}
        </span>
      );
    });
  };

  const progress = testMode === 'time' 
    ? (elapsedTime / testDuration) * 100 
    : currentText 
      ? (userInput.length / currentText.length) * 100 
      : 0;

  const remainingTime = testDuration - elapsedTime;
  const wordsTyped = userInput.trim().split(/\s+/).length;

  return (
    <div className="typing-area-modern">
      {/* Test Configuration Panel */}
      <div className="config-panel">
        <div className="config-group">
          <label>Test Mode:</label>
          <div className="mode-toggle">
            <button 
              className={testMode === 'time' ? 'active' : ''}
              onClick={() => setTestMode('time')}
              disabled={isTyping}
            >
              Time Trial
            </button>
            <button 
              className={testMode === 'words' ? 'active' : ''}
              onClick={() => setTestMode('words')}
              disabled={isTyping}
            >
              Word Count
            </button>
          </div>
        </div>
        
        <div className="config-group">
          <label>
            {testMode === 'time' ? 'Duration (seconds):' : 'Word Count:'}
          </label>
          <select 
            value={testMode === 'time' ? testDuration : wordCount}
            onChange={(e) => testMode === 'time' 
              ? setTestDuration(Number(e.target.value)) 
              : setWordCount(Number(e.target.value))
            }
            disabled={isTyping}
          >
            {testMode === 'time' ? (
              <>
                <option value={30}>30 seconds</option>
                <option value={60}>60 seconds</option>
                <option value={120}>120 seconds</option>
                <option value={180}>180 seconds</option>
              </>
            ) : (
              <>
                <option value={10}>10 words</option>
                <option value={25}>25 words</option>
                <option value={50}>50 words</option>
                <option value={100}>100 words</option>
              </>
            )}
          </select>
        </div>
        
        <div className="config-group">
          <label>Difficulty:</label>
          <select 
            value={difficulty} 
            onChange={(e) => setDifficulty(e.target.value)}
            disabled={isTyping}
          >
            {Object.values(difficultyLevels).map(level => (
              <option key={level} value={level}>
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </option>
            ))}
          </select>
        </div>
        
        <div className="config-group">
          <label>Category:</label>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            disabled={isTyping}
          >
            {Object.values(textCategories).map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
        
        <div className="action-buttons">
          <button onClick={loadNewText} className="btn-secondary" disabled={isTyping}>
            New Text
          </button>
          <button onClick={resetTest} className="btn-secondary">
            Reset
          </button>
        </div>
      </div>

      {/* Test Info Bar */}
      <div className="test-info-bar">
        <div className="test-info-item">
          <span className="info-label">Mode</span>
          <span className="info-value">{testMode === 'time' ? `${testDuration}s` : `${wordCount} words`}</span>
        </div>
        
        <div className="test-info-item">
          <span className="info-label">Time</span>
          <span className="info-value">
            {testMode === 'time' ? `${remainingTime}s left` : `${elapsedTime}s`}
          </span>
        </div>
        
        <div className="test-info-item">
          <span className="info-label">Words</span>
          <span className="info-value">
            {testMode === 'words' ? `${wordCount - wordsTyped} left` : wordsTyped}
          </span>
        </div>
        
        <div className="test-info-item">
          <span className="info-label">Keystrokes</span>
          <span className="info-value">{keyStrokes}</span>
        </div>
      </div>

      {/* Text Display */}
      <div className="text-display-modern" ref={textDisplayRef}>
        {renderTextDisplay()}
      </div>

      {/* Typing Input */}
      <div className="input-container-modern">
        <textarea
          ref={textareaRef}
          value={userInput}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={isCompleted 
            ? "Test completed! View your results." 
            : "Start typing here to begin the test..."}
          className="typing-input-modern"
          disabled={isCompleted}
          autoFocus
          rows={3}
        />
        
        {!isTyping && !isCompleted && (
          <div className="start-hint">
            <p>Press any key to start the test</p>
            <div className="shortcut-hint">Ctrl+Enter to finish early</div>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="progress-modern">
        <div 
          className="progress-bar-modern" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Test Controls */}
      <div className="test-controls">
        <button 
          onClick={completeTest} 
          className="btn-primary"
          disabled={!isTyping || isCompleted}
        >
          Finish Test
        </button>
        
        {isCompleted && (
          <div className="completion-notice">
            Test completed! View your results.
          </div>
        )}
      </div>
    </div>
  );
};

export default TypingArea;