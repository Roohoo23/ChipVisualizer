import { create } from 'zustand';
import { CameraPose, ExplanationLevel, ViewMode } from '../types/chip';
import { DEFAULT_CAMERAS, DIE_REGIONS, GUIDED_STOPS, SEMICONDUCTOR_LAYERS } from '../data/chipData';

interface ExplorerState {
  mode: ViewMode;
  lidOpen: boolean;
  explodeAmount: number;
  selectedRegionId: string | null;
  hoveredRegionId: string | null;
  selectedLayerId: string | null;
  hiddenLayerIds: string[];
  guidedMode: boolean;
  guidedStepIndex: number;
  cameraGoal: CameraPose | null;
  cameraTransitionId: number;

  // v2 Features
  explanationLevel: ExplanationLevel;
  activeTraceId: string | null;
  hoveredPinNumber: number | null;
  selectedPinNumber: number | null;
  scaleModalOpen: boolean;
  sliceEnabled: boolean;
  slicePosition: number;
  thermalMode: boolean;

  // Actions
  setMode: (mode: ViewMode) => void;
  setLidOpen: (open: boolean) => void;
  toggleLid: () => void;
  setExplodeAmount: (val: number) => void;
  selectRegion: (id: string | null) => void;
  setHoveredRegion: (id: string | null) => void;
  selectLayer: (id: string | null) => void;
  toggleLayerVisibility: (id: string) => void;
  soloLayer: (id: string) => void;
  showAllLayers: () => void;
  stepRegion: (dir: 1 | -1) => void;

  // v2 Actions
  setExplanationLevel: (level: ExplanationLevel) => void;
  setActiveTrace: (id: string | null) => void;
  setHoveredPin: (pin: number | null) => void;
  selectPin: (pin: number | null) => void;
  toggleScaleModal: () => void;
  setScaleModalOpen: (open: boolean) => void;
  toggleSlice: () => void;
  setSlicePosition: (pos: number) => void;
  toggleThermalMode: () => void;

  // Guided tour
  startGuidedTour: () => void;
  exitGuidedTour: () => void;
  goToGuidedStep: (index: number) => void;
  nextGuidedStep: () => void;
  prevGuidedStep: () => void;

  // Camera
  flyTo: (pose: CameraPose) => void;
  resetCamera: () => void;
  clearCameraGoal: () => void;
}

export const useExplorerStore = create<ExplorerState>((set, get) => ({
  mode: 'package',
  lidOpen: false,
  explodeAmount: 0,
  selectedRegionId: null,
  hoveredRegionId: null,
  selectedLayerId: null,
  hiddenLayerIds: [],
  guidedMode: true,
  guidedStepIndex: 0,
  cameraGoal: GUIDED_STOPS[0].cameraPose,
  cameraTransitionId: 1,

  explanationLevel: 'simple',
  activeTraceId: null,
  hoveredPinNumber: null,
  selectedPinNumber: null,
  scaleModalOpen: false,
  sliceEnabled: false,
  slicePosition: 2.8,
  thermalMode: false,

  setMode: (mode) => {
    const lidOpen = mode === 'package' ? get().lidOpen : true;
    const explodeAmount = mode === 'layers' ? Math.max(get().explodeAmount, 0.78) : 0;
    const selectedRegionId = mode === 'architecture' ? get().selectedRegionId : null;
    const selectedLayerId = mode === 'layers' ? get().selectedLayerId : null;
    const sliceEnabled = mode === 'package' ? get().sliceEnabled : false;
    const activeTraceId = mode === 'layers' ? null : get().activeTraceId;
    const thermalMode = mode === 'architecture' ? get().thermalMode : false;
    set((state) => ({
      mode,
      lidOpen,
      explodeAmount,
      selectedRegionId,
      selectedLayerId,
      sliceEnabled,
      activeTraceId,
      thermalMode,
      guidedMode: false,
      cameraGoal: DEFAULT_CAMERAS[mode],
      cameraTransitionId: state.cameraTransitionId + 1,
    }));
  },

  setLidOpen: (open) => set({ lidOpen: open }),

  toggleLid: () =>
    set((state) => ({
      lidOpen: !state.lidOpen,
      guidedMode: false,
    })),

  setExplodeAmount: (val) => set({ explodeAmount: Math.max(0, Math.min(1, val)) }),

  selectRegion: (id) => {
    if (!id) {
      set((state) => ({
        selectedRegionId: null,
        cameraGoal: DEFAULT_CAMERAS.architecture,
        cameraTransitionId: state.cameraTransitionId + 1,
      }));
      return;
    }
    const region = DIE_REGIONS.find((r) => r.id === id);
    if (!region) return;
    set((state) => ({
      mode: 'architecture',
      lidOpen: true,
      explodeAmount: 0,
      sliceEnabled: false,
      selectedRegionId: id,
      guidedMode: false,
      cameraGoal: region.cameraPose,
      cameraTransitionId: state.cameraTransitionId + 1,
    }));
  },

  setHoveredRegion: (id) => set({ hoveredRegionId: id }),

  selectLayer: (id) => set({ selectedLayerId: id }),

  toggleLayerVisibility: (id) =>
    set((state) => {
      const exists = state.hiddenLayerIds.includes(id);
      return {
        hiddenLayerIds: exists
          ? state.hiddenLayerIds.filter((x) => x !== id)
          : [...state.hiddenLayerIds, id],
      };
    }),

  soloLayer: (id) =>
    set((state) => {
      const allOthers = SEMICONDUCTOR_LAYERS.map((l) => l.id).filter((x) => x !== id);
      const alreadySolo =
        state.hiddenLayerIds.length === allOthers.length &&
        !state.hiddenLayerIds.includes(id);
      return {
        hiddenLayerIds: alreadySolo ? [] : allOthers,
        selectedLayerId: id,
      };
    }),

  showAllLayers: () => set({ hiddenLayerIds: [] }),

  stepRegion: (dir) => {
    const { selectedRegionId } = get();
    const idx = DIE_REGIONS.findIndex((r) => r.id === selectedRegionId);
    let nextIdx: number;
    if (idx === -1) {
      nextIdx = dir === 1 ? 0 : DIE_REGIONS.length - 1;
    } else {
      nextIdx = (idx + dir + DIE_REGIONS.length) % DIE_REGIONS.length;
    }
    get().selectRegion(DIE_REGIONS[nextIdx].id);
  },

  setExplanationLevel: (level) => set({ explanationLevel: level }),

  setActiveTrace: (id) =>
    set((state) => ({
      activeTraceId: state.activeTraceId === id ? null : id,
      lidOpen: id ? true : state.lidOpen,
      guidedMode: false,
    })),

  setHoveredPin: (pin) => set({ hoveredPinNumber: pin }),

  selectPin: (pin) =>
    set((state) => ({
      selectedPinNumber: state.selectedPinNumber === pin ? null : pin,
    })),

  toggleScaleModal: () => set((state) => ({ scaleModalOpen: !state.scaleModalOpen })),
  setScaleModalOpen: (open) => set({ scaleModalOpen: open }),

  toggleSlice: () =>
    set((state) => ({
      sliceEnabled: !state.sliceEnabled,
      slicePosition: !state.sliceEnabled ? 0.35 : 2.8,
      guidedMode: false,
    })),

  setSlicePosition: (pos) => set({ slicePosition: Math.max(-2.6, Math.min(2.8, pos)) }),

  toggleThermalMode: () => set((state) => ({ thermalMode: !state.thermalMode })),

  startGuidedTour: () => {
    get().goToGuidedStep(0);
  },

  exitGuidedTour: () => set({ guidedMode: false }),

  goToGuidedStep: (index) => {
    const clamped = Math.max(0, Math.min(GUIDED_STOPS.length - 1, index));
    const stop = GUIDED_STOPS[clamped];
    set((state) => ({
      guidedMode: true,
      guidedStepIndex: clamped,
      mode: stop.mode,
      lidOpen: stop.lidOpen,
      explodeAmount: stop.explodeAmount,
      selectedRegionId: stop.selectedRegionId,
      hiddenLayerIds: [],
      sliceEnabled: false,
      activeTraceId: null,
      thermalMode: false,
      cameraGoal: stop.cameraPose,
      cameraTransitionId: state.cameraTransitionId + 1,
    }));
  },

  nextGuidedStep: () => {
    const { guidedStepIndex } = get();
    if (guidedStepIndex < GUIDED_STOPS.length - 1) {
      get().goToGuidedStep(guidedStepIndex + 1);
    } else {
      set({ guidedMode: false });
    }
  },

  prevGuidedStep: () => {
    const { guidedStepIndex } = get();
    if (guidedStepIndex > 0) {
      get().goToGuidedStep(guidedStepIndex - 1);
    }
  },

  flyTo: (pose) =>
    set((state) => ({
      cameraGoal: pose,
      cameraTransitionId: state.cameraTransitionId + 1,
    })),

  resetCamera: () =>
    set((state) => ({
      cameraGoal: DEFAULT_CAMERAS[state.mode],
      cameraTransitionId: state.cameraTransitionId + 1,
    })),

  clearCameraGoal: () => set({ cameraGoal: null }),
}));
