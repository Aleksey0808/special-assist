import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useFont } from '../context/FontProvider';
import { useCategories } from '../context/CategoryProvider';
import { QuizTrackerContext } from '../context/QuizProvider';
import Header from '../components/Header';

const CreateCategoryScreen = ({ navigation, route }) => {
  const { regular, bold } = useFont();
  const { addCategory } = useCategories();
  const { addQuiz } = useContext(QuizTrackerContext);
  const type = route.params?.type || 'category'; 

  const [categoryTitle, setCategoryTitle] = useState('');
  const [items, setItems] = useState([{ id: Date.now(), title: '', content: '' }]);

  const [quizTitle, setQuizTitle] = useState('');
  const [questions, setQuestions] = useState([
    { id: Date.now(), question: '', options: ['', '', '', ''], correctAnswer: '' }
  ]);

  const addItem = () => {
    setItems([...items, { id: Date.now(), title: '', content: '' }]);
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const addQuestion = () => {
    setQuestions([...questions, { id: Date.now(), question: '', options: ['', '', '', ''], correctAnswer: '' }]);
  };

  const updateQuestion = (id, field, value) => {
    setQuestions(questions.map(q => 
      q.id === id ? { ...q, [field]: value } : q
    ));
  };

  const updateOption = (id, index, value) => {
    setQuestions(questions.map(q => 
      q.id === id ? { ...q, options: q.options.map((opt, i) => (i === index ? value : opt)) } : q
    ));
  };

  const save = () => {
    if (type === 'category') {
      if (!categoryTitle || items.some(item => !item.title || !item.content)) {
        alert('Please fill in all fields');
        return;
      }
      const newCategory = {
        category: categoryTitle,
        id: Date.now(),
        data: items,
      };
      addCategory(newCategory);
    } else if (type === 'quiz') {
      if (!quizTitle || questions.some(q => !q.question || q.options.some(opt => !opt) || !q.correctAnswer)) {
        alert('Please fill in all fields');
        return;
      }
      if (questions.some(q => !q.options.includes(q.correctAnswer))) {
        alert('Each correct answer must match one of the options');
        return;
      }
      const newQuiz = {
        id: Date.now(),
        title: quizTitle,
        data: questions.map(q => ({
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
        })),
      };
      addQuiz(newQuiz);
    }
    navigation.goBack();
  };

  return (
    <LinearGradient
      colors={['#bc6b00', '#866407', '#d66a07', '#342806']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1 }}>
        <Header title={type === 'category' ? 'Create New Category' : 'Create New Quiz'} />
        <View style={styles.container}>
          {type === 'category' ? (
            <>
              <TextInput
                style={[styles.input, { fontFamily: regular }]}
                placeholder="Category Title"
                placeholderTextColor="#ffffff"
                value={categoryTitle}
                onChangeText={setCategoryTitle}
              />
              {items.map(item => (
                <View key={item.id} style={styles.itemContainer}>
                  <TextInput
                    style={[styles.input, { fontFamily: regular }]}
                    placeholder="Item Title"
                    placeholderTextColor="#ffffff"
                    value={item.title}
                    onChangeText={text => updateItem(item.id, 'title', text)}
                  />
                  <TextInput
                    style={[styles.input, { fontFamily: regular }]}
                    placeholder="Item Content"
                    placeholderTextColor="#ffffff"
                    value={item.content}
                    onChangeText={text => updateItem(item.id, 'content', text)}
                    multiline
                  />
                </View>
              ))}
              <TouchableOpacity style={styles.addButton} onPress={addItem}>
                <Text style={[styles.addButtonText, { fontFamily: bold }]}>Add Item</Text>
                <AntDesign name="plus" size={20} color="#ffffff" />
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TextInput
                style={[styles.input, { fontFamily: regular }]}
                placeholder="Quiz Title"
                placeholderTextColor="#ffffff"
                value={quizTitle}
                onChangeText={setQuizTitle}
              />
              {questions.map((q, qIndex) => (
                <View key={q.id} style={styles.itemContainer}>
                  <Text style={[styles.questionLabel, { fontFamily: bold }]}>
                    Question {qIndex + 1}
                  </Text>
                  <TextInput
                    style={[styles.input, { fontFamily: regular }]}
                    placeholder="Question"
                    placeholderTextColor="#ffffff"
                    value={q.question}
                    onChangeText={text => updateQuestion(q.id, 'question', text)}
                    multiline
                  />
                  {q.options.map((option, index) => (
                    <TextInput
                      key={index}
                      style={[styles.input, { fontFamily: regular }]}
                      placeholder={`Option ${index + 1}`}
                      placeholderTextColor="#ffffff"
                      value={option}
                      onChangeText={text => updateOption(q.id, index, text)}
                    />
                  ))}
                  <TextInput
                    style={[styles.input, { fontFamily: regular }]}
                    placeholder="Correct Answer"
                    placeholderTextColor="#ffffff"
                    value={q.correctAnswer}
                    onChangeText={text => updateQuestion(q.id, 'correctAnswer', text)}
                  />
                </View>
              ))}
              <TouchableOpacity style={styles.addButton} onPress={addQuestion}>
                <Text style={[styles.addButtonText, { fontFamily: bold }]}>Add Question</Text>
                <AntDesign name="plus" size={20} color="#ffffff" />
              </TouchableOpacity>
            </>
          )}
        </View>
        </ScrollView>
        <TouchableOpacity style={styles.saveButton} onPress={save}>
          <Text style={[styles.saveButtonText, { fontFamily: bold }]}>
            {type === 'category' ? 'Save Category' : 'Save Quiz'}
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    backgroundColor: '#bc6b00',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fff',
    padding: 10,
    color: '#ffffff',
    marginBottom: 10,
  },
  itemContainer: {
    marginBottom: 20,
  },
  questionLabel: {
    fontSize: 18,
    color: '#ffffff',
    marginBottom: 10,
  },
  addButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: '#d66a07',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fff',
    padding: 10,
    marginBottom: 20,
  },
  addButtonText: {
    fontSize: 16,
    color: '#ffffff',
    marginRight: 5,
  },
  saveButton: {
    backgroundColor: '#866407',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 20,
    marginHorizontal: 20,
  },
  saveButtonText: {
    fontSize: 18,
    color: '#ffffff',
  },
});

export default CreateCategoryScreen;