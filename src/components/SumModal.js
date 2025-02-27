import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Alert,
  ScrollView,
  FlatList,
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { BudgetContext } from '../context/BudgetProvider';
import LinearGradient from 'react-native-linear-gradient';

const SumModal = ({ visible, onClose, type }) => {
  const { addTransaction } = useContext(BudgetContext);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);

  const categories = [
      'Food',
      'Transport',
      'Health',
      'Entertainment',
      'Others',
      'Job',
      'Assets',
      'Freelance',
      'Shopping',
  ];

  const handleSave = () => {
    if (!amount || isNaN(amount) || !description.trim() || !category) {
      Alert.alert('Invalid Input', 'Please fill all fields with valid data.');
      return;
    }

    const transaction = {
      amount: parseFloat(amount),
      description: description.trim(),
      category,
      type,
      date: date.toISOString(),
    };

    addTransaction(transaction);
    setAmount('');
    setDescription('');
    setCategory('');
    onClose();
  };

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity
      style={styles.categoryItem}
      onPress={() => {
        setCategory(item);
        setShowCategoryModal(false);
      }}
    >
      <Text style={styles.categoryText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <LinearGradient
          colors={['#bc6b00', '#a17703', '#d66a07']}
          style={styles.modalContent}
        >
          <ScrollView contentContainerStyle={styles.scrollContainer}>

            <View style={styles.header}>
              <Text style={styles.headerText}>
                {type === 'income' ? 'New Income' : 'New Expense'}
              </Text>
              <TouchableOpacity onPress={onClose}>
                <Icon name="close-circle" size={24} color="#FFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputRow}>
              <Icon name="cash" size={20} color="#FFF" />
              <TextInput
                style={styles.input}
                placeholder="Amount"
                placeholderTextColor="rgba(255, 255, 255, 0.6)"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
              />
            </View>

            <View style={styles.inputRow}>
              <Icon name="note-text-outline" size={20} color="#FFF" />
              <TextInput
                style={styles.input}
                placeholder="Description"
                placeholderTextColor="rgba(255, 255, 255, 0.6)"
                value={description}
                onChangeText={setDescription}
              />
            </View>

            <TouchableOpacity
              style={styles.pickerRow}
              onPress={() => setShowCategoryModal(true)}
            >
              <Icon name="tag-outline" size={20} color="#FFF" />
              <Text style={styles.categoryDisplay}>
                {category || 'Select Category'}
              </Text>
            </TouchableOpacity>

            <Modal
              visible={showCategoryModal}
              transparent
              animationType="fade"
              onRequestClose={() => setShowCategoryModal(false)}
            >
              <View style={styles.categoryModalOverlay}>
                <View style={styles.categoryModalContent}>
                  <FlatList
                    data={categories}
                    renderItem={renderCategoryItem}
                    keyExtractor={(item) => item}
                    style={styles.categoryList}
                  />
                  <TouchableOpacity
                    style={styles.closeCategoryButton}
                    onPress={() => setShowCategoryModal(false)}
                  >
                    <Text style={styles.buttonText}>Close</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>

            <TouchableOpacity
              style={styles.dateRow}
              onPress={() => setShowDatePicker(true)}
            >
              <Icon name="calendar-outline" size={20} color="#FFF" />
              <Text style={styles.dateText}>{date.toLocaleDateString()}</Text>
            </TouchableOpacity>

            <DatePicker
              modal
              open={showDatePicker}
              date={date}
              mode="date"
              onConfirm={(selectedDate) => {
                setShowDatePicker(false);
                setDate(selectedDate);
              }}
              onCancel={() => setShowDatePicker(false)}
            />

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Icon name="check" size={20} color="#FFF" />
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>
          </ScrollView>
        </LinearGradient>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '70%',
    borderRadius: 15,
    overflow: 'hidden',
  },
  scrollContainer: {
    padding: 15,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 10,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
    width: '100%',
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#FFF',
    paddingVertical: 8,
    marginLeft: 8,
  },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
    width: '100%',
    marginBottom: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  categoryDisplay: {
    flex: 1,
    fontSize: 16,
    color: '#FFF',
    marginLeft: 8,
  },
  categoryModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryModalContent: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    width: '80%',
    maxHeight: '50%',
    padding: 10,
  },
  categoryList: {
    flexGrow: 0,
  },
  categoryItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#DDD',
  },
  categoryText: {
    fontSize: 16,
    color: '#000',
  },
  closeCategoryButton: {
    backgroundColor: '#8B0000',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
    width: '100%',
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  dateText: {
    fontSize: 16,
    color: '#FFF',
    marginLeft: 8,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFF',
  },
  buttonText: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '600',
    marginLeft: 5,
  },
});

export default SumModal;