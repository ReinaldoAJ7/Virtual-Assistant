import Avatar from '../../components/Avatar';
import AvatarCustomizer from '../../components/AvatarCustomizer';

import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AddTransactionModal from '../../components/AddTransactionModal';
import CategoryChart from '../../components/CategoryChart';
import EditTransactionModal from '../../components/EditTransactionModal';
import { storageService } from '../../services/storage';
import { Transaction } from '../../types';

interface AvatarConfig {
  mood: 'happy' | 'neutral' | 'thinking' | 'excited' | 'talking';
  size: 'small' | 'medium' | 'large';
  skinColor: string;
  outfitColor: string;
}

export default function HomeScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [showAvatarCustomizer, setShowAvatarCustomizer] = useState(false);
  const [avatarConfig, setAvatarConfig] = useState<AvatarConfig>({
    mood: 'neutral',
    size: 'medium',
    skinColor: '#fdbcb4',
    outfitColor: '#4a90e2',
  });

  // Carregar transações do storage ao iniciar
  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const savedTransactions = await storageService.loadTransactions();
      if (savedTransactions.length === 0) {
        // Adicionar transações de exemplo apenas se não houver nenhuma
        const defaultTransactions = [
          { id: '1', description: 'Salário', amount: 5000, category: 'Salário', date: '2024-01-05', type: 'income' as const },
          { id: '2', description: 'Supermercado', amount: 350, category: 'Alimentação', date: '2024-01-04', type: 'expense' as const },
          { id: '3', description: 'Transporte', amount: 120, category: 'Transporte', date: '2024-01-03', type: 'expense' as const },
        ];
        setTransactions(defaultTransactions);
        await storageService.saveTransactions(defaultTransactions);
      } else {
        setTransactions(savedTransactions);
      }
    } catch (error) {
      console.error('Erro ao carregar transações:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const handleAddTransaction = async (newTransaction: {
    description: string;
    amount: number;
    category: string;
    type: 'income' | 'expense';
  }) => {
    const transaction: Transaction = {
      ...newTransaction,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
    };
    
    try {
      await storageService.addTransaction(transaction);
      setTransactions([transaction, ...transactions]);
    } catch (error) {
      console.error('Erro ao adicionar transação:', error);
      Alert.alert('Erro', 'Não foi possível salvar a transação');
    }
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setShowEditModal(true);
  };

  const handleUpdateTransaction = async (updatedTransaction: Transaction) => {
    try {
      const updatedTransactions = transactions.map(t => 
        t.id === updatedTransaction.id ? updatedTransaction : t
      );
      await storageService.saveTransactions(updatedTransactions);
      setTransactions(updatedTransactions);
    } catch (error) {
      console.error('Erro ao atualizar transação:', error);
      Alert.alert('Erro', 'Não foi possível atualizar a transação');
    }
  };

  const handleDeleteTransaction = async (transactionId: string) => {
    Alert.alert(
      'Confirmar Exclusão',
      'Tem certeza que deseja excluir esta transação?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('Deleting transaction:', transactionId);
              await storageService.removeTransaction(transactionId);
              const newTransactions = transactions.filter(t => t.id !== transactionId);
              console.log('New transactions after delete:', newTransactions);
              setTransactions(newTransactions);
            } catch (error) {
              console.error('Erro ao excluir transação:', error);
              Alert.alert('Erro', 'Não foi possível excluir a transação');
            }
          }
        }
      ]
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Virtual Assistant</Text>
          <View style={styles.headerButtons}>
            <TouchableOpacity 
              style={styles.avatarButton} 
              onPress={() => setShowAvatarCustomizer(true)}
            >
              <Avatar mood={avatarConfig.mood} size="small" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.addButton} onPress={() => setShowAddModal(true)}>
              <Ionicons name="add" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Saldo Total</Text>
          <Text style={[styles.balanceAmount, balance >= 0 ? styles.positive : styles.negative]}>
            R$ {balance.toFixed(2)}
          </Text>
          <View style={styles.balanceDetails}>
            <View style={styles.balanceItem}>
              <Text style={styles.incomeLabel}>Receitas</Text>
              <Text style={styles.incomeAmount}>+R$ {totalIncome.toFixed(2)}</Text>
            </View>
            <View style={styles.balanceItem}>
              <Text style={styles.expenseLabel}>Despesas</Text>
              <Text style={styles.expenseAmount}>-R$ {totalExpense.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        <CategoryChart transactions={transactions} />

        <View style={styles.transactionsSection}>
          <Text style={styles.sectionTitle}>Transações Recentes</Text>
          {transactions.map(transaction => (
            <View key={transaction.id} style={styles.transactionItem}>
              <TouchableOpacity 
                style={styles.transactionLeft}
                onPress={() => handleEditTransaction(transaction)}
              >
                <View style={[styles.categoryIcon, { backgroundColor: getCategoryColor(transaction.category) }]}>
                  <Ionicons name={getCategoryIcon(transaction.category)} size={20} color="white" />
                </View>
                <View>
                  <Text style={styles.transactionDescription}>{transaction.description}</Text>
                  <Text style={styles.transactionCategory}>{transaction.category}</Text>
                </View>
              </TouchableOpacity>
              <View style={styles.transactionRight}>
                <Text style={[
                  styles.transactionAmount,
                  transaction.type === 'income' ? styles.income : styles.expense
                ]}>
                  {transaction.type === 'income' ? '+' : '-'}R$ {transaction.amount.toFixed(2)}
                </Text>
                <TouchableOpacity 
                  style={styles.deleteButton}
                  onPress={() => handleDeleteTransaction(transaction.id)}
                >
                  <Ionicons name="trash-outline" size={20} color="#e74c3c" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      
      <AddTransactionModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddTransaction={handleAddTransaction}
      />
      
      <EditTransactionModal
        visible={showEditModal}
        onClose={() => setShowEditModal(false)}
        onUpdateTransaction={handleUpdateTransaction}
        transaction={selectedTransaction}
      />
      
      <AvatarCustomizer
        visible={showAvatarCustomizer}
        onClose={() => setShowAvatarCustomizer(false)}
        onAvatarChange={setAvatarConfig}
      />
    </SafeAreaView>
  );
}

function getCategoryColor(category: string): string {
  const colors: { [key: string]: string } = {
    'Salário': '#4CAF50',
    'Alimentação': '#FF9800',
    'Transporte': '#2196F3',
    'Moradia': '#9C27B0',
    'Lazer': '#E91E63',
    'Saúde': '#00BCD4',
  };
  return colors[category] || '#757575';
}

function getCategoryIcon(category: string): keyof typeof Ionicons.glyphMap {
  const icons: { [key: string]: keyof typeof Ionicons.glyphMap } = {
    'Salário': 'wallet',
    'Alimentação': 'restaurant',
    'Transporte': 'car',
    'Moradia': 'home',
    'Lazer': 'game-controller',
    'Saúde': 'medical',
  };
  return icons[category] || 'help-circle';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#4CAF50',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarButton: {
    padding: 5,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  balanceCard: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  balanceLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  positive: {
    color: '#4CAF50',
  },
  negative: {
    color: '#e74c3c',
  },
  balanceDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  balanceItem: {
    alignItems: 'center',
  },
  incomeLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  incomeAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  expenseLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  expenseAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  transactionsSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  transactionItem: {
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  deleteButton: {
    padding: 8,
    marginTop: 4,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2c3e50',
    marginBottom: 2,
  },
  transactionCategory: {
    fontSize: 14,
    color: '#666',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  income: {
    color: '#4CAF50',
  },
  expense: {
    color: '#e74c3c',
  },
});
