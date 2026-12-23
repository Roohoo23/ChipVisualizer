import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Info, Sparkles, Lightbulb } from 'lucide-react';
import { DIE_REGIONS } from '../data/chipData';
import { useExplorerStore } from '../store/useExplorerStore';

export function InfoPanel() {
  const selectedRegionId = useExplorerStore((s) => s.selectedRegionId);
  const selectRegion = useExplorerStore((s) => s.selectRegion);
  const stepRegion = useExplorerStore((s) => s.stepRegion);
  const mode = useExplorerStore((s) => s.mode);
  const explanationLevel = useExplorerStore((s) => s.explanationLevel);
  const setExplanationLevel = useExplorerStore((s) => s.setExplanationLevel);

  const region = DIE_REGIONS.find((r) => r.id === selectedRegionId);

  return (
    <AnimatePresence>
      {region && mode === 'architecture' && (
        <motion.aside
          key={region.id}
          initial={{ opacity: 0, x: 28, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 24, scale: 0.98 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className="fixed top-20 right-4 bottom-24 z-20 w-[calc(100vw-2rem)] sm:w-[365px] glass-panel rounded-3xl p-5 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-800/80">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{
                    backgroundColor: region.accentHex,
                    boxShadow: `0 0 10px ${region.accentHex}`,
                  }}
                />
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  {region.category}
                </span>
              </div>
              <h2 className="text-base font-semibold text-white leading-snug">{region.name}</h2>
            </div>
            <button
              onClick={() => selectRegion(null)}
              aria-label="Close panel"
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Simple vs. Technical Segmented Toggle */}
          <div className="mt-3 p-1 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setExplanationLevel('simple')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                explanationLevel === 'simple'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Simple
            </button>
            <button
              onClick={() => setExplanationLevel('technical')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                explanationLevel === 'technical'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Technical
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto py-3.5 space-y-4 pr-1">
            {explanationLevel === 'simple' ? (
              <>
                <div className="rounded-2xl p-3.5 bg-sky-500/10 border border-sky-400/25 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                    <Lightbulb className="w-3.5 h-3.5" />
                    Think of it as: {region.analogy.title}
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {region.analogy.explanation}
                  </p>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{region.summary}</p>
                <div className="grid grid-cols-1 gap-2">
                  {region.specs.slice(0, 2).map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900/70 border border-slate-800/80"
                    >
                      <span className="text-xs text-slate-400">{spec.label}</span>
                      <span className="text-xs font-mono text-sky-300 font-medium">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-2">
                  {region.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900/70 border border-slate-800/80"
                    >
                      <span className="text-xs text-slate-400">{spec.label}</span>
                      <span className="text-xs font-mono text-sky-300 font-medium">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <h3 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                    Architecture Details
                  </h3>
                  <ul className="space-y-2">
                    {region.details.map((item, i) => (
                      <li key={i} className="text-xs text-slate-300 leading-relaxed flex gap-2">
                        <span className="text-sky-400 mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl p-3 bg-sky-950/35 border border-sky-500/20">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-sky-300 mb-1">
                    <Info className="w-3.5 h-3.5" />
                    Simplified 3D vs. Real Silicon
                  </div>
                  <p className="text-[11px] text-slate-300/90 leading-relaxed">
                    {region.representationNote}
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Footer: Quick Section Stepper */}
          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
            <button
              onClick={() => stepRegion(-1)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-200 transition cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev Block
            </button>
            <button
              onClick={() => stepRegion(1)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/30 text-xs text-sky-200 font-medium transition cursor-pointer"
            >
              Next Block
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
