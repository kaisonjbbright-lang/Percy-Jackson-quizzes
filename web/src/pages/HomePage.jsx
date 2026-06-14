import React from 'react';

const categories = [
  'Character Knowledge',
  'Plot & Story Arcs',
  'Mythology & Gods',
  'Camp Half-Blood',
  'Monsters & Creatures',
  'Quotes & Memorable Moments'
];

function HomePage({ onStartQuiz }) {
  return (
    <div className="container">
      <h1>⚡ Percy Jackson Quiz</h1>
      <p className="subtitle">Test your knowledge of the Percy Jackson universe!</p>
      
      <p style={{ marginBottom: 20, color: '#666' }}>Choose a category to start:</p>
      
      <div className="category-grid">
        {categories.map(category => (
          <button
            key={category}
            className="category-btn"
            onClick={() => onStartQuiz(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 40, padding: 20, backgroundColor: '#f5f5f5', borderRadius: 10 }}>
        <h3>How it Works:</h3>
        <p>Select a category and answer 10 questions from that topic. Each correct answer earns you points. Try to get the highest score!</p>
      </div>
    </div>
  );
}

export default HomePage;