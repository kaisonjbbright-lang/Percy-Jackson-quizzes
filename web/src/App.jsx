import React, { useState } from 'react';
import './App.css';
import HomePage from './pages/HomePage';
import QuizPage from './pages/QuizPage';
import ResultsPage from './pages/ResultsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [quizResults, setQuizResults] = useState(null);

  const handleStartQuiz = (category) => {
    setSelectedCategory(category);
    setCurrentPage('quiz');
  };

  const handleQuizComplete = (results) => {
    setQuizResults(results);
    setCurrentPage('results');
  };

  const handleReturnHome = () => {
    setCurrentPage('home');
    setSelectedCategory(null);
    setQuizResults(null);
  };

  return (
    <div className="App">
      {currentPage === 'home' && (
        <HomePage onStartQuiz={handleStartQuiz} />
      )}
      {currentPage === 'quiz' && (
        <QuizPage 
          category={selectedCategory} 
          onComplete={handleQuizComplete}
          onCancel={handleReturnHome}
        />
      )}
      {currentPage === 'results' && (
        <ResultsPage 
          results={quizResults}
          onReturnHome={handleReturnHome}
        />
      )}
    </div>
  );
}

export default App;