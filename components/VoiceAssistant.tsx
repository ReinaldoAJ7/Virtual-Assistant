import { Ionicons } from '@expo/vector-icons';
import Voice from '@react-native-voice/voice';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Animated,
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface VoiceCommand {
  command: string;
  action: () => void;
  keywords: string[];
}

interface VoiceAssistantProps {
  visible: boolean;
  onClose: () => void;
  onCommand: (command: string) => void;
  avatarName: string;
}

export default function VoiceAssistant({ 
  visible, 
  onClose, 
  onCommand, 
  avatarName 
}: VoiceAssistantProps) {
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastCommand, setLastCommand] = useState('');
  const [pulseAnimation] = useState(new Animated.Value(1));

  useEffect(() => {
    // Configurar Voice
    Voice.onSpeechStart = onSpeechStart;
    Voice.onSpeechEnd = onSpeechEnd;
    Voice.onSpeechResults = onSpeechResults;
    Voice.onSpeechError = onSpeechError;

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  useEffect(() => {
    if (isListening) {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnimation, {
            toValue: 1.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnimation, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    } else {
      Animated.timing(pulseAnimation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [isListening]);

  const onSpeechStart = () => {
    setIsListening(true);
    setRecognizedText('');
  };

  const onSpeechEnd = () => {
    setIsListening(false);
    setIsProcessing(true);
  };

  const onSpeechResults = (e: any) => {
    setRecognizedText(e.value[0]);
  };

  const onSpeechError = (e: any) => {
    console.error('Speech error:', e);
    setIsListening(false);
    setIsProcessing(false);
    Alert.alert('Erro', 'Não foi possível reconhecer sua voz');
  };

  const startListening = async () => {
    try {
      await Voice.start('pt-BR');
    } catch (error) {
      console.error('Error starting voice recognition:', error);
      Alert.alert('Erro', 'Não foi possível iniciar o reconhecimento de voz');
    }
  };

  const stopListening = async () => {
    try {
      await Voice.stop();
    } catch (error) {
      console.error('Error stopping voice recognition:', error);
    }
  };

  const processCommand = (text: string) => {
    const lowerText = text.toLowerCase();
    
    // Comandos financeiros
    if (lowerText.includes('adicionar') || lowerText.includes('nova') || lowerText.includes('criar')) {
      if (lowerText.includes('despesa') || lowerText.includes('gasto')) {
        onCommand('add_expense');
        setLastCommand('Adicionar despesa');
      } else if (lowerText.includes('receita') || lowerText.includes('ganho')) {
        onCommand('add_income');
        setLastCommand('Adicionar receita');
      } else {
        onCommand('add_transaction');
        setLastCommand('Adicionar transação');
      }
    }
    // Comandos de visualização
    else if (lowerText.includes('ver') || lowerText.includes('mostrar') || lowerText.includes('exibir')) {
      if (lowerText.includes('saldo') || lowerText.includes('conta')) {
        onCommand('view_balance');
        setLastCommand('Ver saldo');
      } else if (lowerText.includes('relatório') || lowerText.includes('estatística')) {
        onCommand('view_stats');
        setLastCommand('Ver estatísticas');
      } else if (lowerText.includes('transações')) {
        onCommand('view_transactions');
        setLastCommand('Ver transações');
      }
    }
    // Comandos de personalização
    else if (lowerText.includes('personalizar') || lowerText.includes('mudar') || lowerText.includes('alterar')) {
      if (lowerText.includes('avatar') || lowerText.includes('aparência')) {
        onCommand('customize_avatar');
        setLastCommand('Personalizar avatar');
      } else if (lowerText.includes('cenário') || lowerText.includes('ambiente')) {
        onCommand('customize_scene');
        setLastCommand('Personalizar cenário');
      }
    }
    // Comandos de ajuda
    else if (lowerText.includes('ajuda') || lowerText.includes('ajudar') || lowerText.includes('comandos')) {
      onCommand('show_help');
      setLastCommand('Mostrar ajuda');
    }
    // Saudações
    else if (lowerText.includes('olá') || lowerText.includes('oi') || lowerText.includes('e aí')) {
      onCommand('greeting');
      setLastCommand(`Olá! Eu sou ${avatarName}`);
    }
    // Despedida
    else if (lowerText.includes('tchau') || lowerText.includes('adeus') || lowerText.includes('até logo')) {
      onCommand('goodbye');
      setLastCommand('Tchau! Até logo!');
      onClose();
    }
    // Comando não reconhecido
    else {
      onCommand('unknown');
      setLastCommand('Comando não reconhecido');
    }
    
    setIsProcessing(false);
  };

  useEffect(() => {
    if (recognizedText && !isListening) {
      processCommand(recognizedText);
    }
  }, [recognizedText, isListening]);

  const getListeningAnimation = () => {
    if (isListening) {
      return (
        <View style={styles.listeningAnimation}>
          <View style={[styles.wave, styles.wave1]} />
          <View style={[styles.wave, styles.wave2]} />
          <View style={[styles.wave, styles.wave3]} />
        </View>
      );
    }
    return null;
  };

  const helpCommands = [
    { command: 'Adicionar despesa', example: 'Adicionar uma despesa de 50 reais' },
    { command: 'Ver saldo', example: 'Me mostre meu saldo' },
    { command: 'Personalizar avatar', example: 'Quero personalizar meu avatar' },
    { command: 'Mudar cenário', example: 'Mudar para o cenário de praia' },
    { command: 'Ver estatísticas', example: 'Mostrar minhas estatísticas' },
    { command: 'Ajuda', example: 'Me ajude' },
  ];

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
          <Text style={styles.headerTitle}>Assistente de Voz</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.content}>
          {/* Avatar Section */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarContainer}>
              <Animated.View style={[styles.avatarCircle, { transform: [{ scale: pulseAnimation }] }]}>
                <Ionicons name="mic" size={48} color={isListening ? '#4CAF50' : '#666'} />
              </Animated.View>
              {getListeningAnimation()}
            </View>
            <Text style={styles.avatarName}>{avatarName}</Text>
            <Text style={styles.statusText}>
              {isListening ? 'Ouvindo...' : isProcessing ? 'Processando...' : 'Toque para falar'}
            </Text>
          </View>

          {/* Recognized Text */}
          {recognizedText ? (
            <View style={styles.recognizedSection}>
              <Text style={styles.recognizedTitle}>Comando reconhecido:</Text>
              <Text style={styles.recognizedText}>"{recognizedText}"</Text>
              {lastCommand && (
                <View style={styles.commandResult}>
                  <Text style={styles.commandText}>Ação: {lastCommand}</Text>
                </View>
              )}
            </View>
          ) : null}

          {/* Voice Control */}
          <View style={styles.controlSection}>
            <TouchableOpacity
              style={[
                styles.listenButton,
                isListening && styles.listenButtonActive,
                isProcessing && styles.listenButtonProcessing,
              ]}
              onPress={isListening ? stopListening : startListening}
              disabled={isProcessing}>
              <Ionicons 
                name={isListening ? "stop" : "mic"} 
                size={32} 
                color="white" 
              />
              <Text style={styles.listenButtonText}>
                {isListening ? 'Parar' : isProcessing ? 'Processando...' : 'Iniciar'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Help Section */}
          <View style={styles.helpSection}>
            <Text style={styles.helpTitle}>Comandos Disponíveis</Text>
            {helpCommands.map((item, index) => (
              <View key={index} style={styles.helpItem}>
                <View style={styles.helpCommand}>
                  <Ionicons name="chevron-forward" size={16} color="#4CAF50" />
                  <Text style={styles.helpCommandText}>{item.command}</Text>
                </View>
                <Text style={styles.helpExample}>Ex: "{item.example}"</Text>
              </View>
            ))}
          </View>

          {/* Tips */}
          <View style={styles.tipsSection}>
            <Text style={styles.tipsTitle}>Dicas</Text>
            <View style={styles.tipItem}>
              <Ionicons name="bulb" size={16} color="#FF9800" />
              <Text style={styles.tipText}>Fale de forma clara e pausada</Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="volume-high" size={16} color="#FF9800" />
              <Text style={styles.tipText}>Mantenha o celular próximo à boca</Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="wifi" size={16} color="#FF9800" />
              <Text style={styles.tipText}>Funciona melhor em ambientes silenciosos</Text>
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
  placeholder: {
    width: 24,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  avatarSection: {
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 30,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#e0e0e0',
  },
  listeningAnimation: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wave: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#4CAF50',
    opacity: 0,
  },
  wave1: {
    transform: [{ scale: 1.2 }],
  },
  wave2: {
    transform: [{ scale: 1.4 }],
  },
  wave3: {
    transform: [{ scale: 1.6 }],
  },
  avatarName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  statusText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  recognizedSection: {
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
  recognizedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 10,
  },
  recognizedText: {
    fontSize: 18,
    color: '#4CAF50',
    fontStyle: 'italic',
    marginBottom: 15,
    textAlign: 'center',
  },
  commandResult: {
    backgroundColor: '#f0f8f0',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  commandText: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
  controlSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  listenButton: {
    backgroundColor: '#4CAF50',
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  listenButtonActive: {
    backgroundColor: '#e74c3c',
  },
  listenButtonProcessing: {
    backgroundColor: '#FF9800',
  },
  listenButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  helpSection: {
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
  helpTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  helpItem: {
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  helpCommand: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  helpCommandText: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '600',
    marginLeft: 8,
  },
  helpExample: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginLeft: 24,
  },
  tipsSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
    flex: 1,
  },
});
