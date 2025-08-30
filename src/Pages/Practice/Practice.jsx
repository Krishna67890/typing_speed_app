// Practice.jsx
import React, { useState, useEffect, useCallback } from 'react';
import TypingArea from '../../components/TypingArea/TypingArea';
import Results from '../../components/Results/Results';
import PracticeSettings from '../../components/PracticeSettings/PracticeSettings';
import PracticeStats from '../../components/PracticeStats/PracticeStats';
import TextSelector from '../../components/TextSelector/TextSelector';
import './Practice.css';

const Practice = () => {
  const [practiceState, setPracticeState] = useState('settings'); // 'settings', 'practicing', 'results'
  const [textOptions, setTextOptions] = useState([]);
  const [selectedText, setSelectedText] = useState(null);
  const [timeLimit, setTimeLimit] = useState(60);
  const [wordCount, setWordCount] = useState(50);
  const [difficulty, setDifficulty] = useState('medium');
  const [includePunctuation, setIncludePunctuation] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [practiceMode, setPracticeMode] = useState('time'); // 'time' or 'words'
  const [practiceStats, setPracticeStats] = useState({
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
  const [testResults, setTestResults] = useState(null);

  // Load practice data from localStorage on component mount
  useEffect(() => {
    const loadPracticeData = () => {
      try {
        const savedTextOptions = localStorage.getItem('typingPracticeTextOptions');
        if (savedTextOptions) {
          const parsedTexts = JSON.parse(savedTextOptions);
          setTextOptions(parsedTexts);
          
          // If there are texts, select the first one by default
          if (parsedTexts.length > 0 && !selectedText) {
            setSelectedText(parsedTexts[0]);
          }
        }

        const savedStats = localStorage.getItem('typingPracticeStats');
        if (savedStats) {
          setPracticeStats(JSON.parse(savedStats));
        }

        const savedRecentResults = localStorage.getItem('typingRecentResults');
        if (savedRecentResults) {
          setRecentResults(JSON.parse(savedRecentResults));
        }

        const savedSettings = localStorage.getItem('typingPracticeSettings');
        if (savedSettings) {
          const settings = JSON.parse(savedSettings);
          setTimeLimit(settings.timeLimit || 60);
          setWordCount(settings.wordCount || 50);
          setDifficulty(settings.difficulty || 'medium');
          setIncludePunctuation(settings.includePunctuation !== false);
          setIncludeNumbers(settings.includeNumbers || false);
          setPracticeMode(settings.practiceMode || 'time');
        }
      } catch (error) {
        console.error('Error loading practice data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPracticeData();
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
        practiceMode
      };
      localStorage.setItem('typingPracticeSettings', JSON.stringify(settings));
    }
  }, [timeLimit, wordCount, difficulty, includePunctuation, includeNumbers, practiceMode, isLoading]);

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
    localStorage.setItem('typingPracticeTextOptions', JSON.stringify(newTextOptions));
  }, [textOptions]);

  // Delete custom text
  const deleteCustomText = useCallback((id) => {
    const newTextOptions = textOptions.filter(text => text.id !== id);
    setTextOptions(newTextOptions);
    localStorage.setItem('typingPracticeTextOptions', JSON.stringify(newTextOptions));
    
    // If the deleted text was selected, clear selection or select another text
    if (selectedText && selectedText.id === id) {
      if (newTextOptions.length > 0) {
        setSelectedText(newTextOptions[0]); // Select the first available text
      } else {
        setSelectedText(null);
      }
    }
  }, [textOptions, selectedText]);

  // Update practice stats when a test is completed
  const updatePracticeStats = useCallback((newResult) => {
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
        totalPracticeTime: practiceStats.totalPracticeTime + (newResult.time || 0),
        consistency: Math.round(consistency)
      };
      
      setPracticeStats(newStats);
      localStorage.setItem('typingPracticeStats', JSON.stringify(newStats));
    }
  }, [recentResults, sessionResults, practiceStats]);

  const handleTestComplete = useCallback((results) => {
    setTestResults(results);
    updatePracticeStats(results);
    setPracticeState('results');
  }, [updatePracticeStats]);

  const startPractice = useCallback(() => {
    if (practiceMode === 'time' || (practiceMode === 'words' && selectedText)) {
      setPracticeState('practicing');
    }
  }, [selectedText, practiceMode]);

  const resetPractice = useCallback(() => {
    setPracticeState('settings');
    setTestResults(null);
  }, []);

  const handleTextSelect = useCallback((text) => {
    setSelectedText(text);
  }, []);

  if (isLoading) {
    return (
      <div className="practice-container">
        <div className="loading-spinner"></div>
        <p>Loading your practice settings...</p>
      </div>
    );
  }

  return (
    <div className="practice-container">
      <div className="practice-header">
        <h1>Practice Mode</h1>
        <p>Improve your typing skills with customized practice sessions</p>
      </div>

      {practiceState === 'settings' && (
        <div className="practice-setup">
          <div className="setup-content">
            <div className="settings-section">
              <PracticeSettings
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
                practiceMode={practiceMode}
                setPracticeMode={setPracticeMode}
              />
            </div>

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
                practiceMode={practiceMode}
              />
            </div>

            <div className="start-practice-section">
              <button 
                onClick={startPractice} 
                className="start-practice-btn"
                disabled={practiceMode === 'words' && !selectedText}
              >
                {practiceMode === 'words' && !selectedText ? 'Select a Text First' : 'Start Practice'}
              </button>
            </div>
          </div>

          <div className="practice-stats-section">
            <PracticeStats 
              stats={practiceStats}
              recentResults={recentResults}
              sessionResults={sessionResults}
            />
          </div>
        </div>
      )}

      {practiceState === 'practicing' && (
        <div className="practice-typing">
          <TypingArea
            onTestComplete={handleTestComplete}
            timeLimit={practiceMode === 'time' ? timeLimit : null}
            wordCount={practiceMode === 'words' ? wordCount : null}
            customText={selectedText ? selectedText.content : null}
            difficulty={difficulty}
            includePunctuation={includePunctuation}
            includeNumbers={includeNumbers}
            mode="practice"
          />
          <button onClick={resetPractice} className="back-to-settings-btn">
            Back to Settings
          </button>
        </div>
      )}

      {practiceState === 'results' && testResults && (
        <div className="practice-results">
          <Results
            stats={testResults}
            onRestart={startPractice}
            onNewTest={resetPractice}
            showDetails={true}
          />
        </div>
      )}
    </div>
  );
};

export default Practice;