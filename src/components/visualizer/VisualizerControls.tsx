'use client';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import type { AnimationEngine } from '@/hooks/useAnimationEngine';
import { cn } from '@/lib/utils';

interface Props {
  engine: AnimationEngine;
}

export function VisualizerControls({ engine }: Props) {
  const { isPlaying, isComplete, play, pause, reset, stepForward, stepBackward, setSpeed, speed, currentStep, steps } = engine;

  return (
    <div className="rounded-xl border border-border bg-card p-4 space-y-4">
      {/* Buttons */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={reset}
          className="p-2.5 rounded-lg border border-border hover:bg-accent transition-colors"
          title="Reset"
        >
          <RotateCcw className="h-4 w-4" />
        </button>

        <button
          onClick={stepBackward}
          disabled={currentStep < 0}
          className="p-2.5 rounded-lg border border-border hover:bg-accent transition-colors disabled:opacity-40"
          title="Previous Step"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          onClick={isPlaying ? pause : play}
          disabled={isComplete}
          className={cn(
            'px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-colors',
            isComplete ? 'bg-green-500 text-white cursor-default' :
            isPlaying ? 'bg-yellow-500 text-white hover:bg-yellow-600' :
            'bg-blue-500 text-white hover:bg-blue-600'
          )}
        >
          {isComplete ? (
            <span>Done!</span>
          ) : isPlaying ? (
            <><Pause className="h-4 w-4" /> Pause</>
          ) : (
            <><Play className="h-4 w-4" /> Play</>
          )}
        </button>

        <button
          onClick={stepForward}
          disabled={isComplete}
          className="p-2.5 rounded-lg border border-border hover:bg-accent transition-colors disabled:opacity-40"
          title="Next Step"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <button
          onClick={() => engine.setSteps(engine.steps, [])}
          className="hidden"
        />
      </div>

      {/* Progress bar */}
      {steps.length > 0 && (
        <div>
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Step {Math.max(0, currentStep + 1)} / {steps.length}</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all"
              style={{ width: `${Math.max(0, ((currentStep + 1) / steps.length) * 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Speed */}
      <div className="flex items-center gap-3">
        <span className="text-xs text-muted-foreground w-12">Slow</span>
        <input
          type="range"
          min={1} max={10}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="flex-1 accent-blue-500"
        />
        <span className="text-xs text-muted-foreground w-12 text-right">Fast</span>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        {[
          { color: 'bg-yellow-400', label: 'Compare' },
          { color: 'bg-red-500', label: 'Swap' },
          { color: 'bg-blue-500', label: 'Merge' },
          { color: 'bg-purple-500', label: 'Pivot' },
          { color: 'bg-green-500', label: 'Sorted/Found' },
          { color: 'bg-orange-400', label: 'Insert' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1">
            <div className={`w-3 h-3 rounded-sm ${color}`} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
