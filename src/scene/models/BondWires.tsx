import { useMemo } from 'react';
import * as THREE from 'three';

/**
 * Procedural gold wire bonds connecting perimeter die pads to the TQFP-32 leadframe fingers.
 * Designed as an isolated component so it can be replaced with a GLTF asset later.
 */
export function BondWires({ visible = true }: { visible?: boolean }) {
  const wireGeometries = useMemo(() => {
    const geos: THREE.TubeGeometry[] = [];
    const perSide = 8;
    const dieHalf = 1.28;
    const leadHalf = 2.02;

    const addWire = (start: THREE.Vector3, end: THREE.Vector3) => {
      const mid1 = new THREE.Vector3().lerpVectors(start, end, 0.28);
      mid1.y += 0.24;
      const mid2 = new THREE.Vector3().lerpVectors(start, end, 0.72);
      mid2.y += 0.16;
      const curve = new THREE.CatmullRomCurve3([start, mid1, mid2, end]);
      geos.push(new THREE.TubeGeometry(curve, 14, 0.011, 6, false));
    };

    for (let i = 0; i < perSide; i++) {
      const t = (i / (perSide - 1)) * 2 - 1; // -1 to 1
      const dieCoord = t * 1.02;
      const leadCoord = t * 1.62;

      // North (-Z)
      addWire(
        new THREE.Vector3(dieCoord, 0.23, -dieHalf),
        new THREE.Vector3(leadCoord, 0.08, -leadHalf)
      );
      // South (+Z)
      addWire(
        new THREE.Vector3(dieCoord, 0.23, dieHalf),
        new THREE.Vector3(leadCoord, 0.08, leadHalf)
      );
      // West (-X)
      addWire(
        new THREE.Vector3(-dieHalf, 0.23, dieCoord),
        new THREE.Vector3(-leadHalf, 0.08, leadCoord)
      );
      // East (+X)
      addWire(
        new THREE.Vector3(dieHalf, 0.23, dieCoord),
        new THREE.Vector3(leadHalf, 0.08, leadCoord)
      );
    }

    return geos;
  }, []);

  if (!visible) return null;

  return (
    <group name="gold-bond-wires">
      {wireGeometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <meshStandardMaterial
            color="#facc15"
            metalness={0.95}
            roughness={0.18}
          />
        </mesh>
      ))}
    </group>
  );
}
