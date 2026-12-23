import { useMemo } from 'react';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { DIE_REGIONS } from '../../data/chipData';
import { PINOUT_32, SIGNAL_TRACES } from '../../data/pinoutData';
import { createBlockPatternTexture, createSiliconDieTexture } from '../textures';
import { useExplorerStore } from '../../store/useExplorerStore';
import { DieRegion } from '../../types/chip';

function DieBlock({
  region,
  interactive,
  clippingPlanes,
}: {
  region: DieRegion;
  interactive: boolean;
  clippingPlanes: THREE.Plane[];
}) {
  const selectedRegionId = useExplorerStore((s) => s.selectedRegionId);
  const hoveredRegionId = useExplorerStore((s) => s.hoveredRegionId);
  const selectRegion = useExplorerStore((s) => s.selectRegion);
  const setHoveredRegion = useExplorerStore((s) => s.setHoveredRegion);
  const mode = useExplorerStore((s) => s.mode);
  const thermalMode = useExplorerStore((s) => s.thermalMode);
  const hoveredPinNumber = useExplorerStore((s) => s.hoveredPinNumber);
  const selectedPinNumber = useExplorerStore((s) => s.selectedPinNumber);
  const activeTraceId = useExplorerStore((s) => s.activeTraceId);

  const isSelected = selectedRegionId === region.id;
  const isHovered = hoveredRegionId === region.id;

  const activePin = PINOUT_32.find((p) => p.pinNumber === (hoveredPinNumber ?? selectedPinNumber));
  const isPinLinked = activePin?.connectedRegionId === region.id;

  const activeTrace = SIGNAL_TRACES.find((t) => t.id === activeTraceId);
  const isTraceLinked = activeTrace ? activeTrace.hops.includes(region.id) : false;

  const patternTex = useMemo(
    () => createBlockPatternTexture(region.accentHex, region.category === 'Memory'),
    [region.accentHex, region.category]
  );

  const blockHeight = isSelected ? 0.095 : isHovered || isPinLinked ? 0.075 : 0.052;
  const emissiveColor = thermalMode
    ? new THREE.Color(region.thermalColor)
    : new THREE.Color(region.accentHex);
  const emissiveIntensity = thermalMode
    ? 0.85
    : isSelected
    ? 1.15
    : isPinLinked || isTraceLinked
    ? 0.85
    : isHovered
    ? 0.45
    : 0.12;

  return (
    <group position={[region.position[0], 0.22 + blockHeight / 2, region.position[1]]}>
      <mesh
        castShadow
        receiveShadow
        onClick={(e) => {
          if (!interactive) return;
          e.stopPropagation();
          selectRegion(region.id);
        }}
        onPointerOver={(e) => {
          if (!interactive) return;
          e.stopPropagation();
          setHoveredRegion(region.id);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          if (!interactive) return;
          e.stopPropagation();
          setHoveredRegion(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <boxGeometry args={[region.size[0], blockHeight, region.size[1]]} />
        <meshStandardMaterial
          map={thermalMode ? null : patternTex}
          color={thermalMode ? region.thermalColor : isSelected || isHovered ? '#ffffff' : '#dbeafe'}
          emissive={emissiveColor}
          emissiveIntensity={emissiveIntensity}
          metalness={thermalMode ? 0.25 : 0.55}
          roughness={thermalMode ? 0.45 : 0.28}
          clippingPlanes={clippingPlanes}
          toneMapped={!(isSelected || isPinLinked || isTraceLinked)}
        />
      </mesh>

      {(isSelected || isHovered || isPinLinked) && (
        <mesh position={[0, blockHeight / 2 + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry
            args={[
              Math.min(region.size[0], region.size[1]) * 0.42,
              Math.min(region.size[0], region.size[1]) * 0.48,
              32,
            ]}
          />
          <meshBasicMaterial
            color={thermalMode ? region.thermalColor : region.accentHex}
            transparent
            opacity={0.9}
            toneMapped={false}
          />
        </mesh>
      )}

      {mode === 'architecture' && (
        <Html
          position={[0, blockHeight / 2 + 0.12, 0]}
          center
          distanceFactor={5.2}
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono tracking-tight whitespace-nowrap transition-all duration-200 border ${
              isSelected
                ? 'bg-sky-500/90 text-slate-950 font-semibold border-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.8)] scale-110'
                : isHovered || isPinLinked
                ? 'bg-slate-900/90 text-sky-300 border-sky-400/60 scale-105'
                : 'bg-slate-950/75 text-slate-300 border-slate-700/60'
            }`}
          >
            {thermalMode ? `${region.shortName} · ${region.thermalTempC}°C` : region.shortName}
          </div>
        </Html>
      )}
    </group>
  );
}

export function SiliconDie({ clippingPlanes }: { clippingPlanes: THREE.Plane[] }) {
  const lidOpen = useExplorerStore((s) => s.lidOpen);
  const mode = useExplorerStore((s) => s.mode);
  const dieTex = useMemo(() => createSiliconDieTexture(), []);

  const bondPads = useMemo(() => {
    const pads: [number, number, number][] = [];
    const perSide = 8;
    const d = 1.28;
    for (let i = 0; i < perSide; i++) {
      const t = ((i / (perSide - 1)) * 2 - 1) * 1.02;
      pads.push([t, 0.225, -d]);
      pads.push([t, 0.225, d]);
      pads.push([-d, 0.225, t]);
      pads.push([d, 0.225, t]);
    }
    return pads;
  }, []);

  const interactive = lidOpen && mode !== 'layers';

  return (
    <group name="silicon-die">
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.12, 2.8]} />
        <meshStandardMaterial
          map={dieTex}
          metalness={0.78}
          roughness={0.22}
          color="#cbd5e1"
          clippingPlanes={clippingPlanes}
          side={THREE.DoubleSide}
        />
      </mesh>

      {bondPads.map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.075, 0.015, 0.075]} />
          <meshStandardMaterial
            color="#facc15"
            metalness={0.95}
            roughness={0.2}
            clippingPlanes={clippingPlanes}
          />
        </mesh>
      ))}

      {mode !== 'layers' &&
        DIE_REGIONS.map((region) => (
          <DieBlock
            key={region.id}
            region={region}
            interactive={interactive}
            clippingPlanes={clippingPlanes}
          />
        ))}
    </group>
  );
}
