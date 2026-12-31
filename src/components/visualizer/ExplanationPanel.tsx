'use client';
import type { AlgorithmInfo, AlgorithmStep } from '@/types';
import { Clock, MemoryStick, CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
  alg: AlgorithmInfo | undefined;
  currentStep: AlgorithmStep | undefined;
}

export function ExplanationPanel({ alg, currentStep }: Props) {
  if (!alg) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-muted-foreground text-sm">
        Select an algorithm to see its explanation.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden text-sm">
      <div className="px-4 py-3 border-b border-border bg-muted/30">
        <h3 className="font-semibold">{alg.name}</h3>
      </div>

      <div className="p-4 space-y-5 max-h-[calc(100vh-200px)] overflow-y-auto">
        {/* Current step callout */}
        {currentStep && (
          <div className="rounded-lg bg-blue-500/10 border border-blue-500/30 px-3 py-2.5">
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide mb-0.5">Current Step</p>
            <p className="text-sm">{currentStep.description}</p>
          </div>
        )}

        {/* Description */}
        <div>
          <h4 className="font-semibold mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">What is it?</h4>
          <p className="text-muted-foreground leading-relaxed">{alg.description}</p>
        </div>

        {/* How it works */}
        <div>
          <h4 className="font-semibold mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">How it works</h4>
          <p className="text-muted-foreground leading-relaxed">{alg.howItWorks}</p>
        </div>

        {/* Steps */}
        <div>
          <h4 className="font-semibold mb-2 text-xs uppercase tracking-wide text-muted-foreground">Step-by-step</h4>
          <ol className="space-y-1.5">
            {alg.stepByStep.map((s, i) => (
              <li key={i} className="flex gap-2 text-muted-foreground">
                <span className="shrink-0 w-5 h-5 rounded-full bg-muted text-xs flex items-center justify-center font-mono">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Complexity */}
        <div>
          <h4 className="font-semibold mb-2 text-xs uppercase tracking-wide text-muted-foreground">Time & Space Complexity</h4>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Best', value: alg.complexity.best, color: 'text-green-600 dark:text-green-400' },
              { label: 'Average', value: alg.complexity.average, color: 'text-yellow-600 dark:text-yellow-400' },
              { label: 'Worst', value: alg.complexity.worst, color: 'text-red-600 dark:text-red-400' },
              { label: 'Space', value: alg.complexity.space, color: 'text-blue-600 dark:text-blue-400' },
            ].map(({ label, value, color }) => (
              <div key={label} className="rounded-lg bg-muted/40 px-3 py-2">
                <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                <p className={cn('font-mono font-semibold', color)}>{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Properties */}
        <div>
          <h4 className="font-semibold mb-2 text-xs uppercase tracking-wide text-muted-foreground">Properties</h4>
          <div className="flex gap-3">
            <div className="flex items-center gap-1.5">
              {alg.stable ? <CheckCircle className="h-3.5 w-3.5 text-green-500" /> : <XCircle className="h-3.5 w-3.5 text-red-500" />}
              <span className="text-muted-foreground">Stable</span>
            </div>
            <div className="flex items-center gap-1.5">
              {alg.inPlace ? <CheckCircle className="h-3.5 w-3.5 text-green-500" /> : <XCircle className="h-3.5 w-3.5 text-red-500" />}
              <span className="text-muted-foreground">In-place</span>
            </div>
          </div>
        </div>

        {/* Best use case */}
        <div>
          <h4 className="font-semibold mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">Best Use Case</h4>
          <p className="text-muted-foreground">{alg.bestUseCase}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {alg.tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
