'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';

function ParticleRing() {
  const ref = useRef<THREE.Points>(null);
  
  const [positions] = useState(() => {
    const count = 2500;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = Math.cbrt(Math.random()) * 2.0; // sphere radius 2.0
      
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.05;
      ref.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#7C3AED"
        size={0.015}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

export default function HeroParticles() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-primary-dark">
      <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_40%,#0A0A1A_100%] z-10 pointer-events-none" />
      <Canvas camera={{ position: [0, 0, 2], fov: 60 }}>
        <color attach="background" args={['#0A0A1A']} />
        <ambientLight intensity={0.5} />
        <ParticleRing />
      </Canvas>
    </div>
  );
}
