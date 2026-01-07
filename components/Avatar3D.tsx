import { Environment, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import * as THREE from 'three';

interface Avatar3DProps {
  mood?: 'happy' | 'neutral' | 'thinking' | 'excited' | 'talking';
  isSpeaking?: boolean;
  customization: AvatarCustomization;
  position?: [number, number, number];
}

export interface AvatarCustomization {
  hairStyle: 'short' | 'long' | 'ponytail' | 'spiky';
  hairColor: string;
  eyeColor: string;
  skinColor: string;
  outfit: 'casual' | 'formal' | 'sporty' | 'anime';
  outfitColor: string;
  bodyType: 'slim' | 'normal' | 'athletic';
  animeStyle: 'shonen' | 'shojo' | 'chibi' | 'realistic';
}

// Componente 3D do corpo do avatar
function AvatarBody({ customization, mood, isSpeaking }: { 
  customization: AvatarCustomization; 
  mood: string; 
  isSpeaking: boolean; 
}) {
  const meshRef = useRef<THREE.Group>(null);
  const [blinkAnimation, setBlinkAnimation] = useState(0);

  // Animação de piscar
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlinkAnimation(prev => prev + 1);
    }, 3000);
    return () => clearInterval(blinkInterval);
  }, []);

  // Animação de fala
  const mouthScale = isSpeaking ? 1.2 + Math.sin(Date.now() * 0.01) * 0.3 : 1;

  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      {/* Cabeça */}
      <mesh position={[0, 1.6, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color={customization.skinColor} />
      </mesh>

      {/* Cabelo */}
      <group position={[0, 1.8, 0]}>
        {customization.hairStyle === 'short' && (
          <>
            <mesh position={[0, 0.2, 0.3]}>
              <sphereGeometry args={[0.35, 16, 16]} />
              <meshStandardMaterial color={customization.hairColor} />
            </mesh>
            <mesh position={[-0.15, 0.1, 0.25]}>
              <sphereGeometry args={[0.2, 8, 8]} />
              <meshStandardMaterial color={customization.hairColor} />
            </mesh>
            <mesh position={[0.15, 0.1, 0.25]}>
              <sphereGeometry args={[0.2, 8, 8]} />
              <meshStandardMaterial color={customization.hairColor} />
            </mesh>
          </>
        )}
        {customization.hairStyle === 'long' && (
          <>
            <mesh position={[0, 0.2, 0.3]}>
              <sphereGeometry args={[0.35, 16, 16]} />
              <meshStandardMaterial color={customization.hairColor} />
            </mesh>
            <mesh position={[-0.3, 0, 0]}>
              <cylinderGeometry args={[0.15, 0.15, 0.8, 8]} />
              <meshStandardMaterial color={customization.hairColor} />
            </mesh>
            <mesh position={[0.3, 0, 0]}>
              <cylinderGeometry args={[0.15, 0.15, 0.8, 8]} />
              <meshStandardMaterial color={customization.hairColor} />
            </mesh>
          </>
        )}
        {customization.hairStyle === 'ponytail' && (
          <>
            <mesh position={[0, 0.2, 0.3]}>
              <sphereGeometry args={[0.3, 16, 16]} />
              <meshStandardMaterial color={customization.hairColor} />
            </mesh>
            <mesh position={[0, -0.2, 0.4]}>
              <cylinderGeometry args={[0.1, 0.1, 0.6, 8]} />
              <meshStandardMaterial color={customization.hairColor} />
            </mesh>
          </>
        )}
      </group>

      {/* Olhos */}
      <group position={[0, 1.6, 0.35]}>
        <mesh position={[-0.12, 0.1, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh position={[-0.12, 0.1, 0.05]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color={customization.eyeColor} />
        </mesh>
        <mesh position={[0.12, 0.1, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh position={[0.12, 0.1, 0.05]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color={customization.eyeColor} />
        </mesh>
        
        {/* Pálpebras (animação de piscar) */}
        {(blinkAnimation % 2 === 0) && (
          <>
            <mesh position={[-0.12, 0.1, 0.08]}>
              <sphereGeometry args={[0.09, 16, 16, 0, Math.PI]} />
              <meshStandardMaterial color={customization.skinColor} />
            </mesh>
            <mesh position={[0.12, 0.1, 0.08]}>
              <sphereGeometry args={[0.09, 16, 16, 0, Math.PI]} />
              <meshStandardMaterial color={customization.skinColor} />
            </mesh>
          </>
        )}
      </group>

      {/* Boca */}
      <mesh position={[0, 1.4, 0.35]} scale={[mouthScale, 1, 1]}>
        <sphereGeometry args={[0.1, 16, 16, 0, Math.PI]} />
        <meshStandardMaterial color="#e74c3c" />
      </mesh>

      {/* Corpo */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.3, 0.4, 1.2, 16]} />
        <meshStandardMaterial color={customization.skinColor} />
      </mesh>

      {/* Braços */}
      <mesh position={[-0.5, 1.0, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.8, 8]} />
        <meshStandardMaterial color={customization.skinColor} />
      </mesh>
      <mesh position={[0.5, 1.0, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.8, 8]} />
        <meshStandardMaterial color={customization.skinColor} />
      </mesh>

      {/* Pernas */}
      <mesh position={[-0.15, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.15, 1.2, 8]} />
        <meshStandardMaterial color={customization.skinColor} />
      </mesh>
      <mesh position={[0.15, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.15, 1.2, 8]} />
        <meshStandardMaterial color={customization.skinColor} />
      </mesh>

      {/* Roupa */}
      {customization.outfit === 'casual' && (
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.35, 0.45, 0.8, 16]} />
          <meshStandardMaterial color={customization.outfitColor} />
        </mesh>
      )}
      {customization.outfit === 'formal' && (
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[0.8, 1.0, 0.3]} />
          <meshStandardMaterial color={customization.outfitColor} />
        </mesh>
      )}
      {customization.outfit === 'sporty' && (
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.32, 0.38, 0.9, 16]} />
          <meshStandardMaterial color={customization.outfitColor} />
        </mesh>
      )}
      {customization.outfit === 'anime' && (
        <group position={[0, 0.8, 0]}>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.4, 0.5, 0.4, 16]} />
            <meshStandardMaterial color={customization.outfitColor} />
          </mesh>
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[0.35, 0.4, 0.4, 16]} />
            <meshStandardMaterial color={customization.outfitColor} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export default function Avatar3D({ 
  mood = 'neutral', 
  isSpeaking = false, 
  customization,
  position = [0, 0, 0] 
}: Avatar3DProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.canvasContainer, { opacity: fadeAnim }]}>
        <Canvas shadows camera={{ position: [0, 2, 5], fov: 50 }}>
          <PerspectiveCamera makeDefault position={[0, 2, 5]} />
          <OrbitControls 
            enablePan={false}
            enableZoom={false}
            enableRotate={true}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
          />
          
          <ambientLight intensity={0.5} />
          <directionalLight 
            position={[10, 10, 5]} 
            intensity={1} 
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          
          <Suspense fallback={null}>
            <AvatarBody 
              customization={customization} 
              mood={mood} 
              isSpeaking={isSpeaking} 
            />
            
            {/* Chão para sombras */}
            <mesh 
              position={[0, -1, 0]} 
              rotation={[-Math.PI / 2, 0, 0]} 
              receiveShadow
            >
              <planeGeometry args={[10, 10]} />
              <meshStandardMaterial color="#f0f0f0" />
            </mesh>
          </Suspense>
          
          <Environment preset="sunset" />
        </Canvas>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  canvasContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});
