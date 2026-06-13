'use client';

import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

interface WordProps {
  children: string;
  position: THREE.Vector3;
}

function Word({ children, position }: WordProps) {
  const textRef = useRef<any>(null);
  const [hovered, setHovered] = useState(false);
  const color = useMemo(() => new THREE.Color(), []);

  // Update color and scale based on hover status
  useFrame(() => {
    if (textRef.current) {
      textRef.current.material.color.lerp(
        color.set(hovered ? '#06B6D4' : '#94A3B8'),
        0.1
      );
      const targetScale = hovered ? 1.2 : 1.0;
      textRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
    }
  });

  return (
    <Text
      ref={textRef}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      position={position}
      fontSize={0.24}
      lineHeight={1}
      letterSpacing={-0.02}
      font="/font.woff" // Optional, default is used if fails
      material-toneMapped={false}
      anchorX="center"
      anchorY="middle"
    >
      {children}
    </Text>
  );
}

function Cloud({ words }: { words: string[] }) {
  const groupRef = useRef<THREE.Group>(null);

  // Distribute words evenly on a sphere using Fibonacci distribution
  const spherePositions = useMemo(() => {
    const list: [THREE.Vector3, string][] = [];
    const total = words.length;
    for (let i = 0; i < total; i++) {
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * k) / total);
      const theta = Math.PI * (1 + Math.sqrt(5)) * k;
      
      const radius = 1.8; // Orbit sphere radius
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      list.push([new THREE.Vector3(x, y, z), words[i]]);
    }
    return list;
  }, [words]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Slow rotation on mouse movements or automatic spin
      groupRef.current.rotation.y += delta * 0.08;
      groupRef.current.rotation.x += delta * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      {spherePositions.map(([pos, word], idx) => (
        <Word key={idx} position={pos}>
          {word}
        </Word>
      ))}
    </group>
  );
}

export default function SkillsGalaxy({ skillsList }: { skillsList: string[] }) {
  return (
    <div className="w-full h-[320px] md:h-[450px] cursor-grab active:cursor-grabbing relative">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 60 }} dpr={[1, 2]}>
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <Cloud words={skillsList} />
      </Canvas>
    </div>
  );
}
