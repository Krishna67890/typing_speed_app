// src/hooks/useTypingTest.js
import { useState, useEffect, useCallback, useRef } from 'react';
import { calculateWPM, calculateAccuracy } from '../utils/calculateStats';

const useTypingTest = (initialText, duration, onTestComplete) => {
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [typingStats, setTypingStats] = useState({
    wpm: 0,
    accuracy: 100,
    correctChars: 0,
    incorrectChars: 0
  });
  const [testActive, setTestActive] = useState(false);
  const intervalRef = useRef(null);

  const startTest = useCallback(() => {
    setStartTime(Date.now());
    setTestActive(true);
    setUserInput('');
    setElapsedTime(0);
    
    intervalRef.current = setInterval(() => {
      setElapsedTime(prev => {
        const newTime = prev + 1;
        if (newTime >= duration) {
          completeTest();
          return duration;
        }
        return newTime;
      });
    }, 1000);
  }, [duration]);

  const completeTest = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    const totalTime = elapsedTime;
    const wpm = calculateWPM(userInput, totalTime);
    const accuracy = calculateAccuracy(userInput, initialText);
    
    setTypingStats({
      wpm,
      accuracy,
      correctChars: userInput.split('').filter((char, i) => char === initialText[i]).length,
      incorrectChars: userInput.split('').filter((char, i) => char !== initialText[i]).length
    });
    
    setTestActive(false);
    
    if (onTestComplete) {
      onTestComplete({
        wpm,
        accuracy,
        correctChars: userInput.split('').filter((char, i) => char === initialText[i]).length,
        incorrectChars: userInput.split('').filter((char, i) => char !== initialText[i]).length,
        time: totalTime
      });
    }
  }, [userInput, initialText, elapsedTime, onTestComplete]);

  const handleInput = useCallback((e) => {
    if (!testActive && userInput === '') {
      startTest();
    }
    
    const value = e.target.value;
    
    if (value.length <= initialText.length) {
      setUserInput(value);
      
      if (testActive) {
        const currentTime = (Date.now() - startTime) / 1000;
        const wpm = calculateWPM(value, currentTime);
        const accuracy = calculateAccuracy(value, initialText);
        
        setTypingStats({
          wpm,
          accuracy,
          correctChars: value.split('').filter((char, i) => char === initialText[i]).length,
          incorrectChars: value.split('').filter((char, i) => char !== initialText[i]).length
        });
      }
    }
    
    if (value.length === initialText.length && testActive) {
      completeTest();
    }
  }, [testActive, initialText, startTime, completeTest, startTest, userInput]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    userInput,
    handleInput,
    typingStats,
    elapsedTime,
    testActive,
    startTest
  };
};

export default useTypingTest;