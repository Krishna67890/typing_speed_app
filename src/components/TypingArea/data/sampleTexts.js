// src/components/TypingArea/data/sampleTexts.js

export const textCategories = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard',
  PROGRAMMING: 'programming',
  LITERATURE: 'literature',
  TECHNICAL: 'technical'
};

export const difficultyLevels = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
  EXPERT: 'expert'
};

export const sampleTexts = [
  {
    id: 1,
    category: 'easy',
    difficulty: 'beginner',
    title: "Basic Sentences",
    text: "The quick brown fox jumps over the lazy dog. She sells seashells by the seashore.",
    wordCount: 16,
    avgWordLength: 4.2,
    containsPunctuation: true,
    language: "english"
  },
  {
    id: 2,
    category: 'medium',
    difficulty: 'intermediate',
    title: "Everyday Conversation",
    text: "I was wondering if you'd like to join me for dinner this weekend? We could try that new Italian restaurant downtown.",
    wordCount: 21,
    avgWordLength: 4.1,
    containsPunctuation: true,
    language: "english"
  },
  {
    id: 3,
    category: 'hard',
    difficulty: 'advanced',
    title: "Complex Narrative",
    text: "Notwithstanding the inclement weather, the determined expedition proceeded through the treacherous terrain.",
    wordCount: 12,
    avgWordLength: 7.8,
    containsPunctuation: true,
    language: "english"
  },
  {
    id: 4,
    category: 'programming',
    difficulty: 'intermediate',
    title: "JavaScript Function",
    text: "function calculateFibonacci(n) { if (n <= 1) return n; return calculateFibonacci(n - 1) + calculateFibonacci(n - 2); }",
    wordCount: 15,
    avgWordLength: 8.3,
    containsPunctuation: true,
    containsSpecialChars: true,
    language: "javascript"
  },
  {
    id: 5,
    category: 'literature',
    difficulty: 'advanced',
    title: "Classic Literature",
    text: "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness.",
    wordCount: 24,
    avgWordLength: 4.3,
    containsPunctuation: true,
    source: "A Tale of Two Cities",
    author: "Charles Dickens"
  }
];

// Utility functions
export const getTextsByCategory = (category) => {
  return sampleTexts.filter(text => text.category === category);
};

export const getTextsByDifficulty = (difficulty) => {
  return sampleTexts.filter(text => text.difficulty === difficulty);
};

export const getRandomText = () => {
  return sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
};

export const getTextsByWordCount = (minWords, maxWords) => {
  return sampleTexts.filter(text => 
    text.wordCount >= minWords && text.wordCount <= maxWords
  );
};

export const getTextsWithSpecialChars = () => {
  return sampleTexts.filter(text => text.containsSpecialChars);
};

export const calculateTextDifficulty = (text) => {
  const wordLengthWeight = 0.4;
  const wordCountWeight = 0.3;
  const specialCharsWeight = 0.3;
  
  let score = 0;
  score += (text.avgWordLength / 10) * wordLengthWeight;
  score += (text.wordCount / 50) * wordCountWeight;
  score += text.containsSpecialChars ? specialCharsWeight : 0;
  
  return Math.min(1, score);
};