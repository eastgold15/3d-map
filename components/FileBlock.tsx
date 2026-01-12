import React, { useRef, useMemo } from 'react';
import { Box, Text, Billboard, Edges } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SystemFile, ViewMode } from '../types';
import { FunctionOrb } from './FunctionOrb';

interface FileBlockProps {
  file: SystemFile;
  position: [number, number, number];
  color: string;
  viewMode: ViewMode;
  isSelected: boolean;
  isFiltered: boolean;
  selectedFunctionId: string | null;
  onSelect: () => void;
  onFunctionSelect: (id: string) => void;
  opacity?: number;
}

export const FileBlock: React.FC<FileBlockProps> = ({
  file,
  position,
  color,
  viewMode,
  isSelected,
  isFiltered,
  selectedFunctionId,
  onSelect,
  onFunctionSelect,
  opacity = 1
}) => {
  const groupRef = useRef<THREE.Group>(null);
  
  // Layout functions inside the crystal
  const functionPositions = useMemo(() => {
    return file.functions.map((_, i) => {
      // Spiral layout inside the cube
      const angle = i * 2;
      const radius = 0.8;
      return [
        Math.cos(angle) * radius,
        (i - file.functions.length / 2) * 0.5,
        Math.sin(angle) * radius
      ] as [number, number, number];
    });
  }, [file.functions]);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Slight rotation if floating in view 1
    if (viewMode === ViewMode.STRUCTURE && !isSelected) {
       // groupRef.current.rotation.y += 0.005;
    } else {
       // Snap to straight
       groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, 0, 0.1);
    }
  });

  // Calculate dynamic dimensions based on content
  const height = Math.max(3, file.functions.length * 0.6);
  
  // Conditional rendering based on filtering
  if (!isFiltered) return null;

  return (
    <group 
      ref={groupRef} 
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* The Crystal Container */}
      <Box args={[2.5, height, 2.5]}>
        <meshPhysicalMaterial
          color={color}
          transparent
          opacity={isSelected ? 0.1 : 0.6 * opacity}
          transmission={0.5}
          roughness={0.1}
          metalness={0.1}
          thickness={2}
          clearcoat={1}
        />
        <Edges color={isSelected ? "white" : color} threshold={15} />
      </Box>

      {/* Label (Always visible) */}
      <group position={[0, height / 2 + 0.5, 0]}>
        <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
          <Text
            fontSize={0.4}
            color="white"
            anchorX="center"
            anchorY="bottom"
            outlineWidth={0.02}
            outlineColor="#000000"
          >
            {file.name}
          </Text>
        </Billboard>
      </group>

      {/* Internal Functions (Visible when selected or close LOD) */}
      {isSelected && (
        <group>
            {file.functions.map((func, i) => (
              <FunctionOrb
                key={func.id}
                func={func}
                position={functionPositions[i]}
                color={color}
                isSelected={selectedFunctionId === func.id}
                onClick={() => onFunctionSelect(func.id)}
              />
            ))}
        </group>
      )}
    </group>
  );
};
