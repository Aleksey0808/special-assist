import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, SafeAreaView, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import BurgerMenu from '../components/BurgerMenu';
import financeTopics from '../helpers/financeTopics'; 
import { useCategories } from '../context/CategoryProvider';
import { useFont } from '../context/FontProvider';
import AntDesign from '@expo/vector-icons/AntDesign';

const MainScreen = ({ navigation }) => {
    const { regular, bold } = useFont();
    const { categories } = useCategories();

  const renderCategory = ({ item }) => (
    <TouchableOpacity 
        style={styles.categoryCard} 
        onPress={() => navigation.navigate('Category', { category: item })}
    >
      <Text style={[styles.categoryText, { fontFamily: regular }]}>{item.category}</Text> 
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#bc6b00', '#866407', '#d66a07', '#342806']}
      style={{flex: 1}}
    >
      <SafeAreaView style={{flex: 1}}>
      <BurgerMenu navigation={navigation} />
        <View style={styles.container}>
          <View style={styles.headerContainer}>
            <Image
              source={require('../../assets/icon.png')}
              style={styles.img}
            />
            <Text style={[styles.title, { fontFamily: bold }]}>Special Assist</Text> 
          </View>
          <TouchableOpacity
            style={styles.addCategoryButton}
            onPress={() => navigation.navigate('CreateCategory', { type: 'category' })} 
          >
            <Text style={[styles.addCategoryText, { fontFamily: bold }]}>Add Category</Text>
            <AntDesign name="plus" size={24} color="#ffffff" />
          </TouchableOpacity>
        <FlatList
          data={categories}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderCategory}
          numColumns={2} 
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
        </View>
        <TouchableOpacity
            style={styles.quizButton}
            onPress={() => navigation.navigate('Quiz')}
          >
          <Text style={[styles.quizButtonText, { fontFamily: bold }]}>Test your knowledge now</Text>  
          <AntDesign name="arrowright" size={24} color="black" />
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
  },
  headerContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    height: 50,
    width: 50,
    borderRadius: 100,
    marginTop: 20,
    marginBottom: 10,
  },
  title: {
    textAlign: 'center',
    fontSize: 24,
    color: '#291904',
    fontWeight: 'bold',
  },
  dateTimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  privacyButton: {
    padding: 8,
    backgroundColor: '#1E3A8A',
    borderRadius: 8,
  },
  privacyText: {
    fontSize: 14,
    color: '#FFF',
    fontWeight: 'bold',
  },
  categoryCard: {
    height: 120,
    width: 140,
    backgroundColor: '#bc6b00',
    margin: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    elevation: 5,
  },
  categoryText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  listContainer: {
    marginTop: 20,
    paddingBottom: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: '#bc6b00',
    borderRadius: 60,
    borderWidth: 1,
    borderColor: '#fff',
    marginHorizontal: 60,
    marginTop: 'auto',
    marginBottom: 40,
    padding: 12,
  },
  quizButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff', 
    marginRight: 4,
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



export default MainScreen;
