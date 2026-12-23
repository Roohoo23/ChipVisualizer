import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Grid } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { CameraRig } from './CameraRig';
import { ChipPackage } from './models/ChipPackage';
import { SiliconDie } from './models/SiliconDie';
import { BondWires } from './models/BondWires';
import { SemiconductorStack } from './models/SemiconductorStack';
import { SignalTracer } from './models/SignalTracer';
import { useExplorerStore } from '../store/useExplorerStore';

export function SiliconScene() {
  const mode = useExplorerStore((s) => s.mode);
  const selectRegion = useExplorerStore((s) => s.selectRegion);
  const selectPin = useExplorerStore((s) => s.selectPin);
  const sliceEnabled = useExplorerStore((s) => s.sliceEnabled);
  const slicePosition = useExplorerStore((s) => s.slicePosition);

  const clippingPlanes = useMemo(() => {
    if (!sliceEnabled || mode !== 'package') return [];
    return [new THREE.Plane(new THREE.Vector3(-1, 0, 0), slicePosition)];
  }, [sliceEnabled, slicePosition, mode]);

  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [5.4, 4.4, 5.8], fov: 38, near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: 'high-performance', localClippingEnabled: true }}
        onPointerMissed={() => {
          selectPin(null);
          if (mode === 'architecture') {
            selectRegion(null);
          }
        }}
      >
        <color attach="background" args={['#05080f']} />
        <fog attach="fog" args={['#05080f', 12, 26]} />

        <ambientLight intensity={0.42} />
        <directionalLight
          position={[6, 9, 6]}
          intensity={1.65}
          castShadow
          shadow-mapSize={[2048, 2048]}
          color="#f8fafc"
        />
        <pointLight position={[-5, 3.5, -5]} intensity={18} distance={16} color="#38bdf8" />
        <pointLight position={[5, 2.5, -4]} intensity={10} distance={14} color="#6366f1" />

        <Suspense fallback={null}>
          <Environment preset="city" />

          <group position={[0, 0, 0]}>
            <ChipPackage clippingPlanes={clippingPlanes} />
            <SiliconDie clippingPlanes={clippingPlanes} />
            <BondWires visible={mode !== 'layers'} clippingPlanes={clippingPlanes} />
            <SignalTracer />
            <SemiconductorStack />
          </group>

          <ContactShadows
            position={[0, -0.23, 0]}
            opacity={0.62}
            scale={12}
            blur={2.2}
            far={4}
            color="#020617"
          />
          <Grid
            position={[0, -0.24, 0]}
            args={[24, 24]}
            cellSize={0.6}
            cellThickness={0.5}
            cellColor="#0f1c32"
            sectionSize={2.4}
            sectionThickness={1}
            sectionColor="#172c4d"
            fadeDistance={16}
            fadeStrength={1.6}
          />

          <EffectComposer multisampling={4}>
            <Bloom mipmapBlur luminanceThreshold={1.0} intensity={0.45} />
          </EffectComposer>
        </Suspense>

        <CameraRig />
      </Canvas>
    </div>
  );
}
