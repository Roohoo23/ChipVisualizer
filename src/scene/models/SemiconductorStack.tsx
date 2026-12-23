import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { SEMICONDUCTOR_LAYERS } from '../../data/chipData';
import { useExplorerStore } from '../../store/useExplorerStore';

/**
 * Interactive 6-Layer Exploded CMOS Semiconductor Stack.
 * Visualizes: Silicon Substrate -> Planar MOSFETs -> SiO2 Dielectric & Contacts
 * -> Metal 1 -> Metal 2 & Vias -> Metal 3 Power Grid & Passivation.
 */
export function SemiconductorStack() {
  const mode = useExplorerStore((s) => s.mode);
  const explodeAmount = useExplorerStore((s) => s.explodeAmount);
  const hiddenLayerIds = useExplorerStore((s) => s.hiddenLayerIds);
  const selectedLayerId = useExplorerStore((s) => s.selectedLayerId);
  const selectLayer = useExplorerStore((s) => s.selectLayer);

  const layerRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame((_, delta) => {
    const damp = 1 - Math.exp(-5.5 * delta);
    const baseLift = 0.42;
    const spacing = 0.46 * explodeAmount;

    SEMICONDUCTOR_LAYERS.forEach((layer, idx) => {
      const grp = layerRefs.current[idx];
      if (!grp) return;
      const targetY = baseLift + idx * (0.14 + spacing);
      grp.position.y = THREE.MathUtils.lerp(grp.position.y, targetY, damp);
    });
  });

  if (mode !== 'layers') return null;

  const isVisible = (id: string) => !hiddenLayerIds.includes(id);

  return (
    <group name="semiconductor-layer-stack">
      {/* Layer 0: P-Type Silicon Substrate */}
      <group
        ref={(el) => {
          layerRefs.current[0] = el;
        }}
        visible={isVisible('substrate')}
        onClick={(e) => {
          e.stopPropagation();
          selectLayer('substrate');
        }}
      >
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.5, 0.24, 2.5]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.72}
            roughness={0.32}
            emissive="#38bdf8"
            emissiveIntensity={selectedLayerId === 'substrate' ? 0.25 : 0.02}
          />
        </mesh>
        <LayerTag id="substrate" label="01 · Si Substrate" selected={selectedLayerId === 'substrate'} />
      </group>

      {/* Layer 1: Planar MOSFETs & Polysilicon Gates */}
      <group
        ref={(el) => {
          layerRefs.current[1] = el;
        }}
        visible={isVisible('transistors')}
        onClick={(e) => {
          e.stopPropagation();
          selectLayer('transistors');
        }}
      >
        {/* Active doped wells */}
        {[-0.75, 0, 0.75].map((z, r) =>
          [-0.75, 0, 0.75].map((x, c) => (
            <group key={`${r}-${c}`} position={[x, 0, z]}>
              {/* Source / Drain N+ diffusion regions */}
              <mesh position={[-0.18, 0, 0]} castShadow>
                <boxGeometry args={[0.16, 0.08, 0.46]} />
                <meshStandardMaterial color="#059669" metalness={0.45} roughness={0.35} />
              </mesh>
              <mesh position={[0.18, 0, 0]} castShadow>
                <boxGeometry args={[0.16, 0.08, 0.46]} />
                <meshStandardMaterial color="#059669" metalness={0.45} roughness={0.35} />
              </mesh>
              {/* Thin gate oxide + Polysilicon gate electrode */}
              <mesh position={[0, 0.06, 0]} castShadow>
                <boxGeometry args={[0.11, 0.12, 0.56]} />
                <meshStandardMaterial
                  color="#34d399"
                  metalness={0.55}
                  roughness={0.28}
                  emissive="#10b981"
                  emissiveIntensity={selectedLayerId === 'transistors' ? 0.5 : 0.12}
                />
              </mesh>
            </group>
          ))
        )}
        <LayerTag id="transistors" label="02 · MOSFET Gates" selected={selectedLayerId === 'transistors'} />
      </group>

      {/* Layer 2: Inter-Layer Dielectric (SiO2) & Tungsten Contacts */}
      <group
        ref={(el) => {
          layerRefs.current[2] = el;
        }}
        visible={isVisible('dielectric')}
        onClick={(e) => {
          e.stopPropagation();
          selectLayer('dielectric');
        }}
      >
        <mesh>
          <boxGeometry args={[2.46, 0.12, 2.46]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            transparent
            opacity={selectedLayerId === 'dielectric' ? 0.36 : 0.18}
            roughness={0.12}
            metalness={0.05}
            transmission={0.35}
          />
        </mesh>
        {/* Vertical Tungsten Contact Plugs */}
        {[-0.75, 0, 0.75].map((z, r) =>
          [-0.93, -0.57, -0.18, 0.18, 0.57, 0.93].map((x, c) => (
            <mesh key={`plug-${r}-${c}`} position={[x, 0, z]}>
              <cylinderGeometry args={[0.028, 0.028, 0.22, 10]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.2} />
            </mesh>
          ))
        )}
        <LayerTag id="dielectric" label="03 · SiO₂ & Contacts" selected={selectedLayerId === 'dielectric'} />
      </group>

      {/* Layer 3: Metal 1 (M1) Local Interconnect (X-direction tracks) */}
      <group
        ref={(el) => {
          layerRefs.current[3] = el;
        }}
        visible={isVisible('metal1')}
        onClick={(e) => {
          e.stopPropagation();
          selectLayer('metal1');
        }}
      >
        {[-0.95, -0.65, -0.35, -0.05, 0.25, 0.55, 0.85].map((z, i) => (
          <mesh key={`m1-${i}`} position={[0, 0, z]} castShadow>
            <boxGeometry args={[2.25, 0.06, 0.11]} />
            <meshStandardMaterial
              color="#f59e0b"
              metalness={0.9}
              roughness={0.22}
              emissive="#f59e0b"
              emissiveIntensity={selectedLayerId === 'metal1' ? 0.45 : 0.06}
            />
          </mesh>
        ))}
        <LayerTag id="metal1" label="04 · Metal 1 (Local)" selected={selectedLayerId === 'metal1'} />
      </group>

      {/* Layer 4: Metal 2 (M2) & Vias (Orthogonal Z-direction bus) */}
      <group
        ref={(el) => {
          layerRefs.current[4] = el;
        }}
        visible={isVisible('metal2')}
        onClick={(e) => {
          e.stopPropagation();
          selectLayer('metal2');
        }}
      >
        {[-0.9, -0.54, -0.18, 0.18, 0.54, 0.9].map((x, i) => (
          <group key={`m2-${i}`}>
            <mesh position={[x, 0.02, 0]} castShadow>
              <boxGeometry args={[0.14, 0.075, 2.28]} />
              <meshStandardMaterial
                color="#fb923c"
                metalness={0.88}
                roughness={0.22}
                emissive="#fb923c"
                emissiveIntensity={selectedLayerId === 'metal2' ? 0.45 : 0.06}
              />
            </mesh>
            {/* Vias dropping down toward M1 */}
            {[-0.65, 0.25].map((vz, j) => (
              <mesh key={`via-${i}-${j}`} position={[x, -0.1, vz]}>
                <cylinderGeometry args={[0.035, 0.035, 0.18, 10]} />
                <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.2} />
              </mesh>
            ))}
          </group>
        ))}
        <LayerTag id="metal2" label="05 · Metal 2 & Vias" selected={selectedLayerId === 'metal2'} />
      </group>

      {/* Layer 5: Metal 3 Global Power Grid & Passivation */}
      <group
        ref={(el) => {
          layerRefs.current[5] = el;
        }}
        visible={isVisible('metal3')}
        onClick={(e) => {
          e.stopPropagation();
          selectLayer('metal3');
        }}
      >
        {/* Thick global VCC/GND power rails */}
        {[-0.85, 0, 0.85].map((z, i) => (
          <mesh key={`m3-x-${i}`} position={[0, 0, z]} castShadow>
            <boxGeometry args={[2.38, 0.1, 0.24]} />
            <meshStandardMaterial
              color="#eab308"
              metalness={0.92}
              roughness={0.18}
              emissive="#eab308"
              emissiveIntensity={selectedLayerId === 'metal3' ? 0.42 : 0.08}
            />
          </mesh>
        ))}
        {[-1.08, 1.08].map((x, i) => (
          <mesh key={`m3-z-${i}`} position={[x, 0, 0]} castShadow>
            <boxGeometry args={[0.22, 0.1, 2.38]} />
            <meshStandardMaterial color="#eab308" metalness={0.92} roughness={0.18} />
          </mesh>
        ))}
        {/* Protective Silicon Nitride Passivation film */}
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[2.46, 0.035, 2.46]} />
          <meshPhysicalMaterial
            color="#94a3b8"
            transparent
            opacity={0.16}
            roughness={0.15}
            metalness={0.1}
          />
        </mesh>
        <LayerTag id="metal3" label="06 · Metal 3 & Passivation" selected={selectedLayerId === 'metal3'} />
      </group>
    </group>
  );
}

function LayerTag({ id, label, selected }: { id: string; label: string; selected: boolean }) {
  const selectLayer = useExplorerStore((s) => s.selectLayer);
  return (
    <Html position={[1.55, 0, 0]} center distanceFactor={6.4}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          selectLayer(id);
        }}
        className={`px-2.5 py-1 rounded-full text-[10px] font-mono whitespace-nowrap transition-all border cursor-pointer ${
          selected
            ? 'bg-sky-400 text-slate-950 font-semibold border-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.85)]'
            : 'bg-slate-950/80 text-slate-200 border-slate-700/70 hover:border-sky-400/70 hover:text-sky-300'
        }`}
      >
        {label}
      </button>
    </Html>
  );
}
