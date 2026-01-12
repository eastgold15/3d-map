import React, { useContext, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars, Environment } from '@react-three/drei';
import { AppContext } from '../App';
import { CameraRig } from './CameraRig';
import { LayerPlate } from './LayerPlate';
import { FileBlock } from './FileBlock';
import { LAYERS, SYSTEM_FILES } from '../constants';
import { ViewMode } from '../types';

export const Scene3D: React.FC = () => {
  const { state, dispatch } = useContext(AppContext);

  // Filter files based on search query
  const filteredFiles = useMemo(() => {
    if (!state.searchQuery) return SYSTEM_FILES;
    const lowerQuery = state.searchQuery.toLowerCase();
    // If entity search matches, include all files for that entity
    return SYSTEM_FILES.filter(f => 
      f.name.toLowerCase().includes(lowerQuery) || 
      f.entity.toLowerCase().includes(lowerQuery)
    );
  }, [state.searchQuery]);

  return (
    <Canvas shadows camera={{ position: [50, 50, 50], fov: 45 }}>
      <color attach="background" args={['#050505']} />
      
      {/* Lighting & Environment */}
      <ambientLight intensity={0.5} />
      <pointLight position={[100, 100, 100]} intensity={1} castShadow />
      <pointLight position={[-50, -50, -50]} intensity={0.5} color="blue" />
      <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Environment preset="city" />

      {/* The Rig */}
      <CameraRig state={state} dispatch={dispatch} />

      {/* Render Layers and Contents */}
      <group>
        {LAYERS.map((layer) => {
          // --- Position Calculation ---
          let layerPos: [number, number, number] = [0, 0, 0];
          let layerRot: [number, number, number] = [0, 0, 0];

          if (state.viewMode === ViewMode.STRUCTURE) {
             // View 1: Vertical Stack (Y-axis)
             layerPos = [0, -layer.index * 20, 0];
          } else {
             // View 2: Horizontal Stream (X-axis)
             layerPos = [layer.index * 25, 0, 0];
          }

          // Files in this layer
          const layerFiles = filteredFiles.filter(f => f.layerId === layer.id);

          return (
            <group key={layer.id}>
              {/* The Deck */}
              <LayerPlate 
                config={layer} 
                position={layerPos} 
                rotation={layerRot} 
                isActive={state.focusedLayerIndex === layer.index} 
              />

              {/* The Files on the Deck */}
              {layerFiles.map((file, i) => {
                // Organize files in a grid or line
                let filePos: [number, number, number] = [0, 0, 0];
                
                if (state.viewMode === ViewMode.STRUCTURE) {
                  // Grid Layout
                  const cols = 4;
                  const row = Math.floor(i / cols);
                  const col = i % cols;
                  filePos = [
                    layerPos[0] - 10 + col * 6,
                    layerPos[1] + 2, // sitting on deck
                    layerPos[2] - 10 + row * 6
                  ];
                } else {
                  // View 2: Line them up nicely per entity if searching, or grid if not
                  // If searching, we want the "stream" effect where entities align
                  // But for simplicity, let's keep them somewhat grouped
                  const zOffset = (i - layerFiles.length / 2) * 5;
                  filePos = [
                    layerPos[0],
                    layerPos[1] + 2,
                    layerPos[2] + zOffset
                  ];
                }

                return (
                  <FileBlock
                    key={file.id}
                    file={file}
                    position={filePos}
                    color={layer.color}
                    viewMode={state.viewMode}
                    isSelected={state.selectedFileId === file.id}
                    isFiltered={true}
                    selectedFunctionId={state.selectedFunctionId}
                    onSelect={() => dispatch({ type: 'SELECT_FILE', payload: file.id })}
                    onFunctionSelect={(fnId) => dispatch({ type: 'SELECT_FUNCTION', payload: fnId })}
                  />
                );
              })}
            </group>
          );
        })}
      </group>

      {/* Global Click to deselect */}
      <mesh 
        visible={false} 
        position={[0, 0, 0]} 
        scale={[1000, 1000, 1000]}
        onClick={(e) => {
           // Only deselect if we clicked "air"
           if (e.delta < 10) { // e.delta is distance mouse moved during click
             dispatch({ type: 'SELECT_FILE', payload: null });
             dispatch({ type: 'SELECT_FUNCTION', payload: null });
           }
        }}
      >
         <sphereGeometry />
      </mesh>
    </Canvas>
  );
};
