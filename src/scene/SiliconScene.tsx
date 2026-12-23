import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Grid } from '@react-three/drei';
import { CameraRig } from './CameraRig';
import { ChipPackage } from './models/ChipPackage';
import { SiliconDie } from './models/SiliconDie';
import { BondWires } from './models/BondWires';
import { SemiconductorStack } from './models/SemiconductorStack';
import { useExplorerStore } from '../store/useExplorerStore';

export function SiliconScene() {
  const mode = useExplorerStore((s) => s.mode);
  const selectRegion = useExplorerStore((s) => s.selectRegion);

  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [5.4, 4.4, 5.8], fov: 38, near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onPointerMissed={() => {
          if (mode === 'architecture') {
            selectRegion(null);
          }
        }}
      >
        <color attach="background" args={['#05080f']} />
        <fog attach="fog" args={['#05080f', 12, 26]} />

        {/* Studio Semiconductor Lighting */}
        <ambientLight intensity={0.42} />
        <directionalLight
          position={[6, 9, 6]}
          intensity={1.65}
          castShadow
          shadow-mapSize={[2048, 2048]}
          color="#f8fafc"
        />
        {/* Signature futuristic cyan rim light */}
        <pointLight position={[-5, 3.5, -5]} intensity={18} distance={16} color="#38bdf8" />
        <pointLight position={[5, 2.5, -4]} intensity={10} distance={14} color="#6366f1" />

        <Suspense fallback={null}>
          <Environment preset="city" />

          <group position={[0, 0, 0]}>
            <ChipPackage />
            <SiliconDie />
            <BondWires visible={mode !== 'layers'} />
            <SemiconductorStack />
          </group>

          {/* Subtle cleanroom floor grid & contact shadows */}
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
        </Suspense>

        <CameraRig />
      </Canvas>
    </div>
  );
}
