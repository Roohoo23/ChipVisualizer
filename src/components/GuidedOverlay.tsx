import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GUIDED_STOPS } from '../data/chipData';
import { useExplorerStore } from '../store/useExplorerStore';

export function GuidedOverlay() {
  const guidedMode = useExplorerStore((s) => s.guidedMode);
  const guidedStepIndex = useExplorerStore((s) => s.guidedStepIndex);
  const nextGuidedStep = useExplorerStore((s) => s.nextGuidedStep);
  const prevGuidedStep = useExplorerStore((s) => s.prevGuidedStep);
  const exitGuidedTour = useExplorerStore((s) => s.exitGuidedTour);

  const stop = GUIDED_STOPS[guidedStepIndex];

  return (
    <AnimatePresence>
      {guidedMode && stop && (
        <motion.div
          key={stop.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-20 w-[calc(100vw-2rem)] max-w-xl glass-panel rounded-3xl p-4 sm:p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-sky-400">
                Guided Exploration · Step {guidedStepIndex + 1} of {GUIDED_STOPS.length}
              </div>
              <h2 className="text-base sm:text-lg font-semibold text-white mt-0.5">{stop.title}</h2>
              <p className="text-xs text-slate-400">{stop.subtitle}</p>
            </div>
            <button
              onClick={exitGuidedTour}
              aria-label="Exit guided tour"
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mt-2.5">
            {stop.description}
          </p>

          {/* Progress Dots + Navigation */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {GUIDED_STOPS.map((s, idx) => (
                <div
                  key={s.id}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === guidedStepIndex
                      ? 'w-6 bg-sky-400'
                      : idx < guidedStepIndex
                      ? 'w-2 bg-sky-500/50'
                      : 'w-2 bg-slate-700'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevGuidedStep}
                disabled={guidedStepIndex === 0}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs bg-white/5 hover:bg-white/10 text-slate-200 disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Back
              </button>
              <button
                onClick={nextGuidedStep}
                className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 transition cursor-pointer"
              >
                {guidedStepIndex === GUIDED_STOPS.length - 1 ? 'Start Free Explore' : 'Next'}
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
