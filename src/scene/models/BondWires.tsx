import { useMemo } from 'react';
import * as THREE from 'three';
import { getPinGeometry, PINOUT_32, SIGNAL_TRACES } from '../../data/pinoutData';
import { useExplorerStore } from '../../store/useExplorerStore';

interface BondWiresProps {
  visible?: boolean;
  clippingPlanes: THREE.Plane[];
}

export function BondWires({ visible = true, clippingPlanes }: BondWiresProps) {
  const hoveredPinNumber = useExplorerStore((s) => s.hoveredPinNumber);
  const selectedPinNumber = useExplorerStore((s) => s.selectedPinNumber);
  const activeTraceId = useExplorerStore((s) => s.activeTraceId);

  const tracePinNumber = useMemo(() => {
    if (!activeTraceId) return null;
    const trace = SIGNAL_TRACES.find((t) => t.id === activeTraceId);
    if (!trace) return null;
    const pinHop = trace.hops.find((h) => h.startsWith('pin:'));
    return pinHop ? parseInt(pinHop.split(':')[1], 10) : null;
  }, [activeTraceId]);

  const wires = useMemo(() => {
    return PINOUT_32.map((pin) => {
      const { diePad, leadInner } = getPinGeometry(pin);
      const mid1 = new THREE.Vector3().lerpVectors(diePad, leadInner, 0.28);
      mid1.y += 0.24;
      const mid2 = new THREE.Vector3().lerpVectors(diePad, leadInner, 0.72);
      mid2.y += 0.16;
      const curve = new THREE.CatmullRomCurve3([diePad, mid1, mid2, leadInner]);
      const geo = new THREE.TubeGeometry(curve, 14, 0.012, 6, false);
      return { pinNumber: pin.pinNumber, geo };
    });
  }, []);

  if (!visible) return null;

  return (
    <group name="gold-bond-wires">
      {wires.map(({ pinNumber, geo }) => {
        const isHighlighted =
          hoveredPinNumber === pinNumber ||
          selectedPinNumber === pinNumber ||
          tracePinNumber === pinNumber;

        return (
          <mesh key={pinNumber} geometry={geo}>
            <meshStandardMaterial
              color={isHighlighted ? '#7dd3fc' : '#facc15'}
              emissive={isHighlighted ? '#38bdf8' : '#000000'}
              emissiveIntensity={isHighlighted ? 2.2 : 0}
              metalness={0.92}
              roughness={0.18}
              clippingPlanes={clippingPlanes}
              toneMapped={!isHighlighted}
            />
          </mesh>
        );
      })}
    </group>
  );
}
