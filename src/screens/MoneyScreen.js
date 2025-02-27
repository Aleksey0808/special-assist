import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { BudgetContext } from '../context/BudgetProvider'; 
import SumModal from '../components/SumModal'; 

const MoneyScreen = ({ navigation }) => {
  const { transactions, addTransaction, removeTransaction } = useContext(BudgetContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [transactionType, setTransactionType] = useState(null);

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const openModal = (type) => {
    setTransactionType(type);
    setModalVisible(true);
  };

  const renderTransaction = ({ item }) => (
    <View style={styles.transactionCard}>
      <View style={styles.transactionLeft}>
        <Icon
          name={item.type === 'income' ? 'arrow-up-circle' : 'arrow-down-circle'}
          size={24}
          color={item.type === 'income' ? '#ffd700' : '#ff4500'}
        />
        <View style={styles.transactionDetails}>
          <Text style={styles.transactionDesc}>{item.description || 'No description'}</Text>
          <Text style={styles.transactionDate}>
            {new Date(item.date).toLocaleDateString()}
          </Text>
        </View>
      </View>
      <View style={styles.transactionRight}>
        <Text
          style={[
            styles.transactionAmount,
            { color: item.type === 'income' ? '#ffd700' : '#ff4500' },
          ]}
        >
          {item.type === 'income' ? '+' : '-'}${item.amount}
        </Text>
        <TouchableOpacity onPress={() => removeTransaction(item.id)}>
          <Icon name="trash-can-outline" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <LinearGradient
      colors={['#bc6b00', '#866407', '#d66a07', '#342806']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Money</Text>
        </View>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceValue}>${(totalIncome - totalExpense).toFixed(2)}</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Income: +${totalIncome.toFixed(2)}</Text>
            <Text style={styles.summaryText}>Expenses: -${totalExpense.toFixed(2)}</Text>
          </View>
        </View>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.addButton} onPress={() => openModal('income')}>
            <Icon name="plus" size={24} color="#fff" />
            <Text style={styles.actionText}>Income</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.expenseButton} onPress={() => openModal('expense')}>
            <Icon name="minus" size={24} color="#fff" />
            <Text style={styles.actionText}>Expense</Text>
          </TouchableOpacity>
        </View>
        {transactions.length ? 
          <FlatList
          data={transactions}
          renderItem={renderTransaction}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.transactionList}
        />
        :
        <View style={styles.emptyState}>
          <Icon name="fire" size={50} color="#fff" />
          <Text style={styles.emptyText}>No transactions yet</Text>
        </View>
        }
        
        <SumModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          type={transactionType}
          onSave={addTransaction} 
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  balanceCard: {
    marginHorizontal: 20,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  balanceValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
  },
  summaryText: {
    fontSize: 16,
    color: '#fff',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d66a07',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
  },
  expenseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff4500',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    flex: 1,
    marginLeft: 10,
  },
  actionText: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },
  transactionList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionDetails: {
    marginLeft: 10,
  },
  transactionDesc: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  transactionDate: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.7,
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#fff',
    marginTop: 10,
  },
});

export default MoneyScreen;