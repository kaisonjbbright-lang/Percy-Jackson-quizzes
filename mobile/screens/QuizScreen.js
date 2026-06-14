import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { quizQuestions, getQuestionsByCategory } from '../../shared/quizData';

export default function QuizScreen({ navigation, route }) {
  const { category } = route.params;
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
    } else {
      Alert.alert('Please select an answer');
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
      navigation.navigate('Results', {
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
      <SafeAreaView style={styles.container}>
        <Text style={styles.centerText}>No questions available for this category.</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Return to Home</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const question = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.header}>{category}</Text>
        <Text style={styles.questionCounter}>
          Question {currentQuestionIndex + 1} of {questions.length}
        </Text>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        <View style={styles.questionCard}>
          <Text style={styles.questionText}>{question.question}</Text>

          <View style={styles.optionsContainer}>
            {question.options.map((option, index) => {
              let optionStyle = [styles.option];
              if (selectedAnswer === index) {
                optionStyle.push(styles.optionSelected);
              }
              if (answered) {
                if (index === question.correct) {
                  optionStyle.push(styles.optionCorrect);
                } else if (selectedAnswer === index && selectedAnswer !== question.correct) {
                  optionStyle.push(styles.optionIncorrect);
                }
              }

              return (
                <TouchableOpacity
                  key={index}
                  style={optionStyle}
                  onPress={() => handleAnswerSelect(index)}
                  disabled={answered}
                >
                  <Text style={styles.optionText}>{option}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {answered && (
            <View style={styles.explanationBox}>
              <Text style={styles.explanationText}>
                <Text style={styles.explanationLabel}>Explanation: </Text>
                {question.explanation}
              </Text>
              <Text style={selectedAnswer === question.correct ? styles.correctText : styles.incorrectText}>
                {selectedAnswer === question.correct ? '✓ Correct!' : '✗ Incorrect'}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.secondaryButtonText}>Quit</Text>
          </TouchableOpacity>
          {!answered ? (
            <TouchableOpacity
              style={[styles.button, selectedAnswer === null && styles.buttonDisabled]}
              onPress={handleSubmitAnswer}
              disabled={selectedAnswer === null}
            >
              <Text style={styles.buttonText}>Submit Answer</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.button]}
              onPress={handleNext}
            >
              <Text style={styles.buttonText}>
                {currentQuestionIndex === questions.length - 1 ? 'See Results' : 'Next Question'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  questionCounter: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#ddd',
    borderRadius: 4,
    marginBottom: 20,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#667eea',
  },
  questionCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 2,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
    lineHeight: 26,
  },
  optionsContainer: {
    gap: 10,
    marginBottom: 20,
  },
  option: {
    padding: 15,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: 'white',
  },
  optionSelected: {
    borderColor: '#667eea',
    backgroundColor: '#e8eaf6',
  },
  optionCorrect: {
    borderColor: '#4caf50',
    backgroundColor: '#e8f5e9',
  },
  optionIncorrect: {
    borderColor: '#f44336',
    backgroundColor: '#ffebee',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  explanationBox: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
  },
  explanationText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 10,
  },
  explanationLabel: {
    fontWeight: 'bold',
  },
  correctText: {
    color: '#4caf50',
    fontWeight: 'bold',
    fontSize: 14,
  },
  incorrectText: {
    color: '#f44336',
    fontWeight: 'bold',
    fontSize: 14,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  button: {
    flex: 1,
    backgroundColor: '#667eea',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#ddd',
  },
  secondaryButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold',
  },
  centerText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
});