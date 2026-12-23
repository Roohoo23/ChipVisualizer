export type ViewMode = 'package' | 'architecture' | 'layers';
export type ExplanationLevel = 'simple' | 'technical';

export type CameraPose = {
  position: [number, number, number];
  target: [number, number, number];
};

export interface AnalogyInfo {
  title: string;
  explanation: string;
}

export interface DieRegion {
  id: string;
  name: string;
  shortName: string;
  category: 'Compute' | 'Memory' | 'Analog' | 'Peripherals' | 'Timing & Power';
  color: string;
  accentHex: string;
  /** Thermal camera color & conceptual operating temperature */
  thermalColor: string;
  thermalTempC: number;
  position: [number, number];
  size: [number, number];
  analogy: AnalogyInfo;
  summary: string;
  details: string[];
  specs: { label: string; value: string }[];
  representationNote: string;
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
  analogy: AnalogyInfo;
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

export type PinCategory = 'Digital' | 'Analog' | 'Power' | 'Ground' | 'Clock/Reset';

export interface PinInfo {
  pinNumber: number;
  datasheetName: string;
  arduinoLabel: string;
  category: PinCategory;
  connectedRegionId: string;
  /** 0=West (-X), 1=South (+Z), 2=East (+X), 3=North (-Z) */
  side: 0 | 1 | 2 | 3;
  /** Index 0..7 along that side */
  sideIndex: number;
}

export interface SignalTracePreset {
  id: string;
  code: string;
  label: string;
  color: string;
  /** Ordered sequence of DieRegion IDs or 'pin:N' tokens */
  hops: string[];
  steps: string[];
}
