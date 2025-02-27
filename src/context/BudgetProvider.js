import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const BudgetContext = createContext();

const BudgetProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]); 

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const storedTransactions = await AsyncStorage.getItem('budgetTransactions');
        if (storedTransactions) {
          setTransactions(JSON.parse(storedTransactions));
        }
      } catch (error) {
        console.error('Ошибка загрузки транзакций:', error);
      }
    };

    loadTransactions();
  }, []);

  const addTransaction = async (transaction) => {
    try {
      const newTransaction = { ...transaction, id: Date.now() };
      const updatedTransactions = [...transactions, newTransaction];
      setTransactions(updatedTransactions);
      await AsyncStorage.setItem('budgetTransactions', JSON.stringify(updatedTransactions));
    } catch (error) {
      console.error('Ошибка добавления транзакции:', error);
    }
  };

  const editTransaction = async (transactionId, updatedTransaction) => {
    try {
      const updatedTransactions = transactions.map((transaction) =>
        transaction.id === transactionId ? { ...transaction, ...updatedTransaction } : transaction
      );
      setTransactions(updatedTransactions);
      await AsyncStorage.setItem('budgetTransactions', JSON.stringify(updatedTransactions));
    } catch (error) {
      console.error('Ошибка изменения транзакции:', error);
    }
  };

  const removeTransaction = async (transactionId) => {
    try {
      const updatedTransactions = transactions.filter((transaction) => transaction.id !== transactionId);
      setTransactions(updatedTransactions);
      await AsyncStorage.setItem('budgetTransactions', JSON.stringify(updatedTransactions));
    } catch (error) {
      console.error('Ошибка удаления транзакции:', error);
    }
  };

  return (
    <BudgetContext.Provider
      value={{
        transactions,
        addTransaction,
        editTransaction,
        removeTransaction,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
};

export default BudgetProvider;