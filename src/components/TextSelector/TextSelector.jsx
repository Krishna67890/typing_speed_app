import React, { useState, useEffect } from 'react';
import './TextSelector.css';

const TextSelector = ({
  textOptions,
  selectedText,
  onTextSelect,
  onSaveCustomText,
  onDeleteCustomText,
  difficulty,
  includePunctuation,
  includeNumbers,
  practiceMode
}) => {
  const [activeTab, setActiveTab] = useState('predefined');
  const [customText, setCustomText] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [editMode, setEditMode] = useState(null);

  // Predefined text samples categorized by difficulty
  const predefinedTexts = {
    easy: [
      {
        id: 'easy-1',
        title: 'Basic Sentences',
        content: 'The quick brown fox jumps over the lazy dog. She sells seashells by the seashore.',
        difficulty: 'easy',
        wordCount: 16
      },
      {
        id: 'easy-2',
        title: 'Simple Paragraph',
        content: 'I enjoy reading books and watching movies. My favorite color is blue. The sun is shining brightly today.',
        difficulty: 'easy',
        wordCount: 19
      },
      {
        id: 'easy-3',
        title: 'Daily Routine',
        content: 'I wake up early every morning. After breakfast, I go to work. In the evening, I like to relax.',
        difficulty: 'easy',
        wordCount: 21
      }
    ],
    medium: [
      {
        id: 'medium-1',
        title: 'Technology Today',
        content: 'Modern technology has transformed how we communicate and work. Smartphones and computers are essential tools in our daily lives.',
        difficulty: 'medium',
        wordCount: 18
      },
      {
        id: 'medium-2',
        title: 'Nature Description',
        content: 'The forest was alive with the sounds of birds chirping and leaves rustling in the gentle breeze. Sunlight filtered through the canopy.',
        difficulty: 'medium',
        wordCount: 22
      },
      {
        id: 'medium-3',
        title: 'Learning Process',
        content: 'Learning new skills requires patience and consistent practice. The journey of mastery begins with small, regular efforts over time.',
        difficulty: 'medium',
        wordCount: 20
      }
    ],
    hard: [
      {
        id: 'hard-1',
        title: 'Scientific Concepts',
        content: 'Quantum mechanics describes nature at the smallest scales of energy levels of atoms and subatomic particles. It is fundamentally probabilistic.',
        difficulty: 'hard',
        wordCount: 23
      },
      {
        id: 'hard-2',
        title: 'Philosophical Text',
        content: 'The unexamined life is not worth living. True knowledge exists in knowing that you know nothing. Wisdom begins in wonder.',
        difficulty: 'hard',
        wordCount: 24
      },
      {
        id: 'hard-3',
        title: 'Technical Documentation',
        content: 'The algorithm utilizes a recursive approach with memoization to optimize time complexity. Space complexity remains linear relative to input size.',
        difficulty: 'hard',
        wordCount: 22
      }
    ]
  };

  const allPredefinedTexts = [
    ...predefinedTexts.easy,
    ...predefinedTexts.medium,
    ...predefinedTexts.hard
  ];

  const filteredTexts = allPredefinedTexts.filter(text => {
    const matchesDifficulty = filterDifficulty === 'all' || text.difficulty === filterDifficulty;
    const matchesSearch = text.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         text.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDifficulty && matchesSearch;
  });

  const customTexts = textOptions.filter(text => text.custom);

  const handleSaveCustomText = () => {
    if (customText.trim().length < 10) {
      alert('Please enter at least 10 characters for your custom text.');
      return;
    }

    if (!customTitle.trim()) {
      alert('Please enter a title for your custom text.');
      return;
    }

    const wordCount = customText.trim().split(/\s+/).length;

    const textData = {
      id: editMode || `custom-${Date.now()}`,
      title: customTitle,
      content: customText,
      difficulty: 'custom',
      custom: true,
      wordCount
    };

    onSaveCustomText(textData);
    setCustomText('');
    setCustomTitle('');
    setEditMode(null);
    
    if (editMode) {
      alert('Text updated successfully!');
    } else {
      alert('Custom text saved successfully!');
    }
  };

  const handleEditText = (text) => {
    setCustomText(text.content);
    setCustomTitle(text.title);
    setEditMode(text.id);
    setActiveTab('custom');
  };

  const handleDeleteText = (id) => {
    if (window.confirm('Are you sure you want to delete this custom text?')) {
      onDeleteCustomText(id);
    }
  };

  const calculateTextStats = (text) => {
    const words = text.split(/\s+/).filter(word => word.length > 0);
    const characters = text.replace(/\s+/g, '').length;
    const sentences = text.split(/[.!?]+/).filter(s => s.length > 0).length;
    
    return { words: words.length, characters, sentences };
  };

  const textStats = calculateTextStats(customText);

  return (
    <div className="text-selector">
      <div className="selector-header">
        <h3>Select Practice Text</h3>
        <div className="selector-tabs">
          <button 
            className={`tab ${activeTab === 'predefined' ? 'active' : ''}`}
            onClick={() => setActiveTab('predefined')}
          >
            📚 Predefined
          </button>
          <button 
            className={`tab ${activeTab === 'custom' ? 'active' : ''}`}
            onClick={() => setActiveTab('custom')}
          >
            ✏️ Custom
          </button>
        </div>
      </div>

      <div className="selector-content">
        {activeTab === 'predefined' && (
          <div className="predefined-texts">
            <div className="filter-controls">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search texts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <span className="search-icon">🔍</span>
              </div>
              
              <div className="difficulty-filter">
                <label>Filter by difficulty:</label>
                <select 
                  value={filterDifficulty} 
                  onChange={(e) => setFilterDifficulty(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Levels</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            <div className="texts-grid">
              {filteredTexts.length > 0 ? (
                filteredTexts.map((text) => (
                  <div 
                    key={text.id} 
                    className={`text-card ${selectedText?.id === text.id ? 'selected' : ''} ${text.difficulty}`}
                    onClick={() => onTextSelect(text)}
                  >
                    <div className="card-header">
                      <h4>{text.title}</h4>
                      <span className={`difficulty-badge ${text.difficulty}`}>
                        {text.difficulty}
                      </span>
                    </div>
                    <p className="text-preview">
                      {text.content.length > 100 
                        ? text.content.substring(0, 100) + '...' 
                        : text.content
                      }
                    </p>
                    <div className="card-footer">
                      <span className="word-count">{text.wordCount} words</span>
                      <button 
                        className="preview-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowPreview(text);
                        }}
                      >
                        👁️ Preview
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-results">
                  <p>No texts found matching your criteria.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'custom' && (
          <div className="custom-texts">
            <div className="custom-editor">
              <div className="editor-header">
                <input
                  type="text"
                  placeholder="Enter text title..."
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="title-input"
                />
                <div className="editor-stats">
                  <span>Words: {textStats.words}</span>
                  <span>Chars: {textStats.characters}</span>
                  <span>Sentences: {textStats.sentences}</span>
                </div>
              </div>

              <textarea
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Type or paste your custom text here... You can use this for specific practice like code snippets, quotes, or any text you want to master."
                className="text-area"
                rows="6"
              />

              <div className="editor-actions">
                <button 
                  onClick={handleSaveCustomText}
                  disabled={customText.length < 10 || !customTitle.trim()}
                  className="save-btn"
                >
                  {editMode ? 'Update Text' : 'Save Text'}
                </button>
                
                {editMode && (
                  <button 
                    onClick={() => {
                      setCustomText('');
                      setCustomTitle('');
                      setEditMode(null);
                    }}
                    className="cancel-btn"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </div>

            {customTexts.length > 0 && (
              <div className="saved-texts">
                <h4>Your Saved Texts</h4>
                <div className="saved-texts-list">
                  {customTexts.map((text) => (
                    <div key={text.id} className="saved-text-item">
                      <div className="saved-text-info">
                        <h5>{text.title}</h5>
                        <span className="word-count">{text.wordCount} words</span>
                      </div>
                      <div className="saved-text-actions">
                        <button 
                          onClick={() => onTextSelect(text)}
                          className="use-btn"
                          disabled={practiceMode === 'time'}
                        >
                          Use
                        </button>
                        <button 
                          onClick={() => handleEditText(text)}
                          className="edit-btn"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDeleteText(text.id)}
                          className="delete-btn"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {showPreview && (
        <div className="text-preview-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{showPreview.title}</h3>
              <span className={`difficulty-badge ${showPreview.difficulty}`}>
                {showPreview.difficulty}
              </span>
              <button 
                className="close-btn"
                onClick={() => setShowPreview(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <p>{showPreview.content}</p>
            </div>
            <div className="modal-footer">
              <span className="word-count">{showPreview.wordCount} words</span>
              <button 
                onClick={() => {
                  onTextSelect(showPreview);
                  setShowPreview(false);
                }}
                className="select-btn"
              >
                Select Text
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedText && (
        <div className="selected-text-info">
          <h4>Selected Text: {selectedText.title}</h4>
          <p className="selected-preview">
            {selectedText.content.length > 150 
              ? selectedText.content.substring(0, 150) + '...' 
              : selectedText.content
            }
          </p>
          <button 
            onClick={() => onTextSelect(null)}
            className="clear-selection-btn"
          >
            Clear Selection
          </button>
        </div>
      )}
    </div>
  );
};

export default TextSelector;