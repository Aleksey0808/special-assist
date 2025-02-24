import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFont } from '../context/FontProvider';

const HelloNextScreen = ({ navigation }) => {
   const { regular, bold } = useFont();
   
  return (
    <LinearGradient
      colors={['#bc6b00', '#866407', '#d66a07', '#342806']}
      style={styles.container}
    >
      <Image
        source={require('../../assets/icon.png')}
        style={styles.img}
      />
  
          <Text style={[styles.title, { fontFamily: bold }]}>Take Control of Your Future!</Text>
          <Text style={[styles.description, { fontFamily: regular }]}>
            Dive into finance and crypto lessons,{'\n'}
            test your skills with quizzes,{'\n'}
            and stay on top with smart task management.{'\n\n'}
            Ready to begin?
          </Text>
    <View style={styles.wrapperButton}>
      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate('Main')}
      >
       <Text style={[styles.startButtonText, { fontFamily: bold }]}>Start Now</Text>
      </TouchableOpacity>
    </View>
      
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    height: 100,
    width: 100,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
    marginBottom: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
  },
  description: {
    fontSize: 18,
    fontWeight: '400',
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 40,
  },
  wrapperButton: {
    width: '100%',
    alignItems: 'flex-end',
    padding: 20,
  },
  startButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#bc6b00',
    borderRadius: 60,
    borderWidth: 1,
    borderColor: '#fff',
    height: 60,
    width: 140,
    marginTop: 'auto',
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000', 
  },
});

export default HelloNextScreen;

