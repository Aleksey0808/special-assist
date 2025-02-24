import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  StyleSheet,
  SafeAreaView
} from 'react-native';
import { useTasks } from '../context/TaskProvider';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import LottieView from 'lottie-react-native';
import LinearGradient from 'react-native-linear-gradient';

const categories = [
  { name: 'All', icon: 'list' },
  { name: 'Work', icon: 'briefcase' },
  { name: 'Home', icon: 'home' },
  { name: 'Personal', icon: 'user' },
  { name: 'Study', icon: 'book' },
  { name: 'Other', icon: 'ellipsis-h' },
];

const TaskScreen = () => {
  const { tasks, addTask, toggleTaskCompletion, deleteTask } = useTasks();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modalVisible, setModalVisible] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('Work');

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    addTask(newTaskTitle, newTaskCategory);
    setNewTaskTitle('');
    setModalVisible(false);
  };

  const filteredTasks = tasks.filter(task => 
    (selectedCategory === 'All' || task.category === selectedCategory) &&
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
     <LinearGradient
        colors={['#bc6b00', '#866407', '#d66a07', '#342806']}
        style={{flex: 1}}
      >
      <SafeAreaView style={{flex: 1}}>
        <View style={styles.container}>
      <View style={styles.searchContainer}>
        <AntDesign name="search1" size={20} color="#008000" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search tasks..."
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
    <View>
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryButton,
              selectedCategory === item.name && styles.selectedCategory,
            ]}
            onPress={() => setSelectedCategory(item.name)}
          >
            <FontAwesome5 name={item.icon} size={18} color={selectedCategory === item.name ? 'black' : '#bb7309'} />
            <Text
              style={[
                styles.categoryText,
                selectedCategory === item.name && styles.selectedCategoryText,
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.name}
      />
      </View>
      {filteredTasks.length ?
         <FlatList
         data={filteredTasks}
         keyExtractor={(item) => item.id.toString()}
         contentContainerStyle={styles.taskList}
         renderItem={({ item }) => (
           <View
             style={[
               styles.taskItem,
               item.completed && styles.taskCompleted,
             ]}
           >
             <TouchableOpacity
               style={styles.completeButton}
               onPress={() => toggleTaskCompletion(item.id)}
             >
               {item.completed ? (
                 <MaterialIcons name="check-circle" size={24} color="white" />
               ) : (
                 <MaterialIcons name="radio-button-unchecked" size={24} color="#008000" />
               )}
             </TouchableOpacity>
 
             <View style={styles.taskContent}>
               <Text
                 style={[
                   styles.taskTitle,
                   item.completed && styles.taskTitleCompleted,
                 ]}
               >
                 {item.title}
               </Text>
               <Text style={styles.taskCategory}>
                 <MaterialIcons name="folder" size={16} color="#888" /> {item.category}
               </Text>
             </View>
             <View style={styles.buttonWrapper}>
               <TouchableOpacity onPress={() => deleteTask(item.id)}>
                 <AntDesign name="delete" size={24} color={'black'} />
               </TouchableOpacity>
             </View>
           </View>
         )}
       />
      :
      <View style={styles.animetedContainer}>
      <LottieView
        source={{ uri: 'https://lottie.host/3ad9422f-1c15-4a65-975c-5996eaef1936/HMf74ZRlxP.lottie' }}
        autoPlay
        loop
        style={styles.animation}
      />
      </View>
      }
     
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setModalVisible(true)}
      >
        <AntDesign name="pluscircle" size={28} color="white" />
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
          <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <AntDesign name="close" size={24} color="black" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>New Task</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter task title"
              placeholderTextColor="#888"
              value={newTaskTitle}
              onChangeText={setNewTaskTitle}
            />

            <FlatList
              data={categories.slice(1)}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.categoryButton,
                    newTaskCategory === item.name && styles.selectedCategory,
                  ]}
                  onPress={() => setNewTaskCategory(item.name)}
                >
                  <FontAwesome5 name={item.icon} size={18} color={newTaskCategory === item.name ? 'black' : '#bb7309'} />
                  <Text
                    style={[
                      styles.categoryText,
                      newTaskCategory === item.name && styles.selectedCategoryText,
                    ]}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.name}
            />

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={handleAddTask}
            >
              <Text style={styles.confirmText}>Add Task</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0FFE0',
    borderRadius: 12,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
    color: '#008000',
  },
  categoryList: {
    flexGrow: 0,
    marginBottom: 15,
    alignSelf: 'flex-start',
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: '#E0FFE0',
    borderRadius: 10,
    marginRight: 10,
    marginBottom: 10,
  },
  selectedCategory: {
    backgroundColor: '#fa9c12',
  },
  categoryText: {
    fontSize: 16,
    marginLeft: 5,
    color: '#008000',
  },
  selectedCategoryText: {
    color: '#000',
  },
  taskList: {
    paddingBottom: 100,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FFF0',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#000',
  },
  taskCompleted: {
    backgroundColor: '#fba51b',
  },
  completeButton: {
    marginRight: 10,
  },
  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#008000',
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#555',
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#bc6b00',
    padding: 15,
    borderRadius: 10,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    width: '80%',
  },
  closeButton: {
    position: 'absolute',
    top: 5,
    right: 5,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#008000',
    marginBottom: 10,
  },
  input: {
    borderWidth: 2,
    borderColor: '#008000',
    borderRadius: 12,
    padding: 10,
    fontSize: 16,
    marginBottom: 15,
  },
  confirmButton: {
    backgroundColor: '#bc6b00',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  animetedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    width: 200,
    height: 200,
  },
});

export default TaskScreen;
