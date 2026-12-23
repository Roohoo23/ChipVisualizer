import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, RotateCcw, Focus, Info, Lightbulb } from 'lucide-react';
import { SEMICONDUCTOR_LAYERS } from '../data/chipData';
import { useExplorerStore } from '../store/useExplorerStore';

export function LayerPanel() {
  const mode = useExplorerStore((s) => s.mode);
  const hiddenLayerIds = useExplorerStore((s) => s.hiddenLayerIds);
  const selectedLayerId = useExplorerStore((s) => s.selectedLayerId);
  const selectLayer = useExplorerStore((s) => s.selectLayer);
  const toggleLayerVisibility = useExplorerStore((s) => s.toggleLayerVisibility);
  const soloLayer = useExplorerStore((s) => s.soloLayer);
  const showAllLayers = useExplorerStore((s) => s.showAllLayers);
  const explanationLevel = useExplorerStore((s) => s.explanationLevel);
  const setExplanationLevel = useExplorerStore((s) => s.setExplanationLevel);

  const activeLayer = SEMICONDUCTOR_LAYERS.find((l) => l.id === selectedLayerId);

  return (
    <AnimatePresence>
      {mode === 'layers' && (
        <motion.aside
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.22 }}
          className="fixed top-20 right-4 bottom-24 z-20 w-[calc(100vw-2rem)] sm:w-[355px] glass-panel rounded-3xl p-4 flex flex-col overflow-hidden"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <div>
              <h2 className="text-sm font-semibold text-white">CMOS Layer Stack</h2>
              <p className="text-[11px] text-slate-400">~350 nm 3-Metal Planar Process</p>
            </div>
            {hiddenLayerIds.length > 0 && (
              <button
                onClick={showAllLayers}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-300 text-[11px] hover:bg-sky-500/25 transition cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Restore All
              </button>
            )}
          </div>

          {/* Simple / Technical Toggle */}
          <div className="mt-2.5 p-1 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setExplanationLevel('simple')}
              className={`flex-1 py-1 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                explanationLevel === 'simple'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Simple
            </button>
            <button
              onClick={() => setExplanationLevel('technical')}
              className={`flex-1 py-1 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                explanationLevel === 'technical'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Technical
            </button>
          </div>

          {/* Layer List */}
          <div className="py-3 space-y-1.5 overflow-y-auto flex-1 pr-1">
            {[...SEMICONDUCTOR_LAYERS].reverse().map((layer) => {
              const hidden = hiddenLayerIds.includes(layer.id);
              const selected = selectedLayerId === layer.id;

              return (
                <div
                  key={layer.id}
                  onClick={() => selectLayer(selected ? null : layer.id)}
                  className={`p-2.5 rounded-xl border transition cursor-pointer ${
                    selected
                      ? 'bg-sky-500/15 border-sky-400/50'
                      : 'bg-slate-900/55 border-slate-800/70 hover:border-slate-700'
                  } ${hidden ? 'opacity-45' : 'opacity-100'}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: layer.color }}
                      />
                      <div className="truncate">
                        <div className="text-xs font-medium text-slate-100 truncate">
                          {layer.shortLabel}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400 truncate">
                          {explanationLevel === 'simple' ? layer.analogy.title : layer.material}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        title="Solo this layer"
                        onClick={(e) => {
                          e.stopPropagation();
                          soloLayer(layer.id);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-sky-300 hover:bg-white/10 transition cursor-pointer"
                      >
                        <Focus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        title={hidden ? 'Show layer' : 'Hide layer'}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLayerVisibility(layer.id);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                      >
                        {hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {activeLayer && (
              <div className="mt-3 p-3.5 rounded-2xl bg-slate-950/75 border border-sky-500/25 space-y-2">
                <div className="text-xs font-semibold text-sky-300">{activeLayer.name}</div>
                {explanationLevel === 'simple' ? (
                  <>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-amber-300">
                      <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                      <span>{activeLayer.analogy.title}</span>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {activeLayer.analogy.explanation}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-xs text-slate-200 leading-relaxed">{activeLayer.summary}</p>
                    <div className="text-[11px] font-mono text-slate-400">
                      Scale: {activeLayer.thicknessNote}
                    </div>
                    <div className="pt-1.5 border-t border-slate-800/80 flex items-start gap-1.5 text-[11px] text-slate-400">
                      <Info className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <span>{activeLayer.representationNote}</span>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
