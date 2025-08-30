import React, { useState, useEffect } from 'react';
import './Tips.css';

const Tips = () => {
  const [activeCategory, setActiveCategory] = useState('posture');
  const [expandedTip, setExpandedTip] = useState(null);
  const [completedTips, setCompletedTips] = useState(new Set());
  const [bookmarkedTips, setBookmarkedTips] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [showBookmarks, setShowBookmarks] = useState(false);

  const typingProverbs = [
    "Practice makes perfect - especially in typing.",
    "Slow and steady wins the typing race.",
    "A journey of a thousand words begins with a single keystroke.",
    "Don't type faster than your fingers can think.",
    "Accuracy first, speed will follow.",
    "The best time to practice typing was yesterday. The next best time is now.",
    "Good typing is not about speed, but about rhythm and precision.",
    "Every expert typist was once a beginner who never gave up."
  ];

  const [currentProverb, setCurrentProverb] = useState(typingProverbs[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * typingProverbs.length);
      setCurrentProverb(typingProverbs[randomIndex]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const typingTips = {
    posture: [
      {
        id: 'posture-1',
        title: "Proper Sitting Position",
        content: "Sit up straight with your feet flat on the floor. Keep your elbows at a 90-degree angle and your wrists straight. Your screen should be at eye level to avoid neck strain.",
        benefits: "Reduces back pain, improves breathing, increases typing endurance",
        difficulty: "beginner",
        practiceTime: "5 minutes daily",
        image: "🧘"
      },
      {
        id: 'posture-2',
        title: "Desk and Chair Height",
        content: "Adjust your chair so your forearms are parallel to the floor when typing. Your knees should be at a 90-degree angle with feet flat on the floor.",
        benefits: "Prevents shoulder strain, promotes better circulation",
        difficulty: "beginner",
        practiceTime: "2 minutes setup",
        image: "💺"
      }
    ],
    technique: [
      {
        id: 'tech-1',
        title: "Home Row Position",
        content: "Keep your fingers on the home row keys (ASDF for left hand, JKL; for right hand). This is the starting position for touch typing.",
        benefits: "Increases typing speed, reduces errors, builds muscle memory",
        difficulty: "intermediate",
        practiceTime: "10 minutes daily",
        image: "⌨️"
      },
      {
        id: 'tech-2',
        title: "Finger Placement",
        content: "Each finger is responsible for specific keys. Thumbs handle the spacebar. Index fingers cover multiple keys for efficiency.",
        benefits: "Distributes workload evenly, prevents fatigue",
        difficulty: "intermediate",
        practiceTime: "15 minutes daily",
        image: "👆"
      }
    ],
    practice: [
      {
        id: 'practice-1',
        title: "Consistent Practice",
        content: "Aim for 15-30 minutes of focused practice daily rather than long sporadic sessions. Consistency builds muscle memory effectively.",
        benefits: "Faster skill acquisition, better retention, steady improvement",
        difficulty: "beginner",
        practiceTime: "Daily routine",
        image: "📅"
      },
      {
        id: 'practice-2',
        title: "Use All Fingers",
        content: "Learn to use all your fingers rather than just a few. Each finger should be responsible for specific keys.",
        benefits: "Maximizes efficiency, reduces finger fatigue",
        difficulty: "advanced",
        practiceTime: "20 minutes daily",
        image: "✋"
      }
    ],
    health: [
      {
        id: 'health-1',
        title: "Take Regular Breaks",
        content: "Follow the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds. Take a 5-minute break every hour.",
        benefits: "Reduces eye strain, prevents stiffness, improves circulation",
        difficulty: "beginner",
        practiceTime: "Throughout day",
        image: "⏱️"
      },
      {
        id: 'health-2',
        title: "Hand and Wrist Exercises",
        content: "Perform simple stretches before and during typing sessions. Rotate your wrists, stretch your fingers to prevent strain.",
        benefits: "Prevents repetitive strain injuries, improves flexibility",
        difficulty: "intermediate",
        practiceTime: "3 minutes hourly",
        image: "🤲"
      }
    ]
  };

  const categories = [
    { id: 'posture', name: 'Posture & Setup', icon: '🧘', color: '#4f46e5' },
    { id: 'technique', name: 'Typing Technique', icon: '⌨️', color: '#059669' },
    { id: 'practice', name: 'Practice Methods', icon: '📚', color: '#dc2626' },
    { id: 'health', name: 'Health & Safety', icon: '💪', color: '#ea580c' }
  ];

  const toggleTip = (tipId) => {
    setExpandedTip(expandedTip === tipId ? null : tipId);
  };

  const markAsCompleted = (tipId, e) => {
    e.stopPropagation();
    setCompletedTips(prev => {
      const newSet = new Set(prev);
      if (newSet.has(tipId)) {
        newSet.delete(tipId);
      } else {
        newSet.add(tipId);
      }
      return newSet;
    });
  };

  const toggleBookmark = (tipId, e) => {
    e.stopPropagation();
    setBookmarkedTips(prev => {
      const newSet = new Set(prev);
      if (newSet.has(tipId)) {
        newSet.delete(tipId);
      } else {
        newSet.add(tipId);
      }
      return newSet;
    });
  };

  const getFilteredTips = () => {
    let tips = [];
    Object.values(typingTips).forEach(categoryTips => {
      tips = [...tips, ...categoryTips];
    });

    if (showBookmarks) {
      tips = tips.filter(tip => bookmarkedTips.has(tip.id));
    }

    if (searchTerm) {
      tips = tips.filter(tip =>
        tip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tip.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tip.benefits.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return tips;
  };

  const getCategoryTips = () => {
    if (searchTerm || showBookmarks) {
      return getFilteredTips();
    }
    return typingTips[activeCategory] || [];
  };

  const getProgress = () => {
    const totalTips = Object.values(typingTips).flat().length;
    const completed = completedTips.size;
    return Math.round((completed / totalTips) * 100);
  };

  return (
    <div className="tips-page">
      <div className="container">
        <div className="tips-header">
          <h1>Master Your Typing Skills</h1>
          <p className="proverb-display">"{currentProverb}"</p>
        </div>

        <div className="controls-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search tips..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <button
            className={`bookmark-toggle ${showBookmarks ? 'active' : ''}`}
            onClick={() => setShowBookmarks(!showBookmarks)}
          >
            ⭐ {showBookmarks ? 'Show All' : 'Show Bookmarks'} ({bookmarkedTips.size})
          </button>
        </div>

        <div className="progress-display">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${getProgress()}%` }}
            ></div>
          </div>
          <span className="progress-text">
            Mastery Progress: {getProgress()}% ({completedTips.size} tips completed)
          </span>
        </div>

        {!searchTerm && !showBookmarks && (
          <div className="category-selector">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
                style={{ '--color': category.color }}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>
        )}

        <div className="tips-container">
          <div className="tips-grid">
            {getCategoryTips().map((tip) => (
              <div 
                key={tip.id}
                className={`tip-card ${expandedTip === tip.id ? 'expanded' : ''} ${
                  completedTips.has(tip.id) ? 'completed' : ''
                }`}
              >
                <div className="tip-header" onClick={() => toggleTip(tip.id)}>
                  <div className="tip-image">{tip.image}</div>
                  <div className="tip-info">
                    <h3>{tip.title}</h3>
                    <div className="tip-meta">
                      <span className={`difficulty-badge ${tip.difficulty}`}>
                        {tip.difficulty}
                      </span>
                      <span className="practice-time">⏰ {tip.practiceTime}</span>
                    </div>
                  </div>
                  <div className="tip-actions">
                    <button
                      className={`bookmark-btn ${bookmarkedTips.has(tip.id) ? 'bookmarked' : ''}`}
                      onClick={(e) => toggleBookmark(tip.id, e)}
                    >
                      ⭐
                    </button>
                    <button
                      className={`complete-btn ${completedTips.has(tip.id) ? 'completed' : ''}`}
                      onClick={(e) => markAsCompleted(tip.id, e)}
                    >
                      {completedTips.has(tip.id) ? '✓' : '○'}
                    </button>
                    <button className="expand-btn">
                      {expandedTip === tip.id ? '−' : '+'}
                    </button>
                  </div>
                </div>
                
                {expandedTip === tip.id && (
                  <div className="tip-content">
                    <div className="content-wrapper">
                      <p>{tip.content}</p>
                      
                      <div className="benefits-section">
                        <h4>✨ Benefits:</h4>
                        <p>{tip.benefits}</p>
                      </div>

                      <div className="action-buttons">
                        <button className="practice-btn">
                          🎯 Practice Now
                        </button>
                        <button className="remind-btn">
                          ⏰ Set Reminder
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {getCategoryTips().length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No tips found</h3>
            <p>Try adjusting your search or browse all categories</p>
          </div>
        )}

        <div className="stats-section">
          <div className="stat-card">
            <h3>Total Tips</h3>
            <div className="stat-number">{Object.values(typingTips).flat().length}</div>
          </div>
          <div className="stat-card">
            <h3>Completed</h3>
            <div className="stat-number">{completedTips.size}</div>
          </div>
          <div className="stat-card">
            <h3>Bookmarked</h3>
            <div className="stat-number">{bookmarkedTips.size}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tips;