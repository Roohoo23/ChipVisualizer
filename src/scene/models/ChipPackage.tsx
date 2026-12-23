import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { createPackageTopTexture } from '../textures';
import { getPinGeometry, PINOUT_32 } from '../../data/pinoutData';
import { useExplorerStore } from '../../store/useExplorerStore';

interface ChipPackageProps {
  clippingPlanes: THREE.Plane[];
}

export function ChipPackage({ clippingPlanes }: ChipPackageProps) {
  const lidOpen = useExplorerStore((s) => s.lidOpen);
  const mode = useExplorerStore((s) => s.mode);
  const hoveredPinNumber = useExplorerStore((s) => s.hoveredPinNumber);
  const selectedPinNumber = useExplorerStore((s) => s.selectedPinNumber);
  const setHoveredPin = useExplorerStore((s) => s.setHoveredPin);
  const selectPin = useExplorerStore((s) => s.selectPin);
  const sliceEnabled = useExplorerStore((s) => s.sliceEnabled);
  const slicePosition = useExplorerStore((s) => s.slicePosition);

  const lidGroupRef = useRef<THREE.Group>(null);
  const lidMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const topTexture = useMemo(() => createPackageTopTexture(), []);

  const pinItems = useMemo(
    () =>
      PINOUT_32.map((pin) => ({
        pin,
        geom: getPinGeometry(pin),
      })),
    []
  );

  useFrame((_, delta) => {
    if (!lidGroupRef.current) return;
    const targetY = mode === 'layers' ? 4.8 : lidOpen ? 2.45 : 0.34;
    const targetRotX = lidOpen ? -0.14 : 0;
    const targetOpacity = mode === 'layers' ? 0 : lidOpen ? 0.22 : 1;

    const damp = 1 - Math.exp(-5.2 * delta);
    lidGroupRef.current.position.y = THREE.MathUtils.lerp(
      lidGroupRef.current.position.y,
      targetY,
      damp
    );
    lidGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      lidGroupRef.current.rotation.x,
      targetRotX,
      damp
    );

    if (lidMatRef.current) {
      lidMatRef.current.opacity = THREE.MathUtils.lerp(
        lidMatRef.current.opacity,
        targetOpacity,
        damp
      );
      lidMatRef.current.transparent = lidMatRef.current.opacity < 0.99;
      lidGroupRef.current.visible = lidMatRef.current.opacity > 0.02;
    }
  });

  const activePin = pinItems.find(
    (p) => p.pin.pinNumber === (hoveredPinNumber ?? selectedPinNumber)
  );

  return (
    <group name="tqfp32-package">
      {/* Lower Epoxy Base Substrate */}
      <mesh position={[0, -0.05, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.4, 0.22, 4.4]} />
        <meshStandardMaterial
          color="#121620"
          roughness={0.72}
          metalness={0.12}
          clippingPlanes={clippingPlanes}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Internal Copper Die Paddle (Flag) */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[3.15, 0.05, 3.15]} />
        <meshStandardMaterial
          color="#b45309"
          metalness={0.86}
          roughness={0.28}
          clippingPlanes={clippingPlanes}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Copper Leadframe Inner Fingers Ring */}
      <mesh position={[0, 0.075, 0]}>
        <boxGeometry args={[4.18, 0.03, 4.18]} />
        <meshStandardMaterial
          color="#94a3b8"
          metalness={0.82}
          roughness={0.32}
          clippingPlanes={clippingPlanes}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0.082, 0]}>
        <boxGeometry args={[3.88, 0.032, 3.88]} />
        <meshStandardMaterial
          color="#0b0f19"
          roughness={0.8}
          metalness={0.1}
          clippingPlanes={clippingPlanes}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 32 Interactive Gull-Wing Metallic Leads */}
      <group name="gull-wing-leads">
        {pinItems.map(({ pin, geom }) => {
          const isHighlighted =
            hoveredPinNumber === pin.pinNumber || selectedPinNumber === pin.pinNumber;
          const leadColor = isHighlighted ? '#7dd3fc' : '#cbd5e1';
          const emissive = isHighlighted ? '#38bdf8' : '#000000';
          const emissiveIntensity = isHighlighted ? 1.8 : 0;

          return (
            <group
              key={pin.pinNumber}
              position={geom.leadAnchor}
              rotation={[0, geom.leadRotY, 0]}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredPin(pin.pinNumber);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={(e) => {
                e.stopPropagation();
                setHoveredPin(null);
                document.body.style.cursor = 'auto';
              }}
              onClick={(e) => {
                e.stopPropagation();
                selectPin(pin.pinNumber);
              }}
            >
              <mesh position={[0, 0.04, 0.06]} castShadow>
                <boxGeometry args={[0.16, 0.055, 0.26]} />
                <meshStandardMaterial
                  color={leadColor}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                  metalness={0.92}
                  roughness={0.22}
                  clippingPlanes={clippingPlanes}
                  toneMapped={!isHighlighted}
                />
              </mesh>
              <mesh position={[0, -0.09, 0.24]} rotation={[0.62, 0, 0]} castShadow>
                <boxGeometry args={[0.16, 0.05, 0.34]} />
                <meshStandardMaterial
                  color={leadColor}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                  metalness={0.92}
                  roughness={0.22}
                  clippingPlanes={clippingPlanes}
                  toneMapped={!isHighlighted}
                />
              </mesh>
              <mesh position={[0, -0.2, 0.44]} castShadow receiveShadow>
                <boxGeometry args={[0.16, 0.05, 0.26]} />
                <meshStandardMaterial
                  color={isHighlighted ? '#bae6fd' : '#e2e8f0'}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                  metalness={0.94}
                  roughness={0.18}
                  clippingPlanes={clippingPlanes}
                  toneMapped={!isHighlighted}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Floating Pinout Tooltip */}
      {activePin && (
        <Html
          position={[
            activePin.geom.leadTip.x,
            activePin.geom.leadTip.y + 0.55,
            activePin.geom.leadTip.z,
          ]}
          center
          style={{ pointerEvents: 'none' }}
        >
          <div className="glass-panel rounded-xl px-3 py-2 border border-sky-400/50 whitespace-nowrap shadow-[0_0_24px_rgba(56,189,248,0.35)]">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 font-semibold">
                PIN {activePin.pin.pinNumber}
              </span>
              <span className="text-xs font-semibold text-white">
                {activePin.pin.arduinoLabel}
              </span>
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
              {activePin.pin.datasheetName} · {activePin.pin.category}
            </div>
          </div>
        </Html>
      )}

      {/* Animated Upper Epoxy Mold Cap */}
      <group ref={lidGroupRef} position={[0, 0.34, 0]} name="epoxy-lid">
        <mesh castShadow receiveShadow>
          <boxGeometry args={[4.38, 0.46, 4.38]} />
          <meshStandardMaterial
            ref={lidMatRef}
            color="#181d28"
            roughness={0.62}
            metalness={0.18}
            clippingPlanes={clippingPlanes}
            side={THREE.DoubleSide}
          />
        </mesh>

        <mesh position={[0, 0.233, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.28, 4.28]} />
          <meshStandardMaterial
            map={topTexture}
            roughness={0.55}
            metalness={0.22}
            transparent
            opacity={lidOpen ? 0.24 : 1}
            clippingPlanes={clippingPlanes}
          />
        </mesh>
      </group>

      {/* Glowing Cyan Laser Cross-Section Cut Plane Indicator */}
      {sliceEnabled && mode === 'package' && (
        <group position={[slicePosition, 0.25, 0]}>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[5.4, 1.35]} />
            <meshBasicMaterial
              color="#38bdf8"
              transparent
              opacity={0.08}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[0, 0.68, 0]}>
            <boxGeometry args={[0.018, 0.018, 5.4]} />
            <meshBasicMaterial color="#38bdf8" toneMapped={false} />
          </mesh>
          <mesh position={[0, -0.45, 0]}>
            <boxGeometry args={[0.018, 0.018, 5.4]} />
            <meshBasicMaterial color="#38bdf8" toneMapped={false} />
          </mesh>
        </group>
      )}
    </group>
  );
}
