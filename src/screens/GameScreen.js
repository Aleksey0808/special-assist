import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Modal,
} from 'react-native';
import { QuizTrackerContext } from '../context/QuizProvider';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';

const GameScreen = ({ route, navigation }) => {
  const { quizData } = route.params;
  console.log('quizData', quizData)
  const {
    saveQuizResult,
    resetCurrentQuizState,
    updateCurrentQuizState,
  } = useContext(QuizTrackerContext);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [localQuizState, setLocalQuizState] = useState({ correctAnswers: 0, totalQuestions: quizData.length });
  const [modalVisible, setModalVisible] = useState(false);
  console.log('route.params.quizId', route.params.title)

  const totalQuestions = quizData.length;
  const currentQuestion = quizData[currentQuestionIndex];
  const progress = isQuizFinished 
    ? 100 
    : Math.round((currentQuestionIndex / totalQuestions) * 100);

  useEffect(() => {
    resetCurrentQuizState();
    setLocalQuizState({ correctAnswers: 0, totalQuestions: quizData.length });
  }, [quizData]);

  const handleOptionPress = (option) => {
    setSelectedOption(option);
    if (option === currentQuestion.correctAnswer) {
      setLocalQuizState((prevState) => ({
        ...prevState,
        correctAnswers: prevState.correctAnswers + 1,
      }));
    }
  };

  const handleNextPress = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      saveQuizResult(route.params.title, route.params.quizId, localQuizState.correctAnswers, totalQuestions);
      setIsQuizFinished(true);
      setModalVisible(true);
    }
  };

  const handleRestartPress = () => {
    resetCurrentQuizState();
    setLocalQuizState({ correctAnswers: 0, totalQuestions: quizData.length });
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsQuizFinished(false);
    setModalVisible(false);
  };

  const handleReturnToHomePress = () => {
    resetCurrentQuizState();
    setModalVisible(false);
    navigation.navigate('Main');
  };

  return (
    <LinearGradient
      colors={['#bc6b00', '#866407', '#d66a07', '#342806']}
      style={{flex: 1}}
    >
      <SafeAreaView style={{flex: 1}}>
      <Header title={'Quiz'} />
      <View style={styles.container}>
        <View style={styles.quizContainer}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
          <FlatList
            data={currentQuestion.options}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  selectedOption === item &&
                    (item === currentQuestion.correctAnswer
                      ? styles.correctOption
                      : styles.incorrectOption),
                ]}
                onPress={() => handleOptionPress(item)}
                disabled={!!selectedOption}
              >
                <Text style={styles.optionText}>{item}</Text>
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.quizList}
          />
          {selectedOption && (
            <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <Text style={styles.header}>Quiz Completed</Text>
              <View style={styles.resultContainer}>
                <Text style={styles.resultText}>
                  You scored {localQuizState.correctAnswers} out of {totalQuestions} (
                  {totalQuestions > 0
                    ? Math.round((localQuizState.correctAnswers / totalQuestions) * 100)
                    : 0}
                  %)
                </Text>
              </View>
              <View style={styles.wrapperButton}>
                <TouchableOpacity style={styles.restartButton} onPress={handleRestartPress}>
                  <Text style={styles.restartButtonText}>Restart Quiz</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.homeButton} onPress={handleReturnToHomePress}>
                  <Text style={styles.homeButtonText}>Return to Home</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  progressBarContainer: {
    height: 14,
    backgroundColor: '#d3d3d9',
    borderRadius: 6,
    overflow: 'hidden',
    marginHorizontal: 20,
    marginBottom: 40,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#076d00',
  },
  quizContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionText: {
    fontSize: 22,
    color: '#000',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 20,
    fontWeight: '600',
  },
  quizList: {
    marginTop: 80,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  optionButton: {
    backgroundColor: '#bc6b00',
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#fff',
    marginBottom: 20,
    height: 140,
    width: 160,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  optionText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
    textAlign: 'center',
  },
  correctOption: {
    backgroundColor: '#4CAF50',
  },
  incorrectOption: {
    backgroundColor: '#F44336',
  },
  nextButton: {
    backgroundColor: '#bc6b00',
    padding: 18,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#fff',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
    width: '90%',
  },
  nextButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#bd841e',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  resultContainer: {
    backgroundColor: '#f7e1ab',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    alignItems: 'center',
    width: '100%',
  },
  resultText: {
    fontSize: 24,
    color: '#896715',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  wrapperButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 20,
    gap: 10,
  },
  restartButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 20,
    padding: 15,
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  restartButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  homeButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 20,
    padding: 15,
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeButtonText: {
    color: '#002b5c',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center'
  },
});

export default GameScreen;