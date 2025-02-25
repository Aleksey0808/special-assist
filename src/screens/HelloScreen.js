import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFont } from '../context/FontProvider';

const HelloScreen = ({ navigation }) => {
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
      <Text style={[styles.title, { fontFamily: bold }]}>Welcome to Special Assist!</Text>
          <Text style={[styles.description, { fontFamily: regular }]}>
            Your journey to financial mastery starts here.{'\n'}
            Learn, play, and organize your way to success{'\n'}
            in the world of money and crypto.
          </Text>
    <View style={styles.wrapperButton}>
      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate('HelloNext')}
      >
       <Text style={[styles.startButtonText, { fontFamily: bold }]}>Next</Text>  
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
    fontWeight: 'bold',
    color: '#000', 
    marginHorizontal: 20,
    marginTop: 100,
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
    padding: 20,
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

export default HelloScreen;

