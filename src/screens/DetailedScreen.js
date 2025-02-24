import React, { useContext, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Image,
  Dimensions,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const DetailedScreen = ({ route, navigation }) => {
  const item = route.params.category;

  return (
    <LinearGradient
    colors={['#bc6b00', '#866407', '#d66a07', '#342806']}
    style={{ flex: 1}}
  > 
    <SafeAreaView style={{ flex: 1}}>
      <Header 
        title={route.params.title} 
      />
    <View style={styles.container}>
        <Image source={ item.fullImg } style={styles.categoryImage} />
        <View style={{flexDirection: 'flex-start', width: '100%', marginVertical: 30,}}>
          <Text style={styles.title}>
            {item.title}
          </Text>
           <Text 
            style={styles.categoryText}>
                {item.content}
            </Text>
        </View>
        </View>
      </SafeAreaView>
      </LinearGradient>
    
  );
};

const styles = StyleSheet.create({  
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
  },
  categoryCard: {
    backgroundColor: '#F7F7F7', 
    marginVertical: 10,
    overflow: 'hidden', 
    width: width, 
  },
  categoryImage: {
    resizeMode: 'cover',
    borderRadius: 20,
  },
  title: { 
    fontSize: 26,
    color: '#fae09e',
    marginTop: 10,
    flexShrink: 1,
    textAlign: 'left',
},  
categoryText: { 
  fontSize: 18,
  color: '#f1b421', 
  marginTop: 10,
  flexShrink: 1,
  lineHeight:28,
},
});

export default DetailedScreen;
