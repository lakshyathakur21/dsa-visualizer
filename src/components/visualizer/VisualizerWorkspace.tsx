'use client';
import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { algorithms, algorithmMap } from '@/data/algorithms';
import { getSortSteps } from '@/algorithms/sorting';
import { linearSearchSteps, binarySearchSteps } from '@/algorithms/searching';
import { useAnimationEngine } from '@/hooks/useAnimationEngine';
import { useProgress } from '@/hooks/useProgress';
import { generateRandomArray, parseArrayInput, clamp } from '@/lib/utils';
import { ArrayVisualizer } from './ArrayVisualizer';
import { VisualizerControls } from './VisualizerControls';
import { CodePanel } from '@/components/code-editor/CodePanel';
import { ExplanationPanel } from './ExplanationPanel';
import { AlgorithmSelector } from './AlgorithmSelector';
import type { AlgorithmInfo, Language } from '@/types';
import { cn } from '@/lib/utils';

const SORT_IDS = ['bubble-sort','selection-sort','insertion-sort','merge-sort','quick-sort','heap-sort'];
const SEARCH_IDS = ['linear-search','binary-search'];

function generateSteps(algId: string, arr: number[], searchTarget?: number) {
  if (SORT_IDS.includes(algId)) {
    const key = algId.replace('-sort','') as 'bubble'|'selection'|'insertion'|'merge'|'quick'|'heap';
    return getSortSteps(key, arr);
  }
  if (algId === 'linear-search') return linearSearchSteps(arr, searchTarget ?? 42);
  if (algId === 'binary-search') return binarySearchSteps(arr, searchTarget ?? 42);
  return [];
}

function VisualizerWorkspaceInner() {
  const searchParams = useSearchParams();
  const { markAlgorithmViewed, markAlgorithmCompleted } = useProgress();

  const [selectedAlgId, setSelectedAlgId] = useState(searchParams.get('alg') || 'bubble-sort');
  const [arraySize, setArraySize] = useState(16);
  const [customInput, setCustomInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [searchTarget, setSearchTarget] = useState(42);
  const [language, setLanguage] = useState<Language>('javascript');
  const [activeTab, setActiveTab] = useState<'code'|'explanation'>('explanation');

  const engine = useAnimationEngine();
  const selectedAlg: AlgorithmInfo | undefined = algorithmMap.get(selectedAlgId);

  const initWithArray = useCallback((arr: number[]) => {
    const steps = generateSteps(selectedAlgId, arr, searchTarget);
    engine.setSteps(steps, arr);
  }, [selectedAlgId, searchTarget, engine]);

  useEffect(() => {
    const arr = generateRandomArray(arraySize);
    initWithArray(arr);
    markAlgorithmViewed(selectedAlgId);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAlgId, arraySize]);

  useEffect(() => {
    if (engine.isComplete) {
      markAlgorithmCompleted(selectedAlgId);
    }
  }, [engine.isComplete, selectedAlgId, markAlgorithmCompleted]);

  function handleRandomArray() {
    setCustomInput('');
    setInputError('');
    const arr = generateRandomArray(arraySize);
    initWithArray(arr);
  }

  function handleCustomInput() {
    const parsed = parseArrayInput(customInput);
    if (!parsed) {
      setInputError('Invalid input. Use comma-separated numbers, max 100 elements.');
      return;
    }
    setInputError('');
    initWithArray(parsed);
  }

  function handleAlgSelect(id: string) {
    setSelectedAlgId(id);
    engine.reset();
  }

  const currentStep = engine.steps[engine.currentStep];
  const isSearchAlg = SEARCH_IDS.includes(selectedAlgId);

  return (
    <div className="max-w-screen-2xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 xl:grid-cols-[280px_1fr_340px] gap-5">
        {/* LEFT: Algorithm Selector */}
        <aside className="xl:h-[calc(100vh-120px)] xl:overflow-y-auto">
          <AlgorithmSelector
            selected={selectedAlgId}
            onSelect={handleAlgSelect}
            algorithms={algorithms.filter(a => [...SORT_IDS,...SEARCH_IDS].includes(a.id))}
          />
        </aside>

        {/* CENTER: Visualization + Controls */}
        <div className="flex flex-col gap-4">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold">{selectedAlg?.name ?? 'Select Algorithm'}</h1>
            {selectedAlg && (
              <p className="text-sm text-muted-foreground">{selectedAlg.description}</p>
            )}
          </div>

          {/* Array Visualizer */}
          <div className="rounded-xl border border-border bg-card p-4 min-h-56">
            <ArrayVisualizer
              array={engine.currentArray}
              steps={engine.steps}
              currentStep={engine.currentStep}
            />
          </div>

          {/* Step info */}
          {currentStep && (
            <motion.div
              key={engine.currentStep}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg border border-border bg-muted/40 px-4 py-2.5 text-sm"
            >
              <span className="font-mono text-blue-500 mr-2">[Step {engine.currentStep + 1}/{engine.steps.length}]</span>
              {currentStep.description}
            </motion.div>
          )}

          {/* Controls */}
          <VisualizerControls engine={engine} />

          {/* Custom input */}
          <div className="rounded-xl border border-border bg-card p-4 space-y-3">
            <h3 className="font-semibold text-sm">Array Configuration</h3>

            <div className="flex gap-3 items-center">
              <label className="text-sm text-muted-foreground w-24 shrink-0">Size: {arraySize}</label>
              <input
                type="range" min={4} max={50} value={arraySize}
                onChange={(e) => setArraySize(Number(e.target.value))}
                className="flex-1 accent-blue-500"
              />
            </div>

            {isSearchAlg && (
              <div className="flex gap-3 items-center">
                <label className="text-sm text-muted-foreground w-24 shrink-0">Target: {searchTarget}</label>
                <input
                  type="range" min={1} max={99} value={searchTarget}
                  onChange={(e) => setSearchTarget(Number(e.target.value))}
                  className="flex-1 accent-blue-500"
                />
              </div>
            )}

            <div className="flex gap-2">
              <input
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="Custom: 64, 34, 25, 12, 22"
                className="flex-1 px-3 py-1.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <button
                onClick={handleCustomInput}
                className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Apply
              </button>
              <button
                onClick={handleRandomArray}
                className="px-3 py-1.5 rounded-lg border border-border text-sm hover:bg-accent transition-colors"
              >
                Random
              </button>
            </div>
            {inputError && <p className="text-xs text-red-500">{inputError}</p>}
          </div>
        </div>

        {/* RIGHT: Code + Explanation */}
        <aside className="flex flex-col gap-4">
          <div className="flex rounded-lg border border-border overflow-hidden">
            <button
              onClick={() => setActiveTab('explanation')}
              className={cn('flex-1 py-2 text-sm font-medium transition-colors',
                activeTab === 'explanation' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
              )}
            >
              Explanation
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={cn('flex-1 py-2 text-sm font-medium transition-colors',
                activeTab === 'code' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
              )}
            >
              Code
            </button>
          </div>

          {activeTab === 'explanation' ? (
            <ExplanationPanel alg={selectedAlg} currentStep={currentStep} />
          ) : (
            <CodePanel alg={selectedAlg} language={language} onLanguageChange={setLanguage} currentLine={currentStep?.highlightLine} />
          )}
        </aside>
      </div>
    </div>
  );
}

export function VisualizerWorkspace() {
  return (
    <Suspense fallback={<div className="text-muted-foreground text-center py-20">Loading...</div>}>
      <VisualizerWorkspaceInner />
    </Suspense>
  );
}
