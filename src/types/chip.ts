export type ViewMode = 'package' | 'architecture' | 'layers';

export type CameraPose = {
  position: [number, number, number];
  target: [number, number, number];
};

export interface DieRegion {
  id: string;
  name: string;
  shortName: string;
  category: 'Compute' | 'Memory' | 'Analog' | 'Peripherals' | 'Timing & Power';
  color: string;
  accentHex: string;
  /** Center position on the silicon die [x, z] in scene units */
  position: [number, number];
  /** Footprint [width, depth] in scene units */
  size: [number, number];
  /** Simple, easy-to-understand explanation */
  summary: string;
  /** Technical engineering details */
  details: string[];
  /** Key hardware specs */
  specs: { label: string; value: string }[];
  /** Distinguishes real silicon facts from our simplified 3D visual */
  representationNote: string;
  /** Cinematic close-up camera pose */
  cameraPose: CameraPose;
}

export interface SemiconductorLayer {
  id: string;
  order: number;
  name: string;
  shortLabel: string;
  material: string;
  thicknessNote: string;
  color: string;
  summary: string;
  role: string;
  representationNote: string;
}

export interface GuidedStop {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  mode: ViewMode;
  lidOpen: boolean;
  explodeAmount: number;
  selectedRegionId: string | null;
  cameraPose: CameraPose;
}
