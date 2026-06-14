import React from 'react';

function ResultsPage({ results, onReturnHome }) {
  const getGrade = (score) => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  const getMessage = (score) => {
    if (score >= 90) return '🏆 Outstanding! You are a true Percy Jackson expert!';
    if (score >= 80) return '⭐ Great job! You know your stuff!';
    if (score >= 70) return '👍 Good effort! Keep learning!';
    if (score >= 60) return '📚 Nice try! Study up and try again!';
    return '🎯 Keep practicing! You\'ll get there!';
  };

  const grade = getGrade(results.score);
  const message = getMessage(results.score);

  return (
    <div className="container">
      <h1>Quiz Complete!</h1>
      <p style={{ color: '#666', marginBottom: 30 }}>{results.category}</p>

      <div style={{ backgroundColor: '#f5f5f5', padding: 30, borderRadius: 10, marginBottom: 30 }}>
        <div className="score-display">{results.score.toFixed(1)}%</div>
        <p style={{ fontSize: '1.5em', marginBottom: 15 }}>Grade: <strong style={{ color: '#667eea' }}>{grade}</strong></p>
        <p className="results-message">{message}</p>
        
        <div style={{ marginTop: 20, fontSize: '1.1em', color: '#666' }}>
          <p>✓ Correct: <strong>{results.correctCount}</strong></p>
          <p>Total Questions: <strong>{results.totalQuestions}</strong></p>
        </div>
      </div>

      <div style={{ marginBottom: 30 }}>
        <h3 style={{ marginBottom: 20 }}>Review Your Answers:</h3>
        <div style={{ maxHeight: 300, overflowY: 'auto', textAlign: 'left' }}>
          {results.answers.map((answer, index) => (
            <div
              key={index}
              style={{
                padding: 10,
                marginBottom: 10,
                borderLeft: `4px solid ${answer.correct ? '#4caf50' : '#f44336'}`,
                backgroundColor: answer.correct ? '#e8f5e9' : '#ffebee',
                borderRadius: 4
              }}
            >
              <p style={{ marginBottom: 5, fontWeight: 'bold' }}>
                Question {index + 1}: {answer.correct ? '✓ Correct' : '✗ Incorrect'}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="button-group">
        <button className="btn btn-primary" onClick={onReturnHome}>
          Try Another Quiz
        </button>
      </div>
    </div>
  );
}

export default ResultsPage;