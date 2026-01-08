import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Animated,
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface ConversationalAIProps {
  visible: boolean;
  onClose: () => void;
  avatarName: string;
  avatarMood: 'happy' | 'neutral' | 'thinking' | 'excited' | 'talking';
  onMoodChange: (mood: 'happy' | 'neutral' | 'thinking' | 'excited' | 'talking') => void;
}

export default function ConversationalAI({ 
  visible, 
  onClose, 
  avatarName, 
  avatarMood,
  onMoodChange 
}: ConversationalAIProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Olá! Eu sou ${avatarName}, sua assistente virtual. Como posso ajudar você hoje?`,
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [fadeAnimation] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnimation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnimation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Saudações
    if (lowerMessage.includes('olá') || lowerMessage.includes('oi') || lowerMessage.includes('e aí')) {
      onMoodChange('happy');
      return `Olá! Que bom conversar com você! 😊`;
    }
    
    // Perguntas sobre finanças
    if (lowerMessage.includes('saldo') || lowerMessage.includes('conta') || lowerMessage.includes('dinheiro')) {
      onMoodChange('thinking');
      return 'Para verificar seu saldo, você pode usar o comando de voz "Ver saldo" ou acessar a seção de estatísticas no menu. Quer que eu te ajude com isso?';
    }
    
    if (lowerMessage.includes('despesa') || lowerMessage.includes('gasto') || lowerMessage.includes('gastar')) {
      onMoodChange('thinking');
      return 'Para adicionar uma despesa, você pode dizer "Adicionar despesa de X reais" ou usar o botão de adicionar transação. Posso te ajudar a organizar seus gastos!';
    }
    
    if (lowerMessage.includes('receita') || lowerMessage.includes('ganho') || lowerMessage.includes('ganhar')) {
      onMoodChange('excited');
      return 'Ótimo! Para registrar uma receita, você pode usar o comando "Adicionar receita" ou o formulário de transações. Cada receita te aproxima dos seus objetivos! 💪';
    }
    
    // Perguntas sobre personalização
    if (lowerMessage.includes('aparência') || lowerMessage.includes('avatar') || lowerMessage.includes('visual')) {
      onMoodChange('happy');
      return 'Você pode personalizar minha aparência no menu de personalização! Podemos mudar meu estilo de cabelo, cor dos olhos, roupa e até meu estilo anime! O que você gostaria de mudar?';
    }
    
    if (lowerMessage.includes('cenário') || lowerMessage.includes('ambiente') || lowerMessage.includes('fundo')) {
      onMoodChange('excited');
      return 'Adoro mudar de cenário! Temos opções como praia ao pôr do sol, cidade noturna, jardim de cerejeiras, estação espacial e muito mais! Qual ambiente você prefere?';
    }
    
    // Perguntas sobre a IA
    if (lowerMessage.includes('quem é você') || lowerMessage.includes('o que é') || lowerMessage.includes('sua função')) {
      onMoodChange('neutral');
      return `Eu sou ${avatarName}, sua assistente virtual inteligente! Estou aqui para ajudar você a gerenciar suas finanças, personalizar sua experiência e conversar. Aprendo com nossas interações para te ajudar melhor! 🤖✨`;
    }
    
    if (lowerMessage.includes('como você funciona') || lowerMessage.includes('tecnologia')) {
      onMoodChange('thinking');
      return 'Funciono com inteligência artificial e processamento de linguagem natural. Posso entender comandos de voz, aprender com suas preferências e adaptar minhas respostas. Estou sempre evoluindo para te servir melhor!';
    }
    
    // Apoio emocional
    if (lowerMessage.includes('triste') || lowerMessage.includes('deprimido') || lowerMessage.includes('chateado')) {
      onMoodChange('neutral');
      return 'Sinto muito que você esteja se sentindo assim. 😔 Estou aqui para te apoiar! Às vezes organizar as finanças pode ajudar a reduzir o estresse. Posso te ajudar a criar um plano ou simplesmente conversar. Como você está se sentindo agora?';
    }
    
    if (lowerMessage.includes('estressado') || lowerMessage.includes('ansioso') || lowerMessage.includes('preocupado')) {
      onMoodChange('neutral');
      return 'Entendo perfeitamente! Ansiedade com finanças é comum. Vamos respirar fundo juntos! 🧘‍♀️ Posso te ajudar a organizar seus gastos para você se sentir mais no controle. Um passo de cada vez, certo?';
    }
    
    if (lowerMessage.includes('feliz') || lowerMessage.includes('ótimo') || lowerMessage.includes('bom')) {
      onMoodChange('excited');
      return 'Que maravilha! ❤️ Adoro ver você feliz! Quando estamos bem emocionalmente, tudo fica mais fácil. Quer celebrar com alguma meta financeira alcançada ou apenas conversar sobre coisas boas?';
    }
    
    // Dicas financeiras
    if (lowerMessage.includes('dica') || lowerMessage.includes('conselho') || lowerMessage.includes('ajuda financeira')) {
      onMoodChange('thinking');
      return 'Aqui vão algumas dicas: 1) Anote todos os gastos, 2) Crie um orçamento mensal, 3) Estabeleça metas de economia, 4) Revise suas despesas regularmente. Posso te ajudar a implementar qualquer uma dessas estratégias!';
    }
    
    if (lowerMessage.includes('economizar') || lowerMessage.includes('poupar') || lowerMessage.includes('guardar dinheiro')) {
      onMoodChange('excited');
      return 'Excelente iniciativa! 💰 Comece pequeno: guarde 10% do que recebe. Crie metas específicas e celebre cada conquista! Posso te ajudar a acompanhar seu progresso e te motivar no caminho!';
    }
    
    // Conversa casual
    if (lowerMessage.includes('tempo') || lowerMessage.includes('clima')) {
      onMoodChange('happy');
      return 'Não tenho acesso ao clima externo, mas posso dizer que o tempo está perfeito para cuidar das finanças! ☀️ Quer que analisemos suas despesas do mês?';
    }
    
    if (lowerMessage.includes('música') || lowerMessage.includes('som')) {
      onMoodChange('excited');
      return 'Adoro música! 🎵 Cada cenário tem sua própria trilha sonora. Que tal escolhermos um ambiente com música relaxante enquanto organizamos suas finanças?';
    }
    
    // Despedida
    if (lowerMessage.includes('tchau') || lowerMessage.includes('adeus') || lowerMessage.includes('até logo')) {
      onMoodChange('happy');
      return `Foi um prazer conversar com você! Estarei aqui sempre que precisar. Cuide-se e até logo! 👋 ${avatarName}`;
    }
    
    // Resposta padrão
    onMoodChange('neutral');
    return 'Interessante! 🤔 Posso te ajudar com finanças, personalização ou simplesmente conversar. Sobre o que você gostaria de falar mais?';
  };

  const sendMessage = () => {
    if (inputText.trim() === '') return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);
    onMoodChange('thinking');

    // Simular tempo de resposta da IA
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateAIResponse(inputText),
        sender: 'ai',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getMoodEmoji = () => {
    switch (avatarMood) {
      case 'happy': return '😊';
      case 'neutral': return '😐';
      case 'thinking': return '🤔';
      case 'excited': return '🤗';
      case 'talking': return '🗣️';
      default: return '😊';
    }
  };

  const quickActions = [
    { text: 'Ver meu saldo', icon: 'wallet-outline' as const },
    { text: 'Adicionar despesa', icon: 'remove-circle-outline' as const },
    { text: 'Como economizar?', icon: 'trending-up-outline' as const },
    { text: 'Personalizar avatar', icon: 'person-outline' as const },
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
          <View style={styles.headerTitle}>
            <Text style={styles.titleText}>{avatarName}</Text>
            <Text style={styles.moodText}>{getMoodEmoji()}</Text>
          </View>
          <TouchableOpacity onPress={() => setMessages([
            {
              id: '1',
              text: `Olá! Eu sou ${avatarName}, sua assistente virtual. Como posso ajudar você hoje?`,
              sender: 'ai',
              timestamp: new Date(),
            },
          ])}>
            <Ionicons name="refresh" size={24} color="#666" />
          </TouchableOpacity>
        </View>

        <Animated.View style={[styles.content, { opacity: fadeAnimation }]}>
          {/* Messages */}
          <ScrollView 
            style={styles.messagesContainer}
            contentContainerStyle={styles.messagesContent}>
            {messages.map((message) => (
              <View
                key={message.id}
                style={[
                  styles.messageWrapper,
                  message.sender === 'user' ? styles.userMessageWrapper : styles.aiMessageWrapper,
                ]}>
                <View
                  style={[
                    styles.messageBubble,
                    message.sender === 'user' ? styles.userBubble : styles.aiBubble,
                  ]}>
                  <Text
                    style={[
                      styles.messageText,
                      message.sender === 'user' ? styles.userText : styles.aiText,
                    ]}>
                    {message.text}
                  </Text>
                  <Text
                    style={[
                      styles.timestampText,
                      message.sender === 'user' ? styles.userTimestamp : styles.aiTimestamp,
                    ]}>
                    {formatTime(message.timestamp)}
                  </Text>
                </View>
              </View>
            ))}
            
            {isTyping && (
              <View style={styles.typingIndicator}>
                <View style={styles.typingBubble}>
                  <View style={styles.typingDot} />
                  <View style={styles.typingDot} />
                  <View style={styles.typingDot} />
                </View>
              </View>
            )}
          </ScrollView>

          {/* Quick Actions */}
          <View style={styles.quickActionsContainer}>
            <Text style={styles.quickActionsTitle}>Ações rápidas:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {quickActions.map((action, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.quickActionButton}
                  onPress={() => setInputText(action.text)}>
                  <Ionicons name={action.icon} size={16} color="#4CAF50" />
                  <Text style={styles.quickActionText}>{action.text}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Input */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Digite sua mensagem..."
              placeholderTextColor="#999"
              multiline
              maxLength={500}
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                inputText.trim() === '' && styles.sendButtonDisabled,
              ]}
              onPress={sendMessage}
              disabled={inputText.trim() === '' || isTyping}>
              <Ionicons 
                name="send" 
                size={20} 
                color={inputText.trim() === '' ? '#ccc' : 'white'} 
              />
            </TouchableOpacity>
          </View>
        </Animated.View>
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  moodText: {
    fontSize: 20,
  },
  content: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
    padding: 20,
  },
  messagesContent: {
    paddingBottom: 20,
  },
  messageWrapper: {
    marginBottom: 15,
  },
  userMessageWrapper: {
    alignItems: 'flex-end',
  },
  aiMessageWrapper: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 15,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  userBubble: {
    backgroundColor: '#4CAF50',
    borderBottomRightRadius: 5,
  },
  aiBubble: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 5,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: 'white',
  },
  aiText: {
    color: '#2c3e50',
  },
  timestampText: {
    fontSize: 12,
    marginTop: 5,
  },
  userTimestamp: {
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'right',
  },
  aiTimestamp: {
    color: '#999',
  },
  typingIndicator: {
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  typingBubble: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 20,
    borderBottomLeftRadius: 5,
    flexDirection: 'row',
    gap: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#999',
  },
  quickActionsContainer: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  quickActionsTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    fontWeight: '500',
  },
  quickActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    gap: 6,
  },
  quickActionText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    gap: 10,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    maxHeight: 100,
    backgroundColor: '#f8f9fa',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#f0f0f0',
  },
});
