import { useDemo } from '../context/DemoContext';
import { Play, SkipForward, XSquare } from 'lucide-react';

export function DemoOverlay() {
  const { isDemoActive, currentStep, nextStep, endDemo } = useDemo();

  if (!isDemoActive || !currentStep) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-3xl pointer-events-none">
      <div className="bg-background/80 glass backdrop-blur-2xl border border-blue-500/30 rounded-xl p-6 shadow-2xl shadow-blue-900/20 pointer-events-auto relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/20">
          <div className="h-full bg-blue-500 animate-pulse" style={{ width: '100%' }} />
        </div>
        
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 border border-blue-500/50">
            <Play className="w-5 h-5 text-blue-400" />
          </div>
          
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-blue-400 mb-1 uppercase tracking-wider flex items-center gap-2">
              Automated Demo <span className="text-xs text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-full">Step {currentStep.id}</span>
            </h3>
            <p className="text-lg text-foreground/90 leading-relaxed font-medium">
              "{currentStep.message}"
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={nextStep}
              className="p-2 hover:bg-secondary rounded-lg text-muted-foreground hover:text-foreground transition-colors group"
              title="Next Step"
            >
              <SkipForward className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
            </button>
            <button
              onClick={endDemo}
              className="p-2 hover:bg-red-500/20 rounded-lg text-muted-foreground hover:text-red-400 transition-colors group"
              title="End Demo"
            >
              <XSquare className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
