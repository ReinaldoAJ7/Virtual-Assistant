import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Modal, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Avatar3D from './Avatar3D';

interface Scene {
  id: string;
  name: string;
  description: string;
  environment: 'sunset' | 'dawn' | 'night' | 'day' | 'city' | 'park' | 'beach' | 'space';
  lighting: 'natural' | 'artificial' | 'dramatic' | 'soft';
  objects: string[];
  music?: string;
}

interface SceneCustomizerProps {
  visible: boolean;
  onClose: () => void;
  onSceneChange: (scene: Scene) => void;
  currentScene: Scene;
}

const scenes: Scene[] = [
  {
    id: 'sunset_beach',
    name: 'Praia ao Pôr do Sol',
    description: 'Relaxante praia com céu alaranjado',
    environment: 'sunset',
    lighting: 'natural',
    objects: ['areia', 'mar', 'palmeiras'],
    music: 'ocean_waves',
  },
  {
    id: 'city_night',
    name: 'Cidade Noturna',
    description: 'Skyline iluminada com luzes de néon',
    environment: 'city',
    lighting: 'artificial',
    objects: ['edifícios', 'carros', 'luzes'],
    music: 'city_ambient',
  },
  {
    id: 'cherry_blossom',
    name: 'Jardim de Sakura',
    description: 'Flores de cerejeira em plena floração',
    environment: 'park',
    lighting: 'natural',
    objects: ['árvores', 'pétalas', 'banco'],
    music: 'japanese_garden',
  },
  {
    id: 'space_station',
    name: 'Estação Espacial',
    description: 'Visão panorâmica do espaço sideral',
    environment: 'space',
    lighting: 'dramatic',
    objects: ['estrelas', 'planetas', 'nebulosas'],
    music: 'space_ambient',
  },
  {
    id: 'zen_garden',
    name: 'Jardim Zen',
    description: 'Paz e tranquilidade com elementos orientais',
    environment: 'park',
    lighting: 'soft',
    objects: ['bamboo', 'lanternas', 'água'],
    music: 'meditation',
  },
  {
    id: 'cyberpunk_city',
    name: 'Cidade Cyberpunk',
    description: 'Futuro distópico com neon e tecnologia',
    environment: 'city',
    lighting: 'artificial',
    objects: ['hologramas', 'drones', 'edifícios'],
    music: 'synthwave',
  },
  {
    id: 'magical_forest',
    name: 'Floresta Mágica',
    description: 'Floresta encantada com fadas e luzes',
    environment: 'day',
    lighting: 'dramatic',
    objects: ['árvores', 'fadas', 'cristais'],
    music: 'fantasy',
  },
  {
    id: 'minimalist_room',
    name: 'Sala Minimalista',
    description: 'Ambiente limpo e moderno',
    environment: 'day',
    lighting: 'soft',
    objects: ['móveis', 'plantas', 'arte'],
    music: 'calm_piano',
  },
];

export default function SceneCustomizer({ 
  visible, 
  onClose, 
  onSceneChange, 
  currentScene 
}: SceneCustomizerProps) {
  const [selectedScene, setSelectedScene] = useState<Scene>(currentScene);

  const handleSave = () => {
    onSceneChange(selectedScene);
    onClose();
  };

  const getSceneIcon = (environment: string) => {
    switch (environment) {
      case 'sunset': return 'sunny-outline' as const;
      case 'city': return 'business-outline' as const;
      case 'park': return 'leaf-outline' as const;
      case 'space': return 'rocket-outline' as const;
      case 'night': return 'moon-outline' as const;
      case 'day': return 'partly-sunny-outline' as const;
      case 'beach': return 'water-outline' as const;
      default: return 'image-outline' as const;
    }
  };

  const getLightingIcon = (lighting: string) => {
    switch (lighting) {
      case 'natural': return 'sunny-outline' as const;
      case 'artificial': return 'bulb-outline' as const;
      case 'dramatic': return 'flashlight-outline' as const;
      case 'soft': return 'contrast-outline' as const;
      default: return 'ellipse-outline' as const;
    }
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
          <Text style={styles.headerTitle}>Personalizar Cenário</Text>
          <TouchableOpacity onPress={handleSave}>
            <Text style={styles.saveButton}>Salvar</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {/* Preview Section */}
          <View style={styles.previewSection}>
            <Text style={styles.sectionTitle}>Prévia do Cenário</Text>
            <View style={styles.previewContainer}>
              <Avatar3D
                customization={{
                  hairStyle: 'long',
                  hairColor: '#8b4513',
                  eyeColor: '#3498db',
                  skinColor: '#fdbcb4',
                  outfit: 'casual',
                  outfitColor: '#3498db',
                  bodyType: 'normal',
                  animeStyle: 'shojo',
                }}
                mood="happy"
                isSpeaking={false}
              />
            </View>
            <View style={styles.sceneInfo}>
              <Text style={styles.sceneName}>{selectedScene.name}</Text>
              <Text style={styles.sceneDescription}>{selectedScene.description}</Text>
            </View>
          </View>

          {/* Scene Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Escolha o Cenário</Text>
            <View style={styles.sceneGrid}>
              {scenes.map(scene => (
                <TouchableOpacity
                  key={scene.id}
                  style={[
                    styles.sceneCard,
                    selectedScene.id === scene.id && styles.sceneCardActive,
                  ]}
                  onPress={() => setSelectedScene(scene)}>
                  <View style={styles.sceneCardHeader}>
                    <Ionicons 
                      name={getSceneIcon(scene.environment)} 
                      size={32} 
                      color={selectedScene.id === scene.id ? 'white' : '#4CAF50'} 
                    />
                    <Text
                      style={[
                        styles.sceneCardTitle,
                        selectedScene.id === scene.id && styles.sceneCardTitleActive,
                      ]}>
                      {scene.name}
                    </Text>
                  </View>
                  <Text style={[
                    styles.sceneCardDescription,
                    selectedScene.id === scene.id && styles.sceneCardActiveDescription,
                  ]}>
                    {scene.description}
                  </Text>
                  
                  <View style={styles.sceneDetails}>
                    <View style={styles.detailItem}>
                      <Ionicons 
                        name={getLightingIcon(scene.lighting)} 
                        size={16} 
                        color="#666" 
                      />
                      <Text style={[
                        styles.detailText,
                        selectedScene.id === scene.id && styles.sceneCardActiveDetailText,
                      ]}>
                        {scene.lighting === 'natural' ? 'Natural' :
                         scene.lighting === 'artificial' ? 'Artificial' :
                         scene.lighting === 'dramatic' ? 'Dramático' : 'Suave'}
                      </Text>
                    </View>
                    
                    <View style={styles.detailItem}>
                      <Ionicons name="cube-outline" size={16} color="#666" />
                      <Text style={[
                        styles.detailText,
                        selectedScene.id === scene.id && styles.sceneCardActiveDetailText,
                      ]}>
                        {scene.objects.length} objetos
                      </Text>
                    </View>
                  </View>

                  {scene.music && (
                    <View style={[
                      styles.musicIndicator,
                      selectedScene.id === scene.id && styles.sceneCardActiveMusicIndicator,
                    ]}>
                      <Ionicons 
                        name="musical-notes-outline" 
                        size={14} 
                        color={selectedScene.id === scene.id ? 'white' : '#4CAF50'} 
                      />
                      <Text style={[
                        styles.musicText,
                        selectedScene.id === scene.id && styles.sceneCardActiveMusicText,
                      ]}>
                        Com música
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Scene Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Detalhes do Cenário</Text>
            <View style={styles.detailsContainer}>
              {[
                {
                  label: 'Ambiente:',
                  value: selectedScene.environment === 'sunset' ? 'Pôr do Sol' :
                         selectedScene.environment === 'city' ? 'Cidade' :
                         selectedScene.environment === 'park' ? 'Parque' :
                         selectedScene.environment === 'space' ? 'Espaço' :
                         selectedScene.environment === 'night' ? 'Noite' :
                         selectedScene.environment === 'day' ? 'Dia' :
                         selectedScene.environment === 'beach' ? 'Praia' : 'Desconhecido',
                },
                {
                  label: 'Iluminação:',
                  value: selectedScene.lighting === 'natural' ? 'Natural' :
                         selectedScene.lighting === 'artificial' ? 'Artificial' :
                         selectedScene.lighting === 'dramatic' ? 'Dramática' : 'Suave',
                },
                {
                  label: 'Objetos:',
                  value: selectedScene.objects.join(', '),
                },
                {
                  label: 'Música:',
                  value: selectedScene.music === 'ocean_waves' ? 'Ondas do Mar' :
                         selectedScene.music === 'city_ambient' ? 'Ambiente Urbano' :
                         selectedScene.music === 'japanese_garden' ? 'Jardim Japonês' :
                         selectedScene.music === 'space_ambient' ? 'Ambiente Espacial' :
                         selectedScene.music === 'meditation' ? 'Meditação' :
                         selectedScene.music === 'synthwave' ? 'Synthwave' :
                         selectedScene.music === 'fantasy' ? 'Fantasia' : 'Piano Calmo',
                },
              ].map((item, index) => (
                <View key={index} style={[
                  styles.detailRow,
                  index === 3 && styles.detailRowLast,
                ]}>
                  <Text style={styles.detailLabel}>{item.label}</Text>
                  <Text style={styles.detailValue}>{item.value}</Text>
                </View>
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
  previewSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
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
  previewContainer: {
    height: 200,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 15,
  },
  sceneInfo: {
    alignItems: 'center',
  },
  sceneName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 5,
  },
  sceneDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
  },
  sceneGrid: {
    gap: 15,
  },
  sceneCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sceneCardActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  sceneCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sceneCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginLeft: 10,
    flex: 1,
  },
  sceneCardTitleActive: {
    color: 'white',
  },
  sceneCardDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  sceneCardActiveDescription: {
    color: 'rgba(255, 255, 255, 0.9)',
  },
  sceneDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
  },
  sceneCardActiveDetailText: {
    color: 'rgba(255, 255, 255, 0.9)',
  },
  musicIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  musicText: {
    fontSize: 12,
    color: '#4CAF50',
    marginLeft: 5,
  },
  sceneCardActiveMusicIndicator: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  sceneCardActiveMusicText: {
    color: 'white',
  },
  detailsContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailRowLast: {
    borderBottomWidth: 0,
  },
  detailLabel: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
    marginLeft: 20,
  },
});
