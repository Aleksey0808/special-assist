import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import financeTopics from '../helpers/financeTopics'; 

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState(financeTopics);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const storedCategories = await AsyncStorage.getItem('categories');
        if (storedCategories) {
          setCategories(JSON.parse(storedCategories));
        } else {
          setCategories(financeTopics); 
        }
      } catch (error) {
        console.log('Error loading categories:', error);
      }
    };
    loadCategories();
  }, []);

  const saveCategories = async (newCategories) => {
    try {
      await AsyncStorage.setItem('categories', JSON.stringify(newCategories));
      setCategories(newCategories);
    } catch (error) {
      console.log('Error saving categories:', error);
    }
  };

  const addCategory = (newCategory) => {
    const updatedCategories = [...categories, newCategory];
    saveCategories(updatedCategories);
  };

  return (
    <CategoryContext.Provider value={{ categories, addCategory }}>
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategories = () => useContext(CategoryContext);