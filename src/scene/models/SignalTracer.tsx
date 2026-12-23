import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DIE_REGIONS } from '../../data/chipData';
import { getPinGeometry, PINOUT_32, SIGNAL_TRACES } from '../../data/pinoutData';
import { useExplorerStore } from '../../store/useExplorerStore';

/**
 * Animates glowing 3D energy pulses traveling step-by-step across die blocks,
 * gold bond wires, and gull-wing pins when a Code-to-Silicon trace is active.
 */
export function SignalTracer() {
  const activeTraceId = useExplorerStore((s) => s.activeTraceId);
  const mode = useExplorerStore((s) => s.mode);

  const pulse1Ref = useRef<THREE.Mesh>(null);
  const pulse2Ref = useRef<THREE.Mesh>(null);
  const pulse3Ref = useRef<THREE.Mesh>(null);

  const traceData = useMemo(() => {
    if (!activeTraceId) return null;
    const preset = SIGNAL_TRACES.find((t) => t.id === activeTraceId);
    if (!preset) return null;

    const points: THREE.Vector3[] = [];
    preset.hops.forEach((hop) => {
      if (hop.startsWith('pin:')) {
        const pinNum = parseInt(hop.split(':')[1], 10);
        const pin = PINOUT_32.find((p) => p.pinNumber === pinNum);
        if (pin) {
          const g = getPinGeometry(pin);
          const mid = new THREE.Vector3().lerpVectors(g.diePad, g.leadInner, 0.5);
          mid.y += 0.28;
          points.push(g.diePad.clone().add(new THREE.Vector3(0, 0.08, 0)));
          points.push(mid);
          points.push(g.leadInner.clone().add(new THREE.Vector3(0, 0.06, 0)));
          points.push(g.leadTip.clone().add(new THREE.Vector3(0, 0.06, 0)));
        }
      } else {
        const region = DIE_REGIONS.find((r) => r.id === hop);
        if (region) {
          points.push(new THREE.Vector3(region.position[0], 0.36, region.position[1]));
        }
      }
    });

    if (points.length < 2) return null;
    const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.25);
    const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.022, 8, false);
    return { preset, curve, tubeGeo };
  }, [activeTraceId]);

  useFrame(({ clock }) => {
    if (!traceData) return;
    const t = (clock.getElapsedTime() * 0.36) % 1;
    const refs = [pulse1Ref, pulse2Ref, pulse3Ref];
    refs.forEach((ref, idx) => {
      if (!ref.current) return;
      const offsetT = (t + idx * 0.333) % 1;
      const pos = traceData.curve.getPointAt(offsetT);
      ref.current.position.copy(pos);
    });
  });

  if (!traceData || mode === 'layers') return null;

  return (
    <group name="signal-tracer">
      {/* Glowing signal path conduit */}
      <mesh geometry={traceData.tubeGeo}>
        <meshBasicMaterial
          color={traceData.preset.color}
          transparent
          opacity={0.45}
          toneMapped={false}
        />
      </mesh>

      {/* Three animated energy packets */}
      {[pulse1Ref, pulse2Ref, pulse3Ref].map((ref, idx) => (
        <mesh key={idx} ref={ref}>
          <sphereGeometry args={[0.068, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive={traceData.preset.color}
            emissiveIntensity={3.2}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}
