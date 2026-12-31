'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
import type { AlgorithmStep } from '@/types';
import { speedToMs } from '@/lib/utils';

export interface AnimationEngine {
  steps: AlgorithmStep[];
  currentStep: number;
  isPlaying: boolean;
  speed: number;
  isComplete: boolean;
  currentArray: number[];
  setSteps: (steps: AlgorithmStep[], initialArray: number[]) => void;
  play: () => void;
  pause: () => void;
  reset: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  setSpeed: (s: number) => void;
}

export function useAnimationEngine(initialArray: number[] = []): AnimationEngine {
  const [steps, setStepsState] = useState<AlgorithmStep[]>([]);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeedState] = useState(5);
  const [currentArray, setCurrentArray] = useState<number[]>(initialArray);
  const [baseArray, setBaseArray] = useState<number[]>(initialArray);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isComplete = currentStep >= steps.length - 1 && steps.length > 0;

  const applyStep = useCallback((stepIdx: number, allSteps: AlgorithmStep[], base: number[]) => {
    if (stepIdx < 0) { setCurrentArray([...base]); return; }
    const step = allSteps[stepIdx];
    if (step?.values) {
      setCurrentArray([...step.values]);
    }
  }, []);

  const clear = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const setSteps = useCallback((newSteps: AlgorithmStep[], initArr: number[]) => {
    clear();
    setStepsState(newSteps);
    setCurrentStep(-1);
    setIsPlaying(false);
    setBaseArray([...initArr]);
    setCurrentArray([...initArr]);
  }, [clear]);

  const play = useCallback(() => { if (!isComplete) setIsPlaying(true); }, [isComplete]);
  const pause = useCallback(() => { setIsPlaying(false); clear(); }, [clear]);

  const reset = useCallback(() => {
    clear();
    setIsPlaying(false);
    setCurrentStep(-1);
    setCurrentArray([...baseArray]);
  }, [clear, baseArray]);

  const stepForward = useCallback(() => {
    setCurrentStep((prev) => {
      const next = Math.min(prev + 1, steps.length - 1);
      applyStep(next, steps, baseArray);
      return next;
    });
  }, [steps, baseArray, applyStep]);

  const stepBackward = useCallback(() => {
    setCurrentStep((prev) => {
      const next = Math.max(prev - 1, -1);
      // Re-apply from beginning for accurate state
      let arr = [...baseArray];
      for (let i = 0; i <= next; i++) {
        if (steps[i]?.values) arr = [...steps[i].values!];
      }
      setCurrentArray(arr);
      return next;
    });
  }, [steps, baseArray]);

  const setSpeed = useCallback((s: number) => setSpeedState(s), []);

  useEffect(() => {
    if (!isPlaying) return;
    if (isComplete) { setIsPlaying(false); return; }
    const ms = speedToMs(speed);
    timerRef.current = setTimeout(() => {
      setCurrentStep((prev) => {
        const next = prev + 1;
        applyStep(next, steps, baseArray);
        if (next >= steps.length - 1) setIsPlaying(false);
        return next;
      });
    }, ms);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [isPlaying, currentStep, speed, steps, baseArray, isComplete, applyStep]);

  return { steps, currentStep, isPlaying, speed, isComplete, currentArray, setSteps, play, pause, reset, stepForward, stepBackward, setSpeed };
}
