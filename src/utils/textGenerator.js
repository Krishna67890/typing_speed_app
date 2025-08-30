// src/utils/textGenerator.js
import { sampleTexts } from '../data/sampleTexts';

export const generateText = (difficulty = 'medium') => {
  const difficultyTexts = sampleTexts[difficulty] || sampleTexts.medium;
  
  // Select a random text from the available options
  const randomIndex = Math.floor(Math.random() * difficultyTexts.length);
  return difficultyTexts[randomIndex];
};