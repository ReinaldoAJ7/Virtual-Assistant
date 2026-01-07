import AsyncStorage from '@react-native-async-storage/async-storage';
import { Transaction } from '../types';

const STORAGE_KEY = '@finance_tracker_transactions';

export const storageService = {
  // Salvar transações
  async saveTransactions(transactions: Transaction[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(transactions);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (error) {
      console.error('Erro ao salvar transações:', error);
      throw error;
    }
  },

  // Carregar transações
  async loadTransactions(): Promise<Transaction[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Erro ao carregar transações:', error);
      return [];
    }
  },

  // Adicionar uma transação
  async addTransaction(transaction: Transaction): Promise<void> {
    try {
      const transactions = await this.loadTransactions();
      transactions.unshift(transaction);
      await this.saveTransactions(transactions);
    } catch (error) {
      console.error('Erro ao adicionar transação:', error);
      throw error;
    }
  },

  // Remover uma transação
  async removeTransaction(transactionId: string): Promise<void> {
    try {
      console.log('Storage: removing transaction', transactionId);
      const transactions = await this.loadTransactions();
      const filteredTransactions = transactions.filter(t => t.id !== transactionId);
      console.log('Storage: filtered transactions', filteredTransactions);
      await this.saveTransactions(filteredTransactions);
      console.log('Storage: transaction removed successfully');
    } catch (error) {
      console.error('Erro ao remover transação:', error);
      throw error;
    }
  },

  // Limpar todos os dados
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Erro ao limpar dados:', error);
      throw error;
    }
  },
};
