import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface ReceiptScannerModalProps {
  visible: boolean;
  onClose: () => void;
  onScanComplete: (data: { description: string; amount: number; category: string }) => void;
}

export default function ReceiptScannerModal({
  visible,
  onClose,
  onScanComplete,
}: ReceiptScannerModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [scannedImage, setScannedImage] = useState<string | null>(null);

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos de acesso à câmera para escanear recibos');
      return false;
    }
    return true;
  };

  const takePicture = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchCameraAsync({
        quality: 0.7,
        allowsEditing: true,
        aspect: [4, 3],
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setScannedImage(result.assets[0].uri);
        processReceipt(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível acessar a câmera');
      console.error('Camera error:', error);
    }
  };

  const pickFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        quality: 0.7,
        allowsEditing: true,
        aspect: [4, 3],
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setScannedImage(result.assets[0].uri);
        processReceipt(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível acessar a galeria');
      console.error('Gallery error:', error);
    }
  };

  const processReceipt = async (imageUri: string) => {
    setIsProcessing(true);
    
    // Simulação de processamento de imagem
    // Em um app real, você usaria uma API de OCR como Google Vision API
    setTimeout(() => {
      // Dados simulados do recibo
      const mockReceiptData = {
        description: 'Compra no Supermercado',
        amount: Math.floor(Math.random() * 500) + 50, // Valor aleatório entre 50-550
        category: 'Alimentação',
      };

      setIsProcessing(false);
      onScanComplete(mockReceiptData);
      onClose();
      setScannedImage(null);
    }, 3000); // Aumentado para 3 segundos para melhor visualização
  };

  const resetScanner = () => {
    setScannedImage(null);
    setIsProcessing(false);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#666" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Escanear Recibo</Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.content}>
          {!scannedImage && !isProcessing && (
            <View style={styles.scannerOptions}>
              <View style={styles.scannerIcon}>
                <Ionicons name="camera" size={64} color="#4CAF50" />
              </View>
              <Text style={styles.scannerTitle}>Escanear Recibo</Text>
              <Text style={styles.scannerDescription}>
                Tire uma foto ou selecione uma imagem da galeria para extrair automaticamente os dados da transação
              </Text>

              <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={takePicture}>
                  <Ionicons name="camera" size={20} color="white" />
                  <Text style={styles.buttonText}>Câmera</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.button, styles.buttonSecondary]} onPress={pickFromGallery}>
                  <Ionicons name="images" size={20} color="#4CAF50" />
                  <Text style={[styles.buttonText, styles.buttonSecondaryText]}>Galeria</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {isProcessing && (
            <View style={styles.processingContainer}>
              <ActivityIndicator size="large" color="#4CAF50" />
              <Text style={styles.processingText}>Processando recibo...</Text>
              <Text style={styles.processingSubtext}>
                Estamos extraindo as informações do recibo
              </Text>
            </View>
          )}

          {scannedImage && !isProcessing && (
            <View style={styles.previewContainer}>
              <Text style={styles.previewTitle}>Recibo escaneado</Text>
              <Image source={{ uri: scannedImage }} style={styles.previewImage} />
              
              <View style={styles.previewActions}>
                <TouchableOpacity style={styles.button} onPress={resetScanner}>
                  <Ionicons name="refresh" size={20} color="white" />
                  <Text style={styles.buttonText}>Escanear Novamente</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </View>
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
  scannerOptions: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#e8f5e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  scannerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  scannerDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 15,
    width: '100%',
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    borderRadius: 8,
    gap: 8,
  },
  buttonSecondary: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonSecondaryText: {
    color: '#4CAF50',
  },
  processingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  processingText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 20,
    marginBottom: 8,
  },
  processingSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  previewContainer: {
    flex: 1,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
    textAlign: 'center',
  },
  previewImage: {
    width: '100%',
    height: 300,
    borderRadius: 8,
    marginBottom: 20,
  },
  previewActions: {
    alignItems: 'center',
  },
});
