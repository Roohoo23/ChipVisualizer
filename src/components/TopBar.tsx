import { Cpu, Layers, Box, Compass, Hand, Ruler } from 'lucide-react';
import { useExplorerStore } from '../store/useExplorerStore';
import { CHIP_METADATA } from '../data/chipData';
import { ViewMode } from '../types/chip';

const MODES: { id: ViewMode; label: string; icon: typeof Box }[] = [
  { id: 'package', label: 'Package', icon: Box },
  { id: 'architecture', label: 'Die Floorplan', icon: Cpu },
  { id: 'layers', label: 'CMOS Stack', icon: Layers },
];

export function TopBar() {
  const mode = useExplorerStore((s) => s.mode);
  const setMode = useExplorerStore((s) => s.setMode);
  const guidedMode = useExplorerStore((s) => s.guidedMode);
  const startGuidedTour = useExplorerStore((s) => s.startGuidedTour);
  const exitGuidedTour = useExplorerStore((s) => s.exitGuidedTour);
  const scaleModalOpen = useExplorerStore((s) => s.scaleModalOpen);
  const toggleScaleModal = useExplorerStore((s) => s.toggleScaleModal);

  return (
    <header className="fixed top-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
      {/* Brand Title */}
      <div className="glass-panel rounded-2xl px-4 py-2.5 flex items-center gap-3 pointer-events-auto">
        <div className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400">
          <Cpu className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-semibold tracking-tight text-white">Silicon Explorer</h1>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-400/25">
              {CHIP_METADATA.name}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 hidden sm:block">{CHIP_METADATA.subtitle}</p>
        </div>
      </div>

      {/* Center Mode Switcher */}
      <nav className="glass-panel rounded-2xl p-1 flex items-center gap-1 pointer-events-auto">
        {MODES.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40 shadow-[0_0_16px_rgba(56,189,248,0.2)]'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{m.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right Controls: Scale + Guided/Free */}
      <div className="flex items-center gap-2 pointer-events-auto">
        <button
          onClick={toggleScaleModal}
          className={`glass-panel rounded-2xl px-3 py-2 flex items-center gap-1.5 text-xs font-medium transition-all cursor-pointer ${
            scaleModalOpen
              ? 'text-sky-200 border-sky-400/50 bg-sky-500/20'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Ruler className="w-3.5 h-3.5 text-sky-400" />
          <span className="hidden sm:inline">Scale</span>
        </button>

        <div className="glass-panel rounded-2xl p-1 flex items-center gap-1">
          <button
            onClick={startGuidedTour}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
              guidedMode
                ? 'bg-sky-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Guided Tour</span>
          </button>
          <button
            onClick={exitGuidedTour}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
              !guidedMode
                ? 'bg-white/15 text-white'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Hand className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Free Explore</span>
          </button>
        </div>
      </div>
    </header>
  );
}
