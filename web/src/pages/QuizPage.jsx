import React, { useState, useEffect } from 'react';
import { quizQuestions, getQuestionsByCategory } from '../../../shared/quizData';

function QuizPage({ category, onComplete, onCancel }) {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    const categoryQuestions = getQuestionsByCategory(category);
    const selected = categoryQuestions.slice(0, 10);
    setQuestions(selected.length > 0 ? selected : []);
  }, [category]);

  const handleAnswerSelect = (optionIndex) => {
    if (!answered) {
      setSelectedAnswer(optionIndex);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer !== null) {
      const question = questions[currentQuestionIndex];
      setAnswers([...answers, {
        questionId: question.id,
        selectedOption: selectedAnswer,
        correct: question.correct === selectedAnswer
      }]);
      setAnswered(true);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      // Quiz complete
      const correctCount = answers.filter(a => a.correct).length;
      const score = (correctCount / answers.length) * 100;
      onComplete({
        score,
        correctCount,
        totalQuestions: answers.length,
        category,
        answers
      });
    }
  };

  if (questions.length === 0) {
    return (
      <div className="container">
        <p>No questions available for this category.</p>
        <button className="btn btn-primary" onClick={onCancel}>
          Return to Home
        </button>
      </div>
    );
  }

  const question = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="container">
      <h2>{category}</h2>
      <p style={{ color: '#666', marginBottom: 20 }}>
        Question {currentQuestionIndex + 1} of {questions.length}
      </p>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="question-card">
        <p className="question-text">{question.question}</p>

        <div className="options">
          {question.options.map((option, index) => (
            <div
              key={index}
              className={`option ${selectedAnswer === index ? 'selected' : ''} ${
                answered && index === question.correct ? 'correct' : ''
              } ${answered && selectedAnswer === index && selectedAnswer !== question.correct ? 'incorrect' : ''}`}
              onClick={() => handleAnswerSelect(index)}
            >
              {option}
            </div>
          ))}
        </div>

        {answered && (
          <div style={{ marginTop: 20, padding: 15, backgroundColor: '#f0f0f0', borderRadius: 8 }}>
            <p style={{ color: '#333', marginBottom: 10 }}>
              <strong>Explanation:</strong> {question.explanation}
            </p>
            {selectedAnswer === question.correct ? (
              <p style={{ color: '#4caf50', fontWeight: 'bold' }}>✓ Correct!</p>
            ) : (
              <p style={{ color: '#f44336', fontWeight: 'bold' }}>✗ Incorrect</p>
            )}
          </div>
        )}
      </div>

      <div className="button-group">
        <button className="btn btn-secondary" onClick={onCancel}>
          Quit
        </button>
        {!answered ? (
          <button
            className="btn btn-primary"
            onClick={handleSubmitAnswer}
            disabled={selectedAnswer === null}
          >
            Submit Answer
          </button>
        ) : (
          <button className="btn btn-primary" onClick={handleNext}>
            {currentQuestionIndex === questions.length - 1 ? 'See Results' : 'Next Question'}
          </button>
        )}
      </div>
    </div>
  );
}

export default QuizPage;