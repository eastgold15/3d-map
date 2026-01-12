import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ViewMode, AppState, Action } from '../types';

interface CameraRigProps {
  state: AppState;
  dispatch: (action: Action) => void;
}

export const CameraRig: React.FC<CameraRigProps> = ({ state, dispatch }) => {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 50, 50));
  const lookAtPos = useRef(new THREE.Vector3(0, 0, 0));

  // --- Interaction Handler for Ctrl+Scroll ---
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
        const direction = e.deltaY > 0 ? 1 : -1;
        dispatch({ type: 'DELTA_LAYER_FOCUS', payload: direction });
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [dispatch]);


  // --- Logic to determine Target Position based on State ---
  useEffect(() => {
    // Basic positions
    if (state.viewMode === ViewMode.STRUCTURE) {
      // View 1: Vertical Stack
      // Focus on the specific layer in the Y stack
      // Layers are at Y = 0, -20, -40...
      const layerY = -state.focusedLayerIndex * 20;
      
      // If a file is selected, zoom in
      if (state.selectedFileId) {
        targetPos.current.set(10, layerY + 5, 10);
        lookAtPos.current.set(0, layerY, 0);
      } else {
        // General Layer View
        targetPos.current.set(40, layerY + 20, 40);
        lookAtPos.current.set(0, layerY, 0);
      }

    } else {
      // View 2: Horizontal Flow (Poker Spread)
      // Layers are at X = 0, 20, 40...
      const layerX = state.focusedLayerIndex * 25;

       // If a file is selected, zoom in
       if (state.selectedFileId) {
        targetPos.current.set(layerX + 5, 5, 10);
        lookAtPos.current.set(layerX, 0, 0);
      } else {
        // General Stream View (Side scrolling)
        targetPos.current.set(layerX, 15, 35);
        lookAtPos.current.set(layerX + 10, 0, 0); // Look slightly ahead
      }
    }
  }, [state.viewMode, state.focusedLayerIndex, state.selectedFileId]);

  // --- Frame Loop for Animation ---
  useFrame((state) => {
    // Smooth Lerp
    state.camera.position.lerp(targetPos.current, 0.05);
    
    // Smooth LookAt (manual implementation for lerping the target)
    // We can't just lerp the lookAt vector, we need to apply it to the camera
    const currentLook = new THREE.Vector3(0, 0, -1).applyQuaternion(state.camera.quaternion).add(state.camera.position);
    currentLook.lerp(lookAtPos.current, 0.05);
    state.camera.lookAt(currentLook);
  });

  return null;
};
