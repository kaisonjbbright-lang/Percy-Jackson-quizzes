import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

export default function ResultsScreen({ navigation, route }) {
  const { score, correctCount, totalQuestions, category, answers } = route.params;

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

  const grade = getGrade(score);
  const message = getMessage(score);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Quiz Complete!</Text>
        <Text style={styles.category}>{category}</Text>

        <View style={styles.scoreBox}>
          <Text style={styles.scoreDisplay}>{score.toFixed(1)}%</Text>
          <View style={styles.gradeContainer}>
            <Text style={styles.gradeLabel}>Grade:</Text>
            <Text style={styles.grade}>{grade}</Text>
          </View>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>✓ Correct</Text>
              <Text style={styles.statValue}>{correctCount}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Total Questions</Text>
              <Text style={styles.statValue}>{totalQuestions}</Text>
            </View>
          </View>
        </View>

        <View style={styles.reviewSection}>
          <Text style={styles.reviewTitle}>Review Your Answers:</Text>
          <View style={styles.answersList}>
            {answers.map((answer, index) => (
              <View
                key={index}
                style={[
                  styles.answerItem,
                  answer.correct ? styles.answerItemCorrect : styles.answerItemIncorrect
                ]}
              >
                <Text style={styles.answerNumber}>Question {index + 1}</Text>
                <Text style={[
                  styles.answerStatus,
                  answer.correct ? styles.statusCorrect : styles.statusIncorrect
                ]}>
                  {answer.correct ? '✓ Correct' : '✗ Incorrect'}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.primaryButtonText}>Try Another Quiz</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  category: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  scoreBox: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 3,
    alignItems: 'center',
  },
  scoreDisplay: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 10,
  },
  gradeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  gradeLabel: {
    fontSize: 16,
    color: '#666',
    marginRight: 10,
  },
  grade: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#667eea',
  },
  message: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#667eea',
  },
  reviewSection: {
    marginBottom: 20,
  },
  reviewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  answersList: {
    gap: 10,
  },
  answerItem: {
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  answerItemCorrect: {
    backgroundColor: '#e8f5e9',
    borderLeftColor: '#4caf50',
  },
  answerItemIncorrect: {
    backgroundColor: '#ffebee',
    borderLeftColor: '#f44336',
  },
  answerNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  answerStatus: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  statusCorrect: {
    color: '#4caf50',
  },
  statusIncorrect: {
    color: '#f44336',
  },
  primaryButton: {
    backgroundColor: '#667eea',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
