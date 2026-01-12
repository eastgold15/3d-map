import React from 'react';
import { Text } from '@react-three/drei';
import { SSOTLayerConfig } from '../types';

interface LayerPlateProps {
  config: SSOTLayerConfig;
  position: [number, number, number];
  rotation: [number, number, number];
  isActive: boolean;
  width?: number;
  depth?: number;
}

export const LayerPlate: React.FC<LayerPlateProps> = ({
  config,
  position,
  rotation,
  isActive,
  width = 30,
  depth = 30
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* The Glass Deck */}
      <mesh receiveShadow>
        <boxGeometry args={[width, 0.5, depth]} />
        <meshPhysicalMaterial
          color={config.color}
          transparent
          opacity={isActive ? 0.3 : 0.1}
          transmission={0.2}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>
      
      {/* Grid Helper on the plate */}
      <gridHelper args={[width, 10, config.color, '#222222']} position={[0, 0.26, 0]} />

      {/* Watermark Label */}
      <Text
        position={[-width/2 + 2, 0.3, -depth/2 + 2]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={2}
        color={config.color}
        fillOpacity={0.5}
        anchorX="left"
        anchorY="top"
      >
        {config.name.toUpperCase()}
      </Text>
      <Text
        position={[-width/2 + 2, 0.3, -depth/2 + 5]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.8}
        color={config.color}
        fillOpacity={0.3}
        anchorX="left"
        anchorY="top"
      >
        {config.description}
      </Text>
    </group>
  );
};
