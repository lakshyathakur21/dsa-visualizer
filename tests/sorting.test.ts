import { describe, it, expect } from 'vitest';
import {
  bubbleSortSteps,
  selectionSortSteps,
  insertionSortSteps,
  mergeSortSteps,
  quickSortSteps,
  heapSortSteps,
} from '../src/algorithms/sorting';

function getFinalArray(steps: { values?: number[] }[], original: number[]): number[] {
  const last = [...steps].reverse().find((s) => s.values);
  return last?.values ?? [...original];
}

const testArrays = [
  [5, 3, 1, 4, 2],
  [1, 2, 3, 4, 5],
  [5, 4, 3, 2, 1],
  [42],
  [9, 1],
  [3, 3, 3],
];

function sorted(arr: number[]): number[] {
  return [...arr].sort((a, b) => a - b);
}

describe('Bubble Sort', () => {
  testArrays.forEach((arr) => {
    it(`correctly sorts [${arr}]`, () => {
      const steps = bubbleSortSteps(arr);
      expect(steps.length).toBeGreaterThan(0);
      const result = getFinalArray(steps, arr);
      expect(result).toEqual(sorted(arr));
    });
  });
});

describe('Selection Sort', () => {
  testArrays.forEach((arr) => {
    it(`correctly sorts [${arr}]`, () => {
      const steps = selectionSortSteps(arr);
      const result = getFinalArray(steps, arr);
      expect(result).toEqual(sorted(arr));
    });
  });
});

describe('Insertion Sort', () => {
  testArrays.forEach((arr) => {
    it(`correctly sorts [${arr}]`, () => {
      const steps = insertionSortSteps(arr);
      const result = getFinalArray(steps, arr);
      expect(result).toEqual(sorted(arr));
    });
  });
});

describe('Merge Sort', () => {
  testArrays.forEach((arr) => {
    it(`correctly sorts [${arr}]`, () => {
      const steps = mergeSortSteps(arr);
      const result = getFinalArray(steps, arr);
      expect(result).toEqual(sorted(arr));
    });
  });
});

describe('Quick Sort', () => {
  testArrays.forEach((arr) => {
    it(`correctly sorts [${arr}]`, () => {
      const steps = quickSortSteps(arr);
      const result = getFinalArray(steps, arr);
      expect(result).toEqual(sorted(arr));
    });
  });
});

describe('Heap Sort', () => {
  testArrays.forEach((arr) => {
    it(`correctly sorts [${arr}]`, () => {
      const steps = heapSortSteps(arr);
      const result = getFinalArray(steps, arr);
      expect(result).toEqual(sorted(arr));
    });
  });
});
