import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Avatar from './Avatar';

interface AvatarCustomizerProps {
  visible: boolean;
  onClose: () => void;
  onAvatarChange: (config: AvatarConfig) => void;
}

export interface AvatarConfig {
  mood: 'happy' | 'neutral' | 'thinking' | 'excited' | 'talking';
  size: 'small' | 'medium' | 'large';
  skinColor: string;
  outfitColor: string;
}

export default function AvatarCustomizer({ visible, onClose, onAvatarChange }: AvatarCustomizerProps) {
  const [avatarConfig, setAvatarConfig] = useState<AvatarConfig>({
    mood: 'neutral',
    size: 'medium',
    skinColor: '#fdbcb4',
    outfitColor: '#4a90e2',
  });

  const moods: Array<'happy' | 'neutral' | 'thinking' | 'excited' | 'talking'> = [
    'happy', 'neutral', 'thinking', 'excited', 'talking'
  ];

  const sizes: Array<'small' | 'medium' | 'large'> = ['small', 'medium', 'large'];

  const skinColors = [
    { name: 'Claro', value: '#fdbcb4' },
    { name: 'Médio', value: '#f4a460' },
    { name: 'Escuro', value: '#8b4513' },
    { name: 'Rosa', value: '#ffb6c1' },
  ];

  const outfitColors = [
    { name: 'Azul', value: '#4a90e2' },
    { name: 'Verde', value: '#27ae60' },
    { name: 'Roxo', value: '#9b59b6' },
    { name: 'Laranja', value: '#e67e22' },
    { name: 'Preto', value: '#2c3e50' },
  ];

  const handleSave = () => {
    onAvatarChange(avatarConfig);
    onClose();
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
          <Text style={styles.headerTitle}>Personalizar Avatar</Text>
          <TouchableOpacity onPress={handleSave}>
            <Text style={styles.saveButton}>Salvar</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {/* Avatar Preview */}
          <View style={styles.previewContainer}>
            <Text style={styles.previewTitle}>Prévia</Text>
            <Avatar
              mood={avatarConfig.mood}
              size={avatarConfig.size}
            />
          </View>

          {/* Mood Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Expressão</Text>
            <View style={styles.optionsGrid}>
              {moods.map(mood => (
                <TouchableOpacity
                  key={mood}
                  style={[
                    styles.optionButton,
                    avatarConfig.mood === mood && styles.optionButtonActive,
                  ]}
                  onPress={() => setAvatarConfig({ ...avatarConfig, mood })}>
                  <Text
                    style={[
                      styles.optionText,
                      avatarConfig.mood === mood && styles.optionTextActive,
                    ]}>
                    {mood === 'happy' ? '😊' : 
                     mood === 'neutral' ? '😐' :
                     mood === 'thinking' ? '🤔' :
                     mood === 'excited' ? '🤩' : '🗣️'}
                  </Text>
                  <Text
                    style={[
                      styles.optionLabel,
                      avatarConfig.mood === mood && styles.optionTextActive,
                    ]}>
                    {mood === 'happy' ? 'Feliz' :
                     mood === 'neutral' ? 'Neutro' :
                     mood === 'thinking' ? 'Pensando' :
                     mood === 'excited' ? 'Animado' : 'Falando'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Size Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tamanho</Text>
            <View style={styles.optionsGrid}>
              {sizes.map(size => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.optionButton,
                    avatarConfig.size === size && styles.optionButtonActive,
                  ]}
                  onPress={() => setAvatarConfig({ ...avatarConfig, size })}>
                  <Text
                    style={[
                      styles.optionText,
                      avatarConfig.size === size && styles.optionTextActive,
                    ]}>
                    {size === 'small' ? '🔸' : size === 'medium' ? '🔹' : '🔶'}
                  </Text>
                  <Text
                    style={[
                      styles.optionLabel,
                      avatarConfig.size === size && styles.optionTextActive,
                    ]}>
                    {size === 'small' ? 'Pequeno' : size === 'medium' ? 'Médio' : 'Grande'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Skin Color Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cor da Pele</Text>
            <View style={styles.colorGrid}>
              {skinColors.map(color => (
                <TouchableOpacity
                  key={color.value}
                  style={[
                    styles.colorOption,
                    { backgroundColor: color.value },
                    avatarConfig.skinColor === color.value && styles.colorOptionActive,
                  ]}
                  onPress={() => setAvatarConfig({ ...avatarConfig, skinColor: color.value })}>
                  {avatarConfig.skinColor === color.value && (
                    <Ionicons name="checkmark" size={16} color="white" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.colorLabels}>
              {skinColors.map(color => (
                <Text key={color.value} style={styles.colorLabel}>
                  {color.name}
                </Text>
              ))}
            </View>
          </View>

          {/* Outfit Color Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cor da Roupa</Text>
            <View style={styles.colorGrid}>
              {outfitColors.map(color => (
                <TouchableOpacity
                  key={color.value}
                  style={[
                    styles.colorOption,
                    { backgroundColor: color.value },
                    avatarConfig.outfitColor === color.value && styles.colorOptionActive,
                  ]}
                  onPress={() => setAvatarConfig({ ...avatarConfig, outfitColor: color.value })}>
                  {avatarConfig.outfitColor === color.value && (
                    <Ionicons name="checkmark" size={16} color="white" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.colorLabels}>
              {outfitColors.map(color => (
                <Text key={color.value} style={styles.colorLabel}>
                  {color.name}
                </Text>
              ))}
            </View>
          </View>
        </ScrollView>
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
  saveButton: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  previewContainer: {
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 20,
  },
  section: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionButton: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#f8f8f8',
  },
  optionButtonActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  optionText: {
    fontSize: 24,
    marginBottom: 5,
  },
  optionLabel: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  optionTextActive: {
    color: 'white',
  },
  colorGrid: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 10,
  },
  colorOption: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorOptionActive: {
    borderColor: '#4CAF50',
    borderWidth: 3,
  },
  colorLabels: {
    flexDirection: 'row',
    gap: 15,
  },
  colorLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    color: '#666',
  },
});
