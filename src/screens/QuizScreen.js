import React, { useContext, useState } from 'react';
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
} from '../helpers/quizQuestions'
import Header from '../components/Header';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const QuizScreen = ({ navigation }) => {
    const { regular, bold } = useFont();

      const quizzes = [
        { id: 'crypto', name: 'Crypto', logo: 'crypto', data: cryptoQuiz },
        { id: 'bitcoin', name: 'Bitcoin', logo: 'bitcoin', data: bitcoinQuiz },
        { id: 'ethereum', name: 'Ethereum', logo: 'etherium', data: ethereumQuiz },
        { id: 'btc', name: 'Btc', logo: 'btc', data: economyQuiz },
      ];

    const renderCategory = ({ item }) => (
        <TouchableOpacity
            style={styles.quizButton}
            onPress={() =>  navigation.navigate('Game', { quizData: item.data, quizId: item.id })}
        >
            {item.logo === 'bitcoin' && <Image source={require('../../assets/png/btc-gold.png')} style={styles.quizIcon}  />}
            {item.logo === 'etherium' && <Image source={require('../../assets/png/eth-gold.png')} style={styles.quizIcon} />}
            {item.logo === 'crypto' && <Image source={require('../../assets/png/ltc-gold.png')} style={styles.quizIcon} />}
            {item.logo === 'btc' && <Image source={require('../../assets/png/tether-gold.png')} style={styles.quizIcon} />}
            <Text style={styles.quizText}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <LinearGradient
            colors={['#bc6b00', '#866407', '#d66a07', '#342806']}
            style={styles.container}
            >
            <SafeAreaView style={{flex: 1}}>
            
            <View
                style={styles.headerWrapper}
                >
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
            <FlatList
                data={quizzes}
                keyExtractor={(item) => item.id}
                renderItem={renderCategory}
                contentContainerStyle={styles.quizList}
            />
            </SafeAreaView>
        </LinearGradient>
    );
};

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
				marginBottom: 80,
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
				flexWrap: 900,
    },
    quizList: {
        marginTop: 60,
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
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
        alignItems: 'center',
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
      }
});

export default QuizScreen;
