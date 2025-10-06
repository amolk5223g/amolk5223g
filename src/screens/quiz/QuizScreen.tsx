import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, Button, ProgressBar, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { quizQuestions, subjects } from '../../data/quizData';
import Confetti from '../../components/Confetti';
import XPGainAnimation from '../../components/XPGainAnimation';
import { useGamification } from '../../context/GamificationContext';

export default function QuizScreen({ navigation }: any) {
  const { addXP, unlockAchievement, updateStreak } = useGamification();
  
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [quizCompleted, setQuizCompleted] = useState(false);
  
  // Animation states
  const [showConfetti, setShowConfetti] = useState(false);
  const [showXPGain, setShowXPGain] = useState(false);
  const [xpGained, setXpGained] = useState(0);

  const filteredQuestions = quizQuestions.filter(
    (q) => selectedSubject === 'All' || q.subject === selectedSubject
  );

  const currentQuestion = filteredQuestions[currentQuestionIndex];
  const totalQuestions = filteredQuestions.length;
  const progress = (currentQuestionIndex + 1) / totalQuestions;

  // Timer countdown
  useEffect(() => {
    if (quizStarted && !showExplanation && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showExplanation) {
      handleNextQuestion();
    }
  }, [timeLeft, quizStarted, showExplanation]);

  // Trigger confetti on quiz completion
  useEffect(() => {
    if (quizCompleted) {
      setShowConfetti(true);
      
      // Update streak
      updateStreak();
      
      // Unlock achievements
      const percentage = (answeredQuestions.length / totalQuestions) * 100;
      if (percentage === 100) {
        unlockAchievement('perfect-score');
      }
      if (percentage >= 80) {
        unlockAchievement('quiz-master');
      }
      
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [quizCompleted]);

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnsweredQuestions([]);
    setQuizCompleted(false);
    setTimeLeft(30);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);

    if (answerIndex === currentQuestion.correctAnswer) {
      const points = currentQuestion.points;
      setScore(score + points);
      setAnsweredQuestions([...answeredQuestions, currentQuestionIndex]);
      
      // AWARD XP GLOBALLY
      addXP(points);
      
      // Trigger XP animation
      setXpGained(points);
      setShowXPGain(true);
      setTimeout(() => setShowXPGain(false), 1500);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setTimeLeft(30);
    } else {
      setQuizCompleted(true);
    }
  };

  const restartQuiz = () => {
    setQuizStarted(false);
    setQuizCompleted(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnsweredQuestions([]);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setTimeLeft(30);
  };

  if (!quizStarted) {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <Text style={styles.headerTitle}>Quiz Challenge 🎯</Text>
          <Text style={styles.headerSubtitle}>Test your knowledge and earn XP</Text>
        </LinearGradient>

        <ScrollView style={styles.content}>
          {/* Subject Selection */}
          <Text style={styles.sectionTitle}>Choose Subject</Text>
          <View style={styles.subjectGrid}>
            {subjects.map((subject) => (
              <TouchableOpacity
                key={subject}
                onPress={() => setSelectedSubject(subject)}
                style={[
                  styles.subjectCard,
                  selectedSubject === subject && styles.subjectCardActive,
                ]}
              >
                <LinearGradient
                  colors={
                    selectedSubject === subject
                      ? ['#6366F1', '#8B5CF6']
                      : ['#1E293B', '#1E293B']
                  }
                  style={styles.subjectGradient}
                >
                  <Icon
                    name={getSubjectIcon(subject)}
                    size={32}
                    color={selectedSubject === subject ? '#FFFFFF' : '#94A3B8'}
                  />
                  <Text
                    style={[
                      styles.subjectText,
                      selectedSubject === subject && styles.subjectTextActive,
                    ]}
                  >
                    {subject}
                  </Text>
                  {subject !== 'All' && (
                    <Text style={styles.questionCount}>
                      {quizQuestions.filter((q) => q.subject === subject).length} questions
                    </Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>

          {/* Quiz Info */}
          <Card style={styles.infoCard}>
            <Card.Content>
              <View style={styles.infoRow}>
                <Icon name="help-circle" size={20} color="#6366F1" />
                <Text style={styles.infoText}>{filteredQuestions.length} Questions</Text>
              </View>
              <View style={styles.infoRow}>
                <Icon name="clock-outline" size={20} color="#F59E0B" />
                <Text style={styles.infoText}>30 seconds per question</Text>
              </View>
              <View style={styles.infoRow}>
                <Icon name="star" size={20} color="#10B981" />
                <Text style={styles.infoText}>Earn up to {filteredQuestions.reduce((sum, q) => sum + q.points, 0)} XP</Text>
              </View>
            </Card.Content>
          </Card>

          <Button
            mode="contained"
            onPress={startQuiz}
            style={styles.startButton}
            contentStyle={styles.startButtonContent}
            labelStyle={styles.startButtonLabel}
            buttonColor="#6366F1"
          >
            Start Quiz
          </Button>
        </ScrollView>
      </View>
    );
  }

  if (quizCompleted) {
    const percentage = Math.round((answeredQuestions.length / totalQuestions) * 100);
    const earnedXP = score;

    return (
      <View style={styles.container}>
        <Confetti show={showConfetti} />

        <LinearGradient
          colors={['#10B981', '#059669']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.resultsHeader}
        >
          <Icon name="trophy" size={64} color="#FFFFFF" />
          <Text style={styles.resultsTitle}>Quiz Complete! 🎉</Text>
          <Text style={styles.resultsScore}>{score} Points</Text>
        </LinearGradient>

        <ScrollView style={styles.content}>
          <View style={styles.resultsStats}>
            <StatBox label="Correct" value={`${answeredQuestions.length}/${totalQuestions}`} color="#10B981" />
            <StatBox label="Accuracy" value={`${percentage}%`} color="#6366F1" />
            <StatBox label="XP Earned" value={`+${earnedXP}`} color="#F59E0B" />
          </View>

          <Card style={styles.feedbackCard}>
            <Card.Content>
              <Text style={styles.feedbackTitle}>
                {percentage >= 80 ? '🌟 Excellent!' : percentage >= 60 ? '👍 Good Job!' : '💪 Keep Practicing!'}
              </Text>
              <Text style={styles.feedbackText}>
                {percentage >= 80
                  ? 'Outstanding performance! You\'re mastering this subject!'
                  : percentage >= 60
                  ? 'Great work! Keep studying to improve even more.'
                  : 'Don\'t give up! Review the topics and try again.'}
              </Text>
            </Card.Content>
          </Card>

          <View style={styles.actionButtons}>
            <Button
              mode="outlined"
              onPress={() => navigation.goBack()}
              style={styles.actionButton}
              textColor="#6366F1"
            >
              Back to Home
            </Button>
            <Button
              mode="contained"
              onPress={restartQuiz}
              style={styles.actionButton}
              buttonColor="#6366F1"
            >
              Try Again
            </Button>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <XPGainAnimation xp={xpGained} show={showXPGain} />

      {/* Quiz Header */}
      <View style={styles.quizHeader}>
        <View style={styles.progressSection}>
          <Text style={styles.progressText}>
            Question {currentQuestionIndex + 1}/{totalQuestions}
          </Text>
          <ProgressBar progress={progress} color="#6366F1" style={styles.progressBar} />
        </View>
        <View style={styles.timerSection}>
          <Icon name="clock-outline" size={20} color={timeLeft <= 10 ? '#EF4444' : '#F59E0B'} />
          <Text style={[styles.timerText, timeLeft <= 10 && styles.timerWarning]}>
            {timeLeft}s
          </Text>
        </View>
      </View>

      <ScrollView style={styles.quizContent}>
        {/* Question Card */}
        <Card style={styles.questionCard}>
          <Card.Content>
            <Chip mode="outlined" style={styles.difficultyChip}>
              {currentQuestion.difficulty.toUpperCase()}
            </Chip>
            <Text style={styles.questionText}>{currentQuestion.question}</Text>
            <Text style={styles.pointsText}>+{currentQuestion.points} XP</Text>
          </Card.Content>
        </Card>

        {/* Answer Options */}
        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === currentQuestion.correctAnswer;
            const showCorrect = showExplanation && isCorrect;
            const showWrong = showExplanation && isSelected && !isCorrect;

            return (
              <TouchableOpacity
                key={index}
                onPress={() => handleAnswerSelect(index)}
                disabled={selectedAnswer !== null}
                activeOpacity={0.8}
              >
                <Card
                  style={[
                    styles.optionCard,
                    isSelected && styles.optionSelected,
                    showCorrect && styles.optionCorrect,
                    showWrong && styles.optionWrong,
                  ]}
                >
                  <Card.Content style={styles.optionContent}>
                    <View style={styles.optionNumber}>
                      <Text style={styles.optionNumberText}>
                        {String.fromCharCode(65 + index)}
                      </Text>
                    </View>
                    <Text style={styles.optionText}>{option}</Text>
                    {showCorrect && <Icon name="check-circle" size={24} color="#10B981" />}
                    {showWrong && <Icon name="close-circle" size={24} color="#EF4444" />}
                  </Card.Content>
                </Card>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Explanation */}
        {showExplanation && (
          <Card style={styles.explanationCard}>
            <Card.Content>
              <View style={styles.explanationHeader}>
                <Icon name="lightbulb" size={20} color="#F59E0B" />
                <Text style={styles.explanationTitle}>Explanation</Text>
              </View>
              <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
              <Button
                mode="contained"
                onPress={handleNextQuestion}
                style={styles.nextButton}
                buttonColor="#6366F1"
              >
                {currentQuestionIndex < totalQuestions - 1 ? 'Next Question' : 'See Results'}
              </Button>
            </Card.Content>
          </Card>
        )}
      </ScrollView>
    </View>
  );
}

function StatBox({ label, value, color }: any) {
  return (
    <View style={styles.statBox}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function getSubjectIcon(subject: string) {
  const icons: any = {
    All: 'shape',
    Math: 'calculator',
    Science: 'flask',
    History: 'book-open-variant',
    English: 'text',
  };
  return icons[subject] || 'help-circle';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    padding: 24,
    paddingTop: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 16,
  },
  subjectGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  subjectCard: {
    width: '47%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  subjectCardActive: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  subjectGradient: {
    padding: 20,
    alignItems: 'center',
    minHeight: 120,
    justifyContent: 'center',
  },
  subjectText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94A3B8',
    marginTop: 8,
  },
  subjectTextActive: {
    color: '#FFFFFF',
  },
  questionCount: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#E2E8F0',
  },
  startButton: {
    borderRadius: 12,
    marginTop: 10,
  },
  startButtonContent: {
    paddingVertical: 8,
  },
  startButtonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  quizHeader: {
    padding: 16,
    backgroundColor: '#1E293B',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  progressSection: {
    flex: 1,
    marginRight: 16,
  },
  progressText: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 6,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#334155',
  },
  timerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#334155',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  timerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F59E0B',
  },
  timerWarning: {
    color: '#EF4444',
  },
  quizContent: {
    flex: 1,
    padding: 16,
  },
  questionCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  difficultyChip: {
    alignSelf: 'flex-start',
    marginBottom: 12,
    borderColor: '#6366F1',
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 12,
    lineHeight: 26,
  },
  pointsText: {
    fontSize: 13,
    color: '#10B981',
    fontWeight: '600',
  },
  optionsContainer: {
    gap: 12,
  },
  optionCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#334155',
  },
  optionSelected: {
    borderColor: '#6366F1',
    backgroundColor: '#1E3A5F',
  },
  optionCorrect: {
    borderColor: '#10B981',
    backgroundColor: '#0F3A2B',
  },
  optionWrong: {
    borderColor: '#EF4444',
    backgroundColor: '#3A1F1F',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  optionNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#334155',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F1F5F9',
  },
  optionText: {
    fontSize: 15,
    color: '#E2E8F0',
    flex: 1,
  },
  explanationCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  explanationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F1F5F9',
  },
  explanationText: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 22,
    marginBottom: 16,
  },
  nextButton: {
    borderRadius: 12,
  },
  resultsHeader: {
    padding: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 16,
  },
  resultsScore: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  resultsStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statBox: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    minWidth: 100,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  feedbackCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  feedbackTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 22,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
  },
});
