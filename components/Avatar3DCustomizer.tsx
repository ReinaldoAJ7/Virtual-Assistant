import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Avatar3D, { AvatarCustomization } from './Avatar3D';

interface Avatar3DCustomizerProps {
  visible: boolean;
  onClose: () => void;
  onAvatarChange: (config: AvatarCustomization) => void;
  currentCustomization: AvatarCustomization;
}

export default function Avatar3DCustomizer({ 
  visible, 
  onClose, 
  onAvatarChange, 
  currentCustomization 
}: Avatar3DCustomizerProps) {
  const [customization, setCustomization] = useState<AvatarCustomization>(currentCustomization);

  const hairStyles = [
    { id: 'short', name: 'Curto', icon: 'cut-outline' as const },
    { id: 'long', name: 'Longo', icon: 'ellipse-outline' as const },
    { id: 'ponytail', name: 'Rabo de Cavalo', icon: 'ribbon-outline' as const },
    { id: 'spiky', name: 'Espigado', icon: 'flash-outline' as const },
  ];

  const hairColors = [
    { name: 'Preto', value: '#2c3e50' },
    { name: 'Castanho', value: '#8b4513' },
    { name: 'Loiro', value: '#ffd700' },
    { name: 'Ruivo', value: '#dc143c' },
    { name: 'Azul', value: '#3498db' },
    { name: 'Rosa', value: '#ff69b4' },
    { name: 'Roxo', value: '#9b59b6' },
    { name: 'Branco', value: '#f8f9fa' },
  ];

  const eyeColors = [
    { name: 'Castanho', value: '#8b4513' },
    { name: 'Azul', value: '#3498db' },
    { name: 'Verde', value: '#27ae60' },
    { name: 'Cinza', value: '#95a5a6' },
    { name: 'Preto', value: '#2c3e50' },
    { name: 'Violeta', value: '#8e44ad' },
  ];

  const skinColors = [
    { name: 'Claro', value: '#fdbcb4' },
    { name: 'Médio Claro', value: '#f4a460' },
    { name: 'Médio', value: '#d2691e' },
    { name: 'Escuro', value: '#8b4513' },
    { name: 'Muito Escuro', value: '#654321' },
  ];

  const outfits = [
    { id: 'casual', name: 'Casual', icon: 'shirt-outline' as const },
    { id: 'formal', name: 'Formal', icon: 'business-outline' as const },
    { id: 'sporty', name: 'Esportivo', icon: 'fitness-outline' as const },
    { id: 'anime', name: 'Anime', icon: 'sparkles-outline' as const },
  ];

  const outfitColors = [
    { name: 'Azul', value: '#3498db' },
    { name: 'Preto', value: '#2c3e50' },
    { name: 'Branco', value: '#ffffff' },
    { name: 'Vermelho', value: '#e74c3c' },
    { name: 'Verde', value: '#27ae60' },
    { name: 'Roxo', value: '#9b59b6' },
    { name: 'Laranja', value: '#f39c12' },
    { name: 'Rosa', value: '#ff69b4' },
  ];

  const bodyTypes = [
    { id: 'slim', name: 'Magro', icon: 'remove-outline' as const },
    { id: 'normal', name: 'Normal', icon: 'remove-outline' as const },
    { id: 'athletic', name: 'Atlético', icon: 'fitness-outline' as const },
  ];

  const animeStyles = [
    { id: 'shonen', name: 'Shonen', description: 'Ação e aventura' },
    { id: 'shojo', name: 'Shojo', description: 'Romance e drama' },
    { id: 'chibi', name: 'Chibi', description: 'Fofinho e pequeno' },
    { id: 'realistic', name: 'Realista', description: 'Estilo realista' },
  ];

  const handleSave = () => {
    onAvatarChange(customization);
    onClose();
  };

  const updateCustomization = (key: keyof AvatarCustomization, value: any) => {
    setCustomization({ ...customization, [key]: value });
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
          <Text style={styles.headerTitle}>Personalizar Avatar 3D</Text>
          <TouchableOpacity onPress={handleSave}>
            <Text style={styles.saveButton}>Salvar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Preview 3D */}
          <View style={styles.previewContainer}>
            <Text style={styles.previewTitle}>Prévia 3D</Text>
            <View style={styles.avatarPreview}>
              <Avatar3D
                customization={customization}
                mood="happy"
                isSpeaking={false}
              />
            </View>
          </View>

          <ScrollView style={styles.optionsContainer} showsVerticalScrollIndicator={false}>
            {/* Estilo Anime */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Estilo Anime</Text>
              <View style={styles.optionsGrid}>
                {animeStyles.map(style => (
                  <TouchableOpacity
                    key={style.id}
                    style={[
                      styles.optionCard,
                      customization.animeStyle === style.id && styles.optionCardActive,
                    ]}
                    onPress={() => updateCustomization('animeStyle', style.id)}>
                    <Text style={styles.optionName}>{style.name}</Text>
                    <Text style={styles.optionDescription}>{style.description}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Tipo de Corpo */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Tipo de Corpo</Text>
              <View style={styles.optionsGrid}>
                {bodyTypes.map(type => (
                  <TouchableOpacity
                    key={type.id}
                    style={[
                      styles.optionButton,
                      customization.bodyType === type.id && styles.optionButtonActive,
                    ]}
                    onPress={() => updateCustomization('bodyType', type.id)}>
                    <Ionicons 
                      name={type.icon} 
                      size={24} 
                      color={customization.bodyType === type.id ? 'white' : '#666'} 
                    />
                    <Text
                      style={[
                        styles.optionText,
                        customization.bodyType === type.id && styles.optionTextActive,
                      ]}>
                      {type.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Estilo do Cabelo */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Estilo do Cabelo</Text>
              <View style={styles.optionsGrid}>
                {hairStyles.map(style => (
                  <TouchableOpacity
                    key={style.id}
                    style={[
                      styles.optionButton,
                      customization.hairStyle === style.id && styles.optionButtonActive,
                    ]}
                    onPress={() => updateCustomization('hairStyle', style.id)}>
                    <Ionicons 
                      name={style.icon} 
                      size={24} 
                      color={customization.hairStyle === style.id ? 'white' : '#666'} 
                    />
                    <Text
                      style={[
                        styles.optionText,
                        customization.hairStyle === style.id && styles.optionTextActive,
                      ]}>
                      {style.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Cor do Cabelo */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Cor do Cabelo</Text>
              <View style={styles.colorGrid}>
                {hairColors.map(color => (
                  <TouchableOpacity
                    key={color.value}
                    style={[
                      styles.colorOption,
                      { backgroundColor: color.value },
                      customization.hairColor === color.value && styles.colorOptionActive,
                    ]}
                    onPress={() => updateCustomization('hairColor', color.value)}>
                    {customization.hairColor === color.value && (
                      <Ionicons name="checkmark" size={16} color="white" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.colorLabels}>
                {hairColors.map(color => (
                  <Text key={color.value} style={styles.colorLabel}>
                    {color.name}
                  </Text>
                ))}
              </View>
            </View>

            {/* Cor dos Olhos */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Cor dos Olhos</Text>
              <View style={styles.colorGrid}>
                {eyeColors.map(color => (
                  <TouchableOpacity
                    key={color.value}
                    style={[
                      styles.colorOption,
                      { backgroundColor: color.value },
                      customization.eyeColor === color.value && styles.colorOptionActive,
                    ]}
                    onPress={() => updateCustomization('eyeColor', color.value)}>
                    {customization.eyeColor === color.value && (
                      <Ionicons name="checkmark" size={16} color="white" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.colorLabels}>
                {eyeColors.map(color => (
                  <Text key={color.value} style={styles.colorLabel}>
                    {color.name}
                  </Text>
                ))}
              </View>
            </View>

            {/* Cor da Pele */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Cor da Pele</Text>
              <View style={styles.colorGrid}>
                {skinColors.map(color => (
                  <TouchableOpacity
                    key={color.value}
                    style={[
                      styles.colorOption,
                      { backgroundColor: color.value },
                      customization.skinColor === color.value && styles.colorOptionActive,
                    ]}
                    onPress={() => updateCustomization('skinColor', color.value)}>
                    {customization.skinColor === color.value && (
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

            {/* Roupa */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Estilo da Roupa</Text>
              <View style={styles.optionsGrid}>
                {outfits.map(outfit => (
                  <TouchableOpacity
                    key={outfit.id}
                    style={[
                      styles.optionButton,
                      customization.outfit === outfit.id && styles.optionButtonActive,
                    ]}
                    onPress={() => updateCustomization('outfit', outfit.id)}>
                    <Ionicons 
                      name={outfit.icon} 
                      size={24} 
                      color={customization.outfit === outfit.id ? 'white' : '#666'} 
                    />
                    <Text
                      style={[
                        styles.optionText,
                        customization.outfit === outfit.id && styles.optionTextActive,
                      ]}>
                      {outfit.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Cor da Roupa */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Cor da Roupa</Text>
              <View style={styles.colorGrid}>
                {outfitColors.map(color => (
                  <TouchableOpacity
                    key={color.value}
                    style={[
                      styles.colorOption,
                      { backgroundColor: color.value },
                      customization.outfitColor === color.value && styles.colorOptionActive,
                    ]}
                    onPress={() => updateCustomization('outfitColor', color.value)}>
                    {customization.outfitColor === color.value && (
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
  saveButton: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  previewContainer: {
    width: '40%',
    backgroundColor: 'white',
    borderRightWidth: 1,
    borderRightColor: '#e0e0e0',
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    textAlign: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  avatarPreview: {
    flex: 1,
    margin: 10,
  },
  optionsContainer: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 25,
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
  optionCard: {
    flex: 1,
    minWidth: '45%',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#f8f8f8',
    alignItems: 'center',
  },
  optionCardActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  optionName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 5,
  },
  optionDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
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
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
  optionTextActive: {
    color: 'white',
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 10,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
    flexWrap: 'wrap',
    gap: 10,
  },
  colorLabel: {
    flex: 1,
    minWidth: 60,
    textAlign: 'center',
    fontSize: 12,
    color: '#666',
  },
});
