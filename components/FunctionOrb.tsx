import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SystemFunction } from '../types';

interface FunctionOrbProps {
  func: SystemFunction;
  position: [number, number, number];
  color: string;
  isSelected: boolean;
  onClick: (e: any) => void;
}

export const FunctionOrb: React.FC<FunctionOrbProps> = ({ func, position, color, isSelected, onClick }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.1;
      
      // Pulse scale if selected
      if (isSelected) {
        const scale = 1 + Math.sin(state.clock.elapsedTime * 5) * 0.2;
        meshRef.current.scale.set(scale, scale, scale);
      } else {
        meshRef.current.scale.set(1, 1, 1);
      }
    }
  });

  return (
    <group position={position}>
      <Sphere
        ref={meshRef}
        args={[0.3, 32, 32]}
        onClick={(e) => {
          e.stopPropagation();
          onClick(e);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
        }}
      >
        <MeshDistortMaterial
          color={isSelected ? '#ffffff' : color}
          emissive={isSelected ? '#ffffff' : color}
          emissiveIntensity={isSelected || hovered ? 2 : 0.5}
          distort={0.4}
          speed={2}
          roughness={0.2}
        />
      </Sphere>
      
      {(hovered || isSelected) && (
        <Html distanceFactor={10} position={[0, 0.5, 0]}>
          <div className="bg-black/80 text-white text-xs px-2 py-1 rounded border border-white/20 whitespace-nowrap pointer-events-none backdrop-blur-sm">
            {func.name}
          </div>
        </Html>
      )}
    </group>
  );
};
