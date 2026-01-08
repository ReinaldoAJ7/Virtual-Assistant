import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface MenuItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  action: () => void;
}

interface ManagementMenuProps {
  visible: boolean;
  onClose: () => void;
  onNavigate: (screen: string) => void;
  avatarName: string;
}

export default function ManagementMenu({ 
  visible, 
  onClose, 
  onNavigate, 
  avatarName 
}: ManagementMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const financeMenuItems: MenuItem[] = [
    {
      id: 'add_transaction',
      title: 'Adicionar Transação',
      description: 'Registre receitas e despesas',
      icon: 'add-circle-outline',
      color: '#4CAF50',
      action: () => onNavigate('add_transaction'),
    },
    {
      id: 'view_balance',
      title: 'Ver Saldo',
      description: 'Consulte seu saldo atual',
      icon: 'wallet-outline',
      color: '#2196F3',
      action: () => onNavigate('view_balance'),
    },
    {
      id: 'view_transactions',
      title: 'Ver Transações',
      description: 'Histórico completo de transações',
      icon: 'list-outline',
      color: '#FF9800',
      action: () => onNavigate('view_transactions'),
    },
    {
      id: 'view_stats',
      title: 'Estatísticas',
      description: 'Análises e gráficos financeiros',
      icon: 'bar-chart-outline',
      color: '#9C27B0',
      action: () => onNavigate('view_stats'),
    },
    {
      id: 'scan_receipt',
      title: 'Escanear Recibo',
      description: 'Capture e processe recibos',
      icon: 'camera-outline',
      color: '#F44336',
      action: () => onNavigate('scan_receipt'),
    },
  ];

  const customizationMenuItems: MenuItem[] = [
    {
      id: 'customize_avatar',
      title: 'Personalizar Avatar',
      description: 'Mude a aparência do seu assistente',
      icon: 'person-outline',
      color: '#E91E63',
      action: () => onNavigate('customize_avatar'),
    },
    {
      id: 'customize_scene',
      title: 'Personalizar Cenário',
      description: 'Escolha o ambiente do avatar',
      icon: 'image-outline',
      color: '#00BCD4',
      action: () => onNavigate('customize_scene'),
    },
    {
      id: 'avatar_name',
      title: 'Nome do Avatar',
      description: `Atual: ${avatarName}`,
      icon: 'create-outline',
      color: '#795548',
      action: () => onNavigate('avatar_name'),
    },
  ];

  const aiMenuItems: MenuItem[] = [
    {
      id: 'voice_assistant',
      title: 'Assistente de Voz',
      description: 'Controle o app com comandos de voz',
      icon: 'mic-outline',
      color: '#673AB7',
      action: () => onNavigate('voice_assistant'),
    },
    {
      id: 'conversational_ai',
      title: 'Conversar com IA',
      description: 'Chat inteligente com seu assistente',
      icon: 'chatbubble-outline',
      color: '#3F51B5',
      action: () => onNavigate('conversational_ai'),
    },
    {
      id: 'ai_settings',
      title: 'Configurações da IA',
      description: 'Ajuste comportamento e respostas',
      icon: 'settings-outline',
      color: '#607D8B',
      action: () => onNavigate('ai_settings'),
    },
  ];

  const systemMenuItems: MenuItem[] = [
    {
      id: 'export_data',
      title: 'Exportar Dados',
      description: 'Baixe suas informações financeiras',
      icon: 'download-outline',
      color: '#009688',
      action: () => onNavigate('export_data'),
    },
    {
      id: 'import_data',
      title: 'Importar Dados',
      description: 'Importe dados de outras fontes',
      icon: 'upload-outline',
      color: '#FF5722',
      action: () => onNavigate('import_data'),
    },
    {
      id: 'backup',
      title: 'Backup',
      description: 'Salve seus dados na nuvem',
      icon: 'cloud-upload-outline',
      color: '#2196F3',
      action: () => onNavigate('backup'),
    },
    {
      id: 'settings',
      title: 'Configurações',
      description: 'Preferências do aplicativo',
      icon: 'cog-outline',
      color: '#757575',
      action: () => onNavigate('settings'),
    },
    {
      id: 'help',
      title: 'Ajuda e Suporte',
      description: 'Tutoriais e contato com suporte',
      icon: 'help-circle-outline',
      color: '#FFC107',
      action: () => onNavigate('help'),
    },
    {
      id: 'about',
      title: 'Sobre',
      description: 'Informações sobre o aplicativo',
      icon: 'information-circle-outline',
      color: '#9E9E9E',
      action: () => onNavigate('about'),
    },
  ];

  const categories = [
    { id: 'finance', title: 'Finanças', icon: 'wallet-outline' as const, color: '#4CAF50' },
    { id: 'customization', title: 'Personalização', icon: 'color-palette-outline' as const, color: '#E91E63' },
    { id: 'ai', title: 'Assistente IA', icon: 'chatbox-outline' as const, color: '#673AB7' },
    { id: 'system', title: 'Sistema', icon: 'apps-outline' as const, color: '#607D8B' },
  ];

  const getMenuItems = (categoryId: string) => {
    switch (categoryId) {
      case 'finance': return financeMenuItems;
      case 'customization': return customizationMenuItems;
      case 'ai': return aiMenuItems;
      case 'system': return systemMenuItems;
      default: return [];
    }
  };

  const handleCategoryPress = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const handleBackPress = () => {
    setSelectedCategory(null);
  };

  const handleMenuItemPress = (item: MenuItem) => {
    try {
      item.action();
      onClose();
    } catch (error) {
      console.error('Error executing menu action:', error);
      Alert.alert('Erro', 'Não foi possível executar esta ação');
    }
  };

  const renderCategoryGrid = () => (
    <View style={styles.categoryGrid}>
      {categories.map((category) => (
        <TouchableOpacity
          key={category.id}
          style={[styles.categoryCard, { borderColor: category.color }]}
          onPress={() => handleCategoryPress(category.id)}>
          <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
            <Ionicons name={category.icon} size={32} color="white" />
          </View>
          <Text style={styles.categoryTitle}>{category.title}</Text>
          <Text style={styles.categoryDescription}>
            {getMenuItems(category.id).length} opções
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderMenuItems = () => {
    const items = getMenuItems(selectedCategory!);
    const category = categories.find(c => c.id === selectedCategory);
    
    return (
      <View style={styles.menuItemsContainer}>
        <View style={styles.menuHeader}>
          <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#666" />
          </TouchableOpacity>
          <View style={styles.menuTitleContainer}>
            <Ionicons name={category?.icon} size={24} color={category?.color} />
            <Text style={styles.menuTitle}>{category?.title}</Text>
          </View>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.itemsList} showsVerticalScrollIndicator={false}>
          {items.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => handleMenuItemPress(item)}>
              <View style={[styles.menuItemIcon, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={24} color="white" />
              </View>
              <View style={styles.menuItemContent}>
                <Text style={styles.menuItemTitle}>{item.title}</Text>
                <Text style={styles.menuItemDescription}>{item.description}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#666" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {selectedCategory ? 'Menu' : 'Gerenciamento'}
          </Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.content}>
          {selectedCategory ? renderMenuItems() : (
            <>
              <View style={styles.welcomeSection}>
                <Text style={styles.welcomeTitle}>Bem-vindo ao Menu</Text>
                <Text style={styles.welcomeDescription}>
                  Escolha uma categoria para acessar as opções de gerenciamento do Virtual Assistant
                </Text>
              </View>
              {renderCategoryGrid()}
            </>
          )}
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  placeholder: {
    width: 24,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  welcomeDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 15,
  },
  categoryCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#666',
  },
  menuItemsContainer: {
    flex: 1,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    padding: 5,
  },
  menuTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  itemsList: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  menuItemIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 5,
  },
  menuItemDescription: {
    fontSize: 14,
    color: '#666',
  },
});
