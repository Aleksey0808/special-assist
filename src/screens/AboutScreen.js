import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Image,
  Linking,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useFont } from '../context/FontProvider';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';

const AboutScreen = ({ navigation }) => {
  const { regular, bold } = useFont();

  const handlePrivacyPress = () => {
    Linking.openURL('https://webmaxx.buzz/specialassist-policy');
  };

  return (
    <LinearGradient 
      colors={['#bc6b00', '#866407', '#d66a07', '#342806']} 
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <Header title={'About'} />
        <View style={styles.contentContainer}>
          <Text style={[styles.title, { fontFamily: bold }]}>Special Assist</Text>
          <Text style={[styles.description, { fontFamily: regular }]}>
            Special Assist is your personal companion in the world of finance and cryptocurrency! 
            This app is designed to help you master key aspects of money management and digital 
            assets while keeping your tasks organized.{'\n\n'}
            <Text style={{ fontWeight: 'bold' }}>What’s inside:</Text>{'\n'}
            • <Text style={{ fontStyle: 'italic' }}>Learning:</Text> Explore finance and crypto 
            through easy-to-navigate categories, from basics to advanced topics.{'\n'}
            • <Text style={{ fontStyle: 'italic' }}>Quiz Game:</Text> Test your knowledge with 
            an engaging quiz on finance and cryptocurrency.{'\n'}
            • <Text style={{ fontStyle: 'italic' }}>Progress History:</Text> Review your quiz 
            results and track how well you’ve performed.{'\n'}
            • <Text style={{ fontStyle: 'italic' }}>Profile:</Text> Add your personal info to 
            tailor the app to your needs.{'\n'}
            • <Text style={{ fontStyle: 'italic' }}>Task Manager:</Text> Plan your tasks, 
            categorize them, and mark them as completed.{'\n\n'}
            Special Assist is more than just an app—it’s your step toward financial literacy 
            and productivity. Get started today!
          </Text>
          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.button} onPress={handlePrivacyPress}>
              <Text style={[styles.buttonText, { fontFamily: regular }]}>Privacy Policy</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default AboutScreen;

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    paddingTop: 20,
  },
  title: {
    fontSize: 28, 
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 20, 
  },
  description: {
    fontSize: 16, 
    fontWeight: '400', 
    color: '#ffffff',
    lineHeight: 24, 
  },
  buttonsContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 40,
    marginTop: 20,
    marginBottom: 60,
  },
  button: {
    alignItems: 'center',
  },
  buttonText: {
    textDecorationLine: 'underline',
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600', 
  },
});