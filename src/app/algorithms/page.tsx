'use client';
import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowRight, Clock, MemoryStick } from 'lucide-react';
import { algorithms, searchAlgorithms } from '@/data/algorithms';
import type { AlgorithmCategory, Difficulty } from '@/types';
import { cn } from '@/lib/utils';

const categories: { value: AlgorithmCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'sorting', label: 'Sorting' },
  { value: 'searching', label: 'Searching' },
  { value: 'graph', label: 'Graph' },
  { value: 'tree', label: 'Tree' },
];

const difficulties: { value: Difficulty | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

const difficultyColor: Record<Difficulty, string> = {
  easy: 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30',
  medium: 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30',
  hard: 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30',
};

function AlgorithmsContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState<AlgorithmCategory | 'all'>((searchParams.get('cat') as AlgorithmCategory) || 'all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');

  const filtered = (query ? searchAlgorithms(query) : algorithms)
    .filter((a) => category === 'all' || a.category === category)
    .filter((a) => difficulty === 'all' || a.difficulty === difficulty);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Algorithms</h1>
        <p className="text-muted-foreground">Explore and visualize algorithms across sorting, searching, graph, and tree categories.</p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search algorithms..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {categories.map((c) => (
            <button
              key={c.value}
              onClick={() => setCategory(c.value)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors',
                category === c.value ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-accent'
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2 flex-wrap">
          <Filter className="h-4 w-4 text-muted-foreground self-center" />
          {difficulties.map((d) => (
            <button
              key={d.value}
              onClick={() => setDifficulty(d.value)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors',
                difficulty === d.value ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-accent'
              )}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <p className="text-sm text-muted-foreground mb-4">{filtered.length} algorithm{filtered.length !== 1 ? 's' : ''} found</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((alg, i) => (
          <motion.div
            key={alg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              href={`/visualizer?alg=${alg.id}`}
              className="flex flex-col h-full rounded-xl border border-border bg-card p-5 hover:border-blue-500 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{alg.category}</span>
                  <h3 className="font-bold text-lg group-hover:text-blue-500 transition-colors">{alg.name}</h3>
                </div>
                <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', difficultyColor[alg.difficulty])}>
                  {alg.difficulty}
                </span>
              </div>

              <p className="text-sm text-muted-foreground flex-1 mb-4">{alg.description}</p>

              <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground mb-4">
                <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> Best: {alg.complexity.best}</div>
                <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> Avg: {alg.complexity.average}</div>
                <div className="flex items-center gap-1"><MemoryStick className="h-3 w-3" /> Space: {alg.complexity.space}</div>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {alg.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{tag}</span>
                ))}
              </div>

              <div className="flex items-center gap-1 text-sm text-blue-500 font-medium">
                Visualize <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          <Search className="h-12 w-12 mx-auto mb-4 opacity-30" />
          <p className="text-lg">No algorithms found for &ldquo;{query}&rdquo;</p>
          <button onClick={() => { setQuery(''); setCategory('all'); setDifficulty('all'); }} className="mt-4 text-blue-500 hover:underline">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

export default function AlgorithmsPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64 text-muted-foreground">Loading...</div>}>
      <AlgorithmsContent />
    </Suspense>
  );
}
