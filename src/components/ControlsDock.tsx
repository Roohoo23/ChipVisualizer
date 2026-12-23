import { ChevronLeft, ChevronRight, PackageOpen, Package, RotateCcw, Layers } from 'lucide-react';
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

  return (
    <div className="fixed bottom-4 left-4 right-4 z-30 flex items-center justify-between gap-3 pointer-events-none">
      {/* Left: Engineering Disclaimer Pill */}
      <div className="hidden lg:flex glass-panel rounded-2xl px-3.5 py-2 items-center gap-2 max-w-xs pointer-events-auto">
        <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
        <span className="text-[10px] text-slate-400 leading-tight">
          {CHIP_METADATA.packageType} · Educational 3D Model
        </span>
      </div>

      {/* Center Interactive Spatial Dock */}
      <div className="mx-auto glass-panel rounded-2xl px-3 py-2 flex items-center gap-2 sm:gap-3 pointer-events-auto">
        {mode === 'package' && (
          <button
            onClick={toggleLid}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
              lidOpen
                ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
                : 'bg-sky-500 text-slate-950 font-semibold hover:bg-sky-400'
            }`}
          >
            {lidOpen ? <Package className="w-3.5 h-3.5" /> : <PackageOpen className="w-3.5 h-3.5" />}
            <span>{lidOpen ? 'Close Package Lid' : 'Decapsulate Package'}</span>
          </button>
        )}

        {mode === 'architecture' && (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => stepRegion(-1)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs bg-white/5 hover:bg-white/10 text-slate-200 transition cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev Section</span>
            </button>
            <button
              onClick={() => stepRegion(1)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/30 text-sky-200 font-medium transition cursor-pointer"
            >
              <span>Next Section</span>
              <ChevronRight className="w-3.5 h-3.5" />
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
        <span>Drag: Orbit</span>
        <span>·</span>
        <span>Scroll: Zoom</span>
        <span>·</span>
        <span>←/→: Step</span>
      </div>
    </div>
  );
}
