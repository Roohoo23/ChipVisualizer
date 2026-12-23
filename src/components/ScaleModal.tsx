import { AnimatePresence, motion } from 'framer-motion';
import { X, Ruler } from 'lucide-react';
import { useExplorerStore } from '../store/useExplorerStore';

export function ScaleModal() {
  const open = useExplorerStore((s) => s.scaleModalOpen);
  const setOpen = useExplorerStore((s) => s.setScaleModalOpen);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel rounded-3xl p-6 w-full max-w-lg space-y-5 border border-sky-400/25"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Ruler className="w-4 h-4 text-sky-400" />
                <h2 className="text-base font-semibold text-white">Real-World Scale Comparator</h2>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 1. Package vs U.S. Penny */}
            <div className="rounded-2xl p-4 bg-slate-900/70 border border-slate-800 space-y-3">
              <div className="text-xs font-semibold text-sky-300">
                1. Chip Package vs. U.S. Penny (Exact Ratio)
              </div>
              <div className="flex items-center justify-around py-2">
                {/* Penny: 19.05 mm -> 114px diameter */}
                <div className="flex flex-col items-center gap-2">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="57"
                      fill="#92400e"
                      fillOpacity="0.35"
                      stroke="#d97706"
                      strokeWidth="2"
                    />
                    <text
                      x="60"
                      y="64"
                      textAnchor="middle"
                      fill="#fcd34d"
                      fontSize="11"
                      fontFamily="JetBrains Mono"
                    >
                      19.05 mm
                    </text>
                  </svg>
                  <span className="text-[11px] text-slate-400">U.S. Penny</span>
                </div>

                {/* ATmega328P TQFP-32: 7 mm -> ~42px square */}
                <div className="flex flex-col items-center gap-2">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <rect
                      x="39"
                      y="39"
                      width="42"
                      height="42"
                      rx="3"
                      fill="#0ea5e9"
                      fillOpacity="0.25"
                      stroke="#38bdf8"
                      strokeWidth="2"
                    />
                    <text
                      x="60"
                      y="102"
                      textAnchor="middle"
                      fill="#7dd3fc"
                      fontSize="11"
                      fontFamily="JetBrains Mono"
                    >
                      7 × 7 mm
                    </text>
                  </svg>
                  <span className="text-[11px] text-slate-400">ATmega328P TQFP-32</span>
                </div>
              </div>
            </div>

            {/* 2. Transistor Gate vs. Biology */}
            <div className="rounded-2xl p-4 bg-slate-900/70 border border-slate-800 space-y-3">
              <div className="text-xs font-semibold text-emerald-300">
                2. Inside the CMOS Stack (~350 nm Transistor Gate)
              </div>
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Human Hair Width</span>
                    <span className="font-mono text-slate-400">~70,000 nm (200× wider)</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-700 w-full" />
                </div>
                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Red Blood Cell</span>
                    <span className="font-mono text-rose-300">~7,000 nm (20× wider)</span>
                  </div>
                  <div className="h-2 rounded-full bg-rose-500/70 w-[18%]" />
                </div>
                <div>
                  <div className="flex justify-between text-emerald-300 font-medium mb-1">
                    <span>ATmega328P MOSFET Gate</span>
                    <span className="font-mono">~350 nm</span>
                  </div>
                  <div className="h-2 rounded-full bg-emerald-400 w-[3%]" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
