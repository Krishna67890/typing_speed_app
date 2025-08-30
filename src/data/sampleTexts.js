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
    category: textCategories.EASY,
    difficulty: difficultyLevels.BEGINNER,
    title: "Basic Sentences",
    text: "The quick brown fox jumps over the lazy dog. She sells seashells by the seashore.",
    wordCount: 16,
    avgWordLength: 4.2,
    containsPunctuation: true,
    language: "english"
  },
  {
    id: 2,
    category: textCategories.MEDIUM,
    difficulty: difficultyLevels.INTERMEDIATE,
    title: "Everyday Conversation",
    text: "I was wondering if you'd like to join me for dinner this weekend? We could try that new Italian restaurant downtown. What do you think?",
    wordCount: 28,
    avgWordLength: 4.1,
    containsPunctuation: true,
    language: "english"
  },
  {
    id: 3,
    category: textCategories.HARD,
    difficulty: difficultyLevels.ADVANCED,
    title: "Complex Narrative",
    text: "Notwithstanding the inclement weather, the determined expedition proceeded through the treacherous terrain, meticulously documenting unprecedented geological formations while maintaining constant communication with headquarters.",
    wordCount: 21,
    avgWordLength: 7.8,
    containsPunctuation: true,
    language: "english"
  },
  {
    id: 4,
    category: textCategories.PROGRAMMING,
    difficulty: difficultyLevels.INTERMEDIATE,
    title: "JavaScript Function",
    text: "function calculateFibonacci(n) { if (n <= 1) return n; return calculateFibonacci(n - 1) + calculateFibonacci(n - 2); } // Recursive Fibonacci implementation",
    wordCount: 15,
    avgWordLength: 8.3,
    containsPunctuation: true,
    containsSpecialChars: true,
    language: "javascript"
  },
  {
    id: 5,
    category: textCategories.PROGRAMMING,
    difficulty: difficultyLevels.ADVANCED,
    title: "React Component",
    text: "const TypingArea = ({ onComplete, difficulty }) => { const [input, setInput] = useState(''); useEffect(() => { // Handle typing logic }, [input]); return <textarea onChange={(e) => setInput(e.target.value)} />; };",
    wordCount: 25,
    avgWordLength: 6.9,
    containsPunctuation: true,
    containsSpecialChars: true,
    language: "javascript"
  },
  {
    id: 6,
    category: textCategories.LITERATURE,
    difficulty: difficultyLevels.ADVANCED,
    title: "Classic Literature Excerpt",
    text: "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity.",
    wordCount: 36,
    avgWordLength: 4.3,
    containsPunctuation: true,
    source: "A Tale of Two Cities",
    author: "Charles Dickens"
  },
  {
    id: 7,
    category: textCategories.TECHNICAL,
    difficulty: difficultyLevels.EXPERT,
    title: "Scientific Abstract",
    text: "The quantum entanglement phenomenon demonstrates non-local correlations between particles, challenging classical notions of causality and suggesting profound implications for information theory and computational complexity.",
    wordCount: 24,
    avgWordLength: 8.6,
    containsPunctuation: true,
    domain: "quantum physics"
  },
  {
    id: 8,
    category: textCategories.HARD,
    difficulty: difficultyLevels.EXPERT,
    title: "Legal Document Excerpt",
    text: "Notwithstanding anything to the contrary contained herein, the parties hereto hereby mutually agree to indemnify and hold harmless each other from any and all claims, damages, or liabilities arising therefrom.",
    wordCount: 32,
    avgWordLength: 6.4,
    containsPunctuation: true,
    domain: "legal"
  }
];

// Utility functions for text selection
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

// Text analysis utilities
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

// Export default for easier imports
export default {
  sampleTexts,
  textCategories,
  difficultyLevels,
  getTextsByCategory,
  getTextsByDifficulty,
  getRandomText,
  getTextsByWordCount,
  getTextsWithSpecialChars,
  calculateTextDifficulty
};