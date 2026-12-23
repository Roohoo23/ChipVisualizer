import {
  ChevronLeft,
  ChevronRight,
  PackageOpen,
  Package,
  RotateCcw,
  Layers,
  Scissors,
  Flame,
} from 'lucide-react';
import { useExplorerStore } from '../store/useExplorerStore';
import { CHIP_METADATA } from '../data/chipData';

export function ControlsDock() {
  const mode = useExplorerStore((s) => s.mode);
  const lidOpen = useExplorerStore((s) => s.lidOpen);
  const toggleLid = useExplorerStore((s) => s.toggleLid);
  const explodeAmount = useExplorerStore((s) => s.explodeAmount);
  const setExplodeAmount = useExplorerStore((s) => s.setExplodeAmount);
  const stepRegion = useExplorerStore((s) => s.stepRegion);
  const resetCamera = useExplorerStore((s) => s.resetCamera);
  const sliceEnabled = useExplorerStore((s) => s.sliceEnabled);
  const toggleSlice = useExplorerStore((s) => s.toggleSlice);
  const slicePosition = useExplorerStore((s) => s.slicePosition);
  const setSlicePosition = useExplorerStore((s) => s.setSlicePosition);
  const thermalMode = useExplorerStore((s) => s.thermalMode);
  const toggleThermalMode = useExplorerStore((s) => s.toggleThermalMode);

  return (
    <div className="fixed bottom-4 left-4 right-4 z-30 flex items-center justify-between gap-3 pointer-events-none">
      {/* Left: Disclaimer or Thermal Legend */}
      <div className="hidden lg:flex glass-panel rounded-2xl px-3.5 py-2 items-center gap-2 max-w-xs pointer-events-auto">
        {thermalMode && mode === 'architecture' ? (
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-sky-300">32°C</span>
            <div className="w-20 h-2 rounded-full bg-gradient-to-r from-blue-500 via-amber-400 to-red-500" />
            <span className="text-[10px] font-mono text-red-400">58°C</span>
            <span className="text-[10px] text-slate-400">Conceptual</span>
          </div>
        ) : (
          <>
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span className="text-[10px] text-slate-400 leading-tight">
              {CHIP_METADATA.packageType} · Educational 3D Model
            </span>
          </>
        )}
      </div>

      {/* Center Interactive Spatial Dock */}
      <div className="mx-auto glass-panel rounded-2xl px-3 py-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3 pointer-events-auto">
        {mode === 'package' && (
          <>
            <button
              onClick={toggleLid}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                lidOpen
                  ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
                  : 'bg-sky-500 text-slate-950 font-semibold hover:bg-sky-400'
              }`}
            >
              {lidOpen ? <Package className="w-3.5 h-3.5" /> : <PackageOpen className="w-3.5 h-3.5" />}
              <span>{lidOpen ? 'Close Lid' : 'Decapsulate'}</span>
            </button>

            <button
              onClick={toggleSlice}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                sliceEnabled
                  ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
                  : 'bg-white/5 hover:bg-white/10 text-slate-200'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Cross-Section</span>
            </button>

            {sliceEnabled && (
              <input
                type="range"
                min={-2.4}
                max={2.6}
                step={0.05}
                value={slicePosition}
                onChange={(e) => setSlicePosition(parseFloat(e.target.value))}
                className="silicon-slider w-24 sm:w-32"
                aria-label="Cross-section slice position"
              />
            )}
          </>
        )}

        {mode === 'architecture' && (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => stepRegion(-1)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs bg-white/5 hover:bg-white/10 text-slate-200 transition cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              onClick={() => stepRegion(1)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/30 text-sky-200 font-medium transition cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={toggleThermalMode}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                thermalMode
                  ? 'bg-orange-500/25 text-orange-200 border border-orange-400/50'
                  : 'bg-white/5 hover:bg-white/10 text-slate-200'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-orange-400" />
              <span>Thermal</span>
            </button>
          </div>
        )}

        {mode === 'layers' && (
          <div className="flex items-center gap-3 px-2">
            <Layers className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="text-xs text-slate-300 hidden sm:inline">Separate Layers</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={explodeAmount}
              onChange={(e) => setExplodeAmount(parseFloat(e.target.value))}
              className="silicon-slider w-28 sm:w-40"
              aria-label="Separate semiconductor layers"
            />
            <span className="text-[11px] font-mono text-sky-300 w-9 text-right">
              {Math.round(explodeAmount * 100)}%
            </span>
          </div>
        )}

        <div className="w-px h-5 bg-slate-700/70" />

        <button
          onClick={resetCamera}
          title="Reset camera view"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset View</span>
        </button>
      </div>

      {/* Right: Keyboard Hint */}
      <div className="hidden lg:flex glass-panel rounded-2xl px-3 py-2 items-center gap-2 text-[10px] font-mono text-slate-400 pointer-events-auto">
        <span>Hover Pins</span>
        <span>·</span>
        <span>←/→: Step</span>
      </div>
    </div>
  );
}
