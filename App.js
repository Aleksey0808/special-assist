import { AppState } from "react-native";
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet } from 'react-native';
import { TaskProvider } from "./src/context/TaskProvider";
import QuizProvider from './src/context/QuizProvider';
import BudgetProvider from './src/context/BudgetProvider';
import { FontProvider } from "./src/context/FontProvider";
import { CategoryProvider } from "./src/context/CategoryProvider";
import LoadingScreen from './src/screens/LoadingScreen';
import HelloScreen from './src/screens/HelloScreen';
import HelloNextScreen from './src/screens/HelloNextScreen';
import MainScreen from './src/screens/MainScreen';
import CategoryScreen from './src/screens/CategoryScreen';
import DetailedScreen from './src/screens/DetailedScreen';
import QuizScreen from './src/screens/QuizScreen';
import GameScreen from './src/screens/GameScreen';
import TaskScreen from './src/screens/TaskScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import AboutScreen from './src/screens/AboutScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import MoneyScreen from './src/screens/MoneyScreen';
import CreateCategoryScreen from './src/screens/CreateCategoryScreen';
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { Ionicons } from '@expo/vector-icons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Money') {
            return <FontAwesome6 name="money-bill-trend-up" size={size} color={color}  />
          } else if (route.name === 'MainTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Task') {
            iconName = focused ? 'book' : 'book-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#fa9c12', 
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#000',
        },
      })}
    >
      <Stack.Screen name="Money" component={MoneyScreen} options={{ headerShown: false }} />
      <Tab.Screen name="MainTab" component={MainScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Task" component={TaskScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {
  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <BudgetProvider>
    <CategoryProvider>
    <TaskProvider>
      <FontProvider>
        <QuizProvider>
          <NavigationContainer>
            <Stack.Navigator initialRouteName="Loading">
              <Stack.Screen name="Loading" component={LoadingScreen} options={{ headerShown: false }} />
              <Stack.Screen name="Hello" component={HelloScreen} options={{ headerShown: false }} />
              <Stack.Screen name="HelloNext" component={HelloNextScreen} options={{ headerShown: false }} />
              <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />
              <Stack.Screen name="Category" component={CategoryScreen} options={{ headerShown: false }} />
              <Stack.Screen name="Detailed" component={DetailedScreen} options={{ headerShown: false }} />
              <Stack.Screen name="Quiz" component={QuizScreen} options={{ headerShown: false }} />
              <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
              <Stack.Screen name="History" component={HistoryScreen} options={{ headerShown: false }} />
              <Stack.Screen name="About" component={AboutScreen} options={{ headerShown: false }} />
              <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
              <Stack.Screen name="CreateCategory" component={CreateCategoryScreen} options={{ headerShown: false }} />
            </Stack.Navigator>
          </NavigationContainer>
        </QuizProvider>
      </FontProvider>
    </TaskProvider>
    </CategoryProvider>
    </BudgetProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d6aeb1',
  },
});
