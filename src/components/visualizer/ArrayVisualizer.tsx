'use client';
import { motion } from 'framer-motion';
import type { AlgorithmStep } from '@/types';

interface Props {
  array: number[];
  steps: AlgorithmStep[];
  currentStep: number;
}

function getBarColor(idx: number, step: AlgorithmStep | undefined): string {
  if (!step) return 'bg-slate-400 dark:bg-slate-600';
  if (step.type === 'sorted' && step.indices.includes(idx)) return 'bg-green-500';
  if (step.type === 'found' && step.indices.includes(idx)) return 'bg-green-500';
  if (step.type === 'compare' && step.indices.includes(idx)) return 'bg-yellow-400';
  if (step.type === 'swap' && step.indices.includes(idx)) return 'bg-red-500';
  if (step.type === 'pivot' && step.indices.includes(idx)) return 'bg-purple-500';
  if (step.type === 'merge' && step.indices.includes(idx)) return 'bg-blue-500';
  if (step.type === 'highlight' && step.indices.includes(idx)) return 'bg-blue-400';
  if (step.type === 'insert' && step.indices.includes(idx)) return 'bg-orange-400';
  if (step.type === 'visit' && step.indices.includes(idx)) return 'bg-gray-300 dark:bg-gray-700 opacity-40';
  return 'bg-slate-400 dark:bg-slate-600';
}

export function ArrayVisualizer({ array, steps, currentStep }: Props) {
  const step = steps[currentStep];
  const maxVal = Math.max(...array, 1);

  if (array.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-muted-foreground">
        Generate or enter an array to begin
      </div>
    );
  }

  return (
    <div className="flex flex-col h-48 gap-2">
      <div className="flex items-end justify-center gap-0.5 flex-1 px-2">
        {array.map((val, i) => {
          const heightPct = Math.max((val / maxVal) * 100, 3);
          const color = getBarColor(i, step);
          return (
            <motion.div
              key={i}
              layout
              className={`rounded-t-sm flex-1 min-w-[4px] max-w-[40px] transition-colors duration-150 ${color}`}
              style={{ height: `${heightPct}%` }}
              animate={{ height: `${heightPct}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          );
        })}
      </div>
      {array.length <= 30 && (
        <div className="flex justify-center gap-0.5 px-2">
          {array.map((val, i) => (
            <div key={i} className="flex-1 min-w-[4px] max-w-[40px] text-center text-xs text-muted-foreground" style={{ fontSize: array.length > 20 ? '8px' : '10px' }}>
              {val}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
