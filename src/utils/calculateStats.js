// src/utils/calculateStats.js
export const calculateWPM = (typedText, timeInSeconds) => {
  if (timeInSeconds === 0) return 0;
  
  // Average word length in English is ~5 characters
  const words = typedText.length / 5;
  const minutes = timeInSeconds / 60;
  
  return words / minutes;
};

export const calculateAccuracy = (typedText, originalText) => {
  if (typedText.length === 0) return 100;
  
  let correctChars = 0;
  const length = Math.min(typedText.length, originalText.length);
  
  for (let i = 0; i < length; i++) {
    if (typedText[i] === originalText[i]) {
      correctChars++;
    }
  }
  
  return (correctChars / typedText.length) * 100;
};