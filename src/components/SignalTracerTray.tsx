import { AnimatePresence, motion } from 'framer-motion';
import { Zap, X } from 'lucide-react';
import { SIGNAL_TRACES } from '../data/pinoutData';
import { useExplorerStore } from '../store/useExplorerStore';

export function SignalTracerTray() {
  const mode = useExplorerStore((s) => s.mode);
  const lidOpen = useExplorerStore((s) => s.lidOpen);
  const guidedMode = useExplorerStore((s) => s.guidedMode);
  const activeTraceId = useExplorerStore((s) => s.activeTraceId);
  const setActiveTrace = useExplorerStore((s) => s.setActiveTrace);

  const visible = !guidedMode && (mode === 'architecture' || (mode === 'package' && lidOpen));
  const activeTrace = SIGNAL_TRACES.find((t) => t.id === activeTraceId);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.22 }}
          className="fixed top-20 left-4 z-20 w-[260px] glass-panel rounded-3xl p-3.5 space-y-2.5 hidden md:block"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span>Code-to-Silicon</span>
            </div>
            {activeTrace && (
              <button
                onClick={() => setActiveTrace(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                title="Stop signal trace"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            {SIGNAL_TRACES.map((trace) => {
              const active = activeTraceId === trace.id;
              return (
                <button
                  key={trace.id}
                  onClick={() => setActiveTrace(trace.id)}
                  className={`w-full text-left px-2.5 py-2 rounded-xl border transition cursor-pointer ${
                    active
                      ? 'bg-sky-500/20 border-sky-400/50 shadow-[0_0_16px_rgba(56,189,248,0.2)]'
                      : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-sky-300 truncate">{trace.code}</span>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: trace.color }}
                    />
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{trace.label}</div>
                </button>
              );
            })}
          </div>

          {activeTrace && (
            <div className="pt-2 border-t border-slate-800/80 space-y-1">
              {activeTrace.steps.map((step, i) => (
                <div key={i} className="text-[10px] text-slate-300 leading-snug">
                  {step}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
