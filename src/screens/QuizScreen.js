import React, { useContext } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  SafeAreaView
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFont } from '../context/FontProvider';
import { 
  cryptoQuiz, 
  bitcoinQuiz, 
  ethereumQuiz, 
  economyQuiz 
} from '../helpers/quizQuestions';
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { QuizTrackerContext } from '../context/QuizProvider';

const { width } = Dimensions.get('window');

const QuizScreen = ({ navigation }) => {
  const { regular, bold } = useFont();
  const { quizzes } = useContext(QuizTrackerContext);

  const defaultQuizzes = [
    { id: 'crypto', title: 'Crypto', logo: 'crypto', data: cryptoQuiz },
    { id: 'bitcoin', title: 'Bitcoin', logo: 'bitcoin', data: bitcoinQuiz },
    { id: 'ethereum', title: 'Ethereum', logo: 'etherium', data: ethereumQuiz },
    { id: 'btc', title: 'Btc', logo: 'btc', data: economyQuiz },
  ];

  const userQuizzes = (quizzes || []).map(quiz => ({
    id: quiz.id.toString(),
    title: quiz.title,
    logo: 'custom',
    data: quiz.data,
  }));

  const allQuizzes = [...defaultQuizzes, ...userQuizzes];

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={styles.quizButton}
      onPress={() => {
        navigation.navigate('Game', { title: item.title, quizData: item.data, quizId: item.id });
      }}
    >
      {item.logo === 'bitcoin' && <Image source={require('../../assets/png/btc-gold.png')} style={styles.quizIcon} />}
      {item.logo === 'etherium' && <Image source={require('../../assets/png/eth-gold.png')} style={styles.quizIcon} />}
      {item.logo === 'crypto' && <Image source={require('../../assets/png/ltc-gold.png')} style={styles.quizIcon} />}
      {item.logo === 'btc' && <Image source={require('../../assets/png/tether-gold.png')} style={styles.quizIcon} />}
      {item.logo === 'custom' && <Image source={require('../../assets/png/create.png')} style={styles.quizIcon} />}
      <Text style={[styles.quizText, { fontFamily: regular }]}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#bc6b00', '#866407', '#d66a07', '#342806']}
      style={styles.container}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.headerWrapper}>
          <View style={styles.header}>
            <View style={styles.headerRow}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Icon name="arrow-back" size={26} color={'#fff'} />
              </TouchableOpacity>
            </View>
            <View style={styles.headerRow}>
              <Image source={require('../../assets/icon.png')} style={styles.headerImage} />
            </View>
            <View style={styles.headerRow}>
              <Text style={[styles.headerText, { fontFamily: regular }]}>
                Quiz
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <TouchableOpacity
            style={styles.addCategoryButton}
            onPress={() => navigation.navigate('CreateCategory', { type: 'quiz' })}
          >
            <Text style={[styles.addCategoryText, { fontFamily: bold }]}>Add Quiz</Text>
            <AntDesign name="plus" size={24} color="#ffffff" />
          </TouchableOpacity>

          <FlatList
            data={allQuizzes}
            keyExtractor={(item) => item.id}
            renderItem={renderCategory}
            contentContainerStyle={styles.quizList}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

// Стили остаются без изменений
const styles = StyleSheet.create({  
  container: {
    flex: 1,
    backgroundColor: '#1D1D1E',
    alignItems: 'center',
  },
  headerWrapper: {
    width: width,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    marginTop: 20,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerRow: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerImage: {
    height: 80,
    width: 80,
    resizeMode: 'cover',
    borderRadius: 100,
  },
  headerText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
  },
  quizList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingVertical: 20,
  },
  quizButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#bc6b00',
    padding: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#fff',
    marginBottom: 10,
    height: 140,
    width: 160,
    gap: 20,
  },
  quizText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
  },
  quizIcon: {
    height: 50,
    width: 50,
    resizeMode: 'contain',
  },
  addCategoryButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: '#d66a07',
    borderRadius: 60,
    borderWidth: 1,
    borderColor: '#fff',
    padding: 12,
    width: 250,
    marginVertical: 10,
  },
  addCategoryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginRight: 4,
  },
});

export default QuizScreen;