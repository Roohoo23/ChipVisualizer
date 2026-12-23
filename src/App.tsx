import { useEffect } from 'react';
import { SiliconScene } from './scene/SiliconScene';
import { TopBar } from './components/TopBar';
import { InfoPanel } from './components/InfoPanel';
import { LayerPanel } from './components/LayerPanel';
import { GuidedOverlay } from './components/GuidedOverlay';
import { ControlsDock } from './components/ControlsDock';
import { SignalTracerTray } from './components/SignalTracerTray';
import { ScaleModal } from './components/ScaleModal';
import { useExplorerStore } from './store/useExplorerStore';

export default function App() {
  const guidedMode = useExplorerStore((s) => s.guidedMode);
  const mode = useExplorerStore((s) => s.mode);
  const nextGuidedStep = useExplorerStore((s) => s.nextGuidedStep);
  const prevGuidedStep = useExplorerStore((s) => s.prevGuidedStep);
  const stepRegion = useExplorerStore((s) => s.stepRegion);
  const selectRegion = useExplorerStore((s) => s.selectRegion);
  const toggleLid = useExplorerStore((s) => s.toggleLid);
  const setScaleModalOpen = useExplorerStore((s) => s.setScaleModalOpen);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (guidedMode) nextGuidedStep();
        else if (mode === 'architecture') stepRegion(1);
      } else if (e.key === 'ArrowLeft') {
        if (guidedMode) prevGuidedStep();
        else if (mode === 'architecture') stepRegion(-1);
      } else if (e.key === 'Escape') {
        setScaleModalOpen(false);
        selectRegion(null);
      } else if (e.code === 'Space' && mode === 'package') {
        e.preventDefault();
        toggleLid();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guidedMode, mode, nextGuidedStep, prevGuidedStep, stepRegion, selectRegion, toggleLid, setScaleModalOpen]);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#05080f] select-none">
      <SiliconScene />
      <TopBar />
      <SignalTracerTray />
      <InfoPanel />
      <LayerPanel />
      <GuidedOverlay />
      <ControlsDock />
      <ScaleModal />
    </main>
  );
}
