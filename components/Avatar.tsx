import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

interface AvatarProps {
  mood?: 'happy' | 'neutral' | 'thinking' | 'excited' | 'talking';
  isSpeaking?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export default function Avatar({ mood = 'neutral', isSpeaking = false, size = 'medium' }: AvatarProps) {
  const [blinkAnimation] = useState(new Animated.Value(1));
  const [mouthAnimation] = useState(new Animated.Value(1));
  const [headAnimation] = useState(new Animated.Value(0));

  const getSize = () => {
    switch (size) {
      case 'small': return 80;
      case 'medium': return 120;
      case 'large': return 160;
      default: return 120;
    }
  };

  const avatarSize = getSize();

  // Blink animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      Animated.sequence([
        Animated.timing(blinkAnimation, {
          toValue: 0.1,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(blinkAnimation, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
    }, 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Speaking animation
  useEffect(() => {
    if (isSpeaking) {
      const speakInterval = setInterval(() => {
        Animated.sequence([
          Animated.timing(mouthAnimation, {
            toValue: 1.2,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(mouthAnimation, {
            toValue: 0.8,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start();
      }, 400);

      return () => clearInterval(speakInterval);
    } else {
      Animated.timing(mouthAnimation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [isSpeaking]);

  // Head movement based on mood
  useEffect(() => {
    let animationConfig: any = {};
    
    switch (mood) {
      case 'excited':
        animationConfig = {
          toValue: 5,
          duration: 500,
        };
        break;
      case 'thinking':
        animationConfig = {
          toValue: -3,
          duration: 800,
        };
        break;
      case 'happy':
        animationConfig = {
          toValue: 2,
          duration: 600,
        };
        break;
      default:
        animationConfig = {
          toValue: 0,
          duration: 400,
        };
    }

    Animated.timing(headAnimation, {
      ...animationConfig,
      useNativeDriver: true,
    }).start();
  }, [mood]);

  const getEyeExpression = () => {
    switch (mood) {
      case 'happy':
        return 'happy-outline';
      case 'excited':
        return 'star-outline';
      case 'thinking':
        return 'search-outline';
      default:
        return 'eye-outline';
    }
  };

  const getMouthExpression = () => {
    switch (mood) {
      case 'happy':
        return 'happy';
      case 'excited':
        return 'ellipse';
      case 'talking':
        return 'radio-outline';
      case 'thinking':
        return 'remove-outline';
      default:
        return 'remove-outline';
    }
  };

  return (
    <View style={[styles.container, { width: avatarSize, height: avatarSize }]}>
      {/* Head */}
      <Animated.View
        style={[
          styles.head,
          {
            width: avatarSize * 0.8,
            height: avatarSize * 0.8,
            transform: [{ translateY: headAnimation }],
          },
        ]}>
        
        {/* Eyes */}
        <View style={styles.eyesContainer}>
          <Animated.View
            style={[
              styles.eye,
              {
                width: avatarSize * 0.15,
                height: avatarSize * 0.15,
                opacity: blinkAnimation,
              },
            ]}>
            <Ionicons
              name={getEyeExpression()}
              size={avatarSize * 0.12}
              color="#2c3e50"
            />
          </Animated.View>
          
          <Animated.View
            style={[
              styles.eye,
              {
                width: avatarSize * 0.15,
                height: avatarSize * 0.15,
                opacity: blinkAnimation,
              },
            ]}>
            <Ionicons
              name={getEyeExpression()}
              size={avatarSize * 0.12}
              color="#2c3e50"
            />
          </Animated.View>
        </View>

        {/* Mouth */}
        <Animated.View
          style={[
            styles.mouth,
            {
              transform: [{ scale: mouthAnimation }],
            },
          ]}>
          <Ionicons
            name={getMouthExpression()}
            size={avatarSize * 0.2}
            color="#e74c3c"
          />
        </Animated.View>

        {/* Blush for happy/excited moods */}
        {(mood === 'happy' || mood === 'excited') && (
          <View style={styles.blushContainer}>
            <View style={[styles.blush, { width: avatarSize * 0.1, height: avatarSize * 0.05 }]} />
            <View style={[styles.blush, { width: avatarSize * 0.1, height: avatarSize * 0.05 }]} />
          </View>
        )}
      </Animated.View>

      {/* Body */}
      <View
        style={[
          styles.body,
          {
            width: avatarSize * 0.9,
            height: avatarSize * 0.6,
          },
        ]}>
        {/* Simple body decoration */}
        <View style={styles.bodyDecoration} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  head: {
    backgroundColor: '#fdbcb4',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  eyesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',
    position: 'absolute',
    top: '30%',
  },
  eye: {
    backgroundColor: 'white',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mouth: {
    position: 'absolute',
    bottom: '25%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  blushContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    top: '45%',
  },
  blush: {
    backgroundColor: 'rgba(255, 182, 193, 0.6)',
    borderRadius: 50,
  },
  body: {
    backgroundColor: '#4a90e2',
    borderRadius: 20,
    marginTop: -10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  bodyDecoration: {
    width: '60%',
    height: 3,
    backgroundColor: 'white',
    borderRadius: 2,
    opacity: 0.7,
  },
});
