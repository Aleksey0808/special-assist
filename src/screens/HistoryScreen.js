import React, { useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { QuizTrackerContext } from '../context/QuizProvider';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import LottieView from 'lottie-react-native';

const HistoryScreen = () => {
  const { quizResults } = useContext(QuizTrackerContext);
  console.log('quizResults', quizResults)

  const renderStars = (percentage) => {
    const stars = Math.round(percentage / 20); 
    return (
      <View style={styles.starsContainer}>
        {[...Array(5)].map((_, index) => (
          <FontAwesome
            key={index}
            name={index < stars ? 'star' : 'star-o'}
            size={20}
            color={index < stars ? '#FFD700' : '#D3D3D3'}
          />
        ))}
      </View>
    );
  };

  return (
    <LinearGradient 
    colors={['#bc6b00', '#866407', '#d66a07', '#342806']} 
    style={{flex: 1}}>
    <SafeAreaView style={{flex: 1}}>
       <Header title={'Quiz History'} />
      <View style={styles.container}>
        {quizResults.length ? 
        <FlatList
        data={quizResults}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.quizTitle}>{item.title} Quiz</Text>
            <Text style={styles.date}>{new Date(item.date).toLocaleString()}</Text>
            <Text style={styles.resultText}>
              Correct: {item.correctAnswers}/{item.totalQuestions} ({item.percentage}%)
            </Text>
            {renderStars(item.percentage)}
          </View>
        )}
      />
        :
        <View style={styles.animetedContainer}>
          <LottieView
            source={{ uri: 'https://lottie.host/3ad9422f-1c15-4a65-975c-5996eaef1936/HMf74ZRlxP.lottie' }}
            autoPlay
            loop
            style={styles.animation}
          />
        </View>
        }
      </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    backgroundColor: '#bc6b00',
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 20,
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  quizTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#442906',
  },
  date: {
    fontSize: 14,
    color: '#2a2012',
    marginBottom: 5,
  },
  resultText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
  },
  starsContainer: {
    flexDirection: 'row',
    marginTop: 5,
  },
  animetedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    width: 200,
    height: 200,
  },
});

export default HistoryScreen;
