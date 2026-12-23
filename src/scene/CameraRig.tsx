import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useExplorerStore } from '../store/useExplorerStore';

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const cameraGoal = useExplorerStore((s) => s.cameraGoal);
  const cameraTransitionId = useExplorerStore((s) => s.cameraTransitionId);
  const clearCameraGoal = useExplorerStore((s) => s.clearCameraGoal);

  const isTransitioning = useRef(false);
  const targetPos = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());

  useEffect(() => {
    if (cameraGoal) {
      targetPos.current.set(...cameraGoal.position);
      targetLookAt.current.set(...cameraGoal.target);
      isTransitioning.current = true;
    }
  }, [cameraGoal, cameraTransitionId]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;

    const damping = 1 - Math.exp(-4.6 * delta);
    camera.position.lerp(targetPos.current, damping);
    controlsRef.current.target.lerp(targetLookAt.current, damping);
    controlsRef.current.update();

    const posDist = camera.position.distanceTo(targetPos.current);
    const lookDist = controlsRef.current.target.distanceTo(targetLookAt.current);

    if (posDist < 0.025 && lookDist < 0.025) {
      isTransitioning.current = false;
      clearCameraGoal();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      rotateSpeed={0.72}
      zoomSpeed={0.85}
      panSpeed={0.7}
      minDistance={1.6}
      maxDistance={14}
      maxPolarAngle={Math.PI / 2 - 0.04}
      onStart={() => {
        // Immediately yield control to user for smooth free-roam
        if (isTransitioning.current) {
          isTransitioning.current = false;
          clearCameraGoal();
        }
      }}
    />
  );
}
