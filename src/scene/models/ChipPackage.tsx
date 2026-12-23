import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createPackageTopTexture } from '../textures';
import { useExplorerStore } from '../../store/useExplorerStore';

/**
 * Procedural 32-Lead TQFP Package (ATmega328P-AU inspired).
 * Includes 32 tin-plated gull-wing leads, copper die paddle, lower epoxy mold,
 * and an animated upper epoxy cap that smoothly decapsulates to reveal the die.
 */
export function ChipPackage() {
  const lidOpen = useExplorerStore((s) => s.lidOpen);
  const mode = useExplorerStore((s) => s.mode);

  const lidGroupRef = useRef<THREE.Group>(null);
  const lidMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const topTexture = useMemo(() => createPackageTopTexture(), []);

  // Generate 32 gull-wing leads (8 per side)
  const leads = useMemo(() => {
    const items: { pos: [number, number, number]; rotY: number }[] = [];
    const perSide = 8;
    const span = 3.24;

    for (let side = 0; side < 4; side++) {
      const rotY = (side * Math.PI) / 2;
      for (let i = 0; i < perSide; i++) {
        const offset = -span / 2 + (i / (perSide - 1)) * span;
        const local = new THREE.Vector3(offset, 0, 2.35);
        local.applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
        items.push({ pos: [local.x, local.y, local.z], rotY });
      }
    }
    return items;
  }, []);

  useFrame((_, delta) => {
    if (!lidGroupRef.current) return;
    // Lift and gently tilt the epoxy lid when decapsulated; hide higher in layer stack mode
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

  return (
    <group name="tqfp32-package">
      {/* Lower Epoxy Base Substrate */}
      <mesh position={[0, -0.05, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.4, 0.22, 4.4]} />
        <meshStandardMaterial color="#121620" roughness={0.72} metalness={0.12} />
      </mesh>

      {/* Internal Copper Die Paddle (Flag) */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[3.15, 0.05, 3.15]} />
        <meshStandardMaterial color="#b45309" metalness={0.86} roughness={0.28} />
      </mesh>

      {/* Subtle Copper Leadframe Inner Fingers Ring */}
      <mesh position={[0, 0.075, 0]}>
        <boxGeometry args={[4.18, 0.03, 4.18]} />
        <meshStandardMaterial
          color="#94a3b8"
          metalness={0.82}
          roughness={0.32}
          wireframe={false}
        />
      </mesh>
      {/* Inner cutout visual illusion via dark epoxy cavity */}
      <mesh position={[0, 0.082, 0]}>
        <boxGeometry args={[3.88, 0.032, 3.88]} />
        <meshStandardMaterial color="#0b0f19" roughness={0.8} metalness={0.1} />
      </mesh>

      {/* 32 Gull-Wing Metallic Leads */}
      <group name="gull-wing-leads">
        {leads.map((lead, idx) => (
          <group key={idx} position={lead.pos} rotation={[0, lead.rotY, 0]}>
            {/* Shoulder emerging from package */}
            <mesh position={[0, 0.04, 0.06]} castShadow>
              <boxGeometry args={[0.16, 0.055, 0.26]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.22} />
            </mesh>
            {/* Sloped gull-wing leg */}
            <mesh position={[0, -0.09, 0.24]} rotation={[0.62, 0, 0]} castShadow>
              <boxGeometry args={[0.16, 0.05, 0.34]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.22} />
            </mesh>
            {/* Solder foot */}
            <mesh position={[0, -0.2, 0.44]} castShadow receiveShadow>
              <boxGeometry args={[0.16, 0.05, 0.26]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.94} roughness={0.18} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Animated Upper Epoxy Mold Cap (Decapsulation Lid) */}
      <group ref={lidGroupRef} position={[0, 0.34, 0]} name="epoxy-lid">
        {/* Main molded cap */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[4.38, 0.46, 4.38]} />
          <meshStandardMaterial
            ref={lidMatRef}
            color="#181d28"
            roughness={0.62}
            metalness={0.18}
          />
        </mesh>

        {/* Laser-etched top face */}
        <mesh position={[0, 0.233, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.28, 4.28]} />
          <meshStandardMaterial
            map={topTexture}
            roughness={0.55}
            metalness={0.22}
            transparent
            opacity={lidOpen ? 0.24 : 1}
          />
        </mesh>
      </group>
    </group>
  );
}
