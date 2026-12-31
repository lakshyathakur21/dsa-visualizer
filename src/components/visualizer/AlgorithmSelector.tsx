'use client';
import type { AlgorithmInfo } from '@/types';
import { cn } from '@/lib/utils';
import { BarChart2, Search } from 'lucide-react';

interface Props {
  selected: string;
  onSelect: (id: string) => void;
  algorithms: AlgorithmInfo[];
}

const categoryIcons: Record<string, React.FC<{className?: string}>> = {
  sorting: BarChart2,
  searching: Search,
};

export function AlgorithmSelector({ selected, onSelect, algorithms }: Props) {
  const grouped: Record<string, AlgorithmInfo[]> = {};
  for (const alg of algorithms) {
    if (!grouped[alg.category]) grouped[alg.category] = [];
    grouped[alg.category].push(alg);
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-muted/30">
        <h3 className="font-semibold text-sm">Select Algorithm</h3>
      </div>
      <div className="divide-y divide-border">
        {Object.entries(grouped).map(([cat, algs]) => {
          const Icon = categoryIcons[cat] ?? BarChart2;
          return (
            <div key={cat}>
              <div className="flex items-center gap-2 px-4 py-2 bg-muted/20">
                <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{cat}</span>
              </div>
              {algs.map((alg) => (
                <button
                  key={alg.id}
                  onClick={() => onSelect(alg.id)}
                  className={cn(
                    'w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between',
                    selected === alg.id
                      ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium'
                      : 'hover:bg-accent text-muted-foreground hover:text-foreground'
                  )}
                >
                  <span>{alg.name}</span>
                  <span className="text-xs opacity-50">{alg.complexity.average}</span>
                </button>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
