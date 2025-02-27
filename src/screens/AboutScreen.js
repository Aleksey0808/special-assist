import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView, 
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFont } from '../context/FontProvider';
import Header from '../components/Header';

const AboutScreen = ({ navigation }) => {
  const { regular, bold } = useFont();

  return (
    <LinearGradient colors={['#bc6b00', '#866407', '#d66a07', '#342806']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header title={'Privacy Policy'} />
        <ScrollView contentContainerStyle={styles.contentContainer}>
          <Text style={[styles.title, { fontFamily: bold }]}>Privacy Policy</Text>
          <Text style={[styles.description, { fontFamily: regular }]}>
            This privacy policy applies to the Special Assist app (hereby referred to as "Application") for mobile devices that was created by Ka yr ryt (hereby referred to as "Service Provider") as a Free service. This service is intended for use "AS IS".{'\n\n'}
            <Text style={{ fontWeight: 'bold' }}>Information Collection and Use</Text>{'\n'}
            The Application collects information when you download and use it. This information may include your device's Internet Protocol address (e.g. IP address), the pages of the Application that you visit, the time and date of your visit, the time spent on those pages, the time spent on the Application, and the operating system you use on your mobile device. The Application does not gather precise information about the location of your mobile device.{'\n\n'}
            The Service Provider may use the information you provided to contact you from time to time to provide you with important information, required notices, and marketing promotions. For a better experience, the Service Provider may require you to provide certain personally identifiable information, which will be retained and used as described in this privacy policy.{'\n\n'}
            <Text style={{ fontWeight: 'bold' }}>Third Party Access</Text>{'\n'}
            Only aggregated, anonymized data is periodically transmitted to external services to aid the Service Provider in improving the Application and their service. The Service Provider may share your information with third parties in the ways described in this privacy statement. The Application utilizes third-party services (Google Play Services, Google Analytics for Firebase, Unity) that have their own Privacy Policies.{'\n\n'}
            The Service Provider may disclose User Provided and Automatically Collected Information as required by law, to protect their rights, your safety, or others, investigate fraud, or respond to a government request, and with trusted service providers who adhere to this privacy statement.{'\n\n'}
            <Text style={{ fontWeight: 'bold' }}>Opt-Out Rights</Text>{'\n'}
            You can stop all collection of information by uninstalling the Application using standard uninstall processes available on your mobile device or via the app marketplace.{'\n\n'}
            <Text style={{ fontWeight: 'bold' }}>Data Retention Policy</Text>{'\n'}
            The Service Provider will retain User Provided data for as long as you use the Application and for a reasonable time thereafter. To request deletion, contact 1ganttethylcanty78362@gmail.com.{'\n\n'}
            <Text style={{ fontWeight: 'bold' }}>Children</Text>{'\n'}
            The Application does not knowingly collect data from children under 13. If such data is collected, it will be deleted immediately upon discovery. Contact 1ganttethylcanty78362@gmail.com if you’re a parent aware of this.{'\n\n'}
            <Text style={{ fontWeight: 'bold' }}>Security</Text>{'\n'}
            The Service Provider uses physical, electronic, and procedural safeguards to protect your information.{'\n\n'}
            <Text style={{ fontWeight: 'bold' }}>Changes</Text>{'\n'}
            This Privacy Policy may be updated, with changes reflected on this page. Check regularly for updates.{'\n\n'}
            Effective as of 2025-02-20.{'\n\n'}
            <Text style={{ fontWeight: 'bold' }}>Your Consent</Text>{'\n'}
            By using the Application, you consent to the processing of your information as outlined here.{'\n\n'}
            <Text style={{ fontWeight: 'bold' }}>Contact Us</Text>{'\n'}
            For privacy questions, contact the Service Provider at 1ganttethylcanty78362@gmail.com.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40, 
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    fontWeight: '400',
    color: '#ffffff',
    lineHeight: 24,
    textAlign: 'justify', 
  },
});

export default AboutScreen;