import type { AlgorithmStep } from '@/types';

export function bubbleSortSteps(arr: number[]): AlgorithmStep[] {
  const a = [...arr];
  const steps: AlgorithmStep[] = [];
  const n = a.length;
  const sorted = new Set<number>();
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({ type: 'compare', indices: [j, j + 1], values: [...a], description: `Comparing a[${j}]=${a[j]} and a[${j+1}]=${a[j+1]}`, highlightLine: 4 });
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({ type: 'swap', indices: [j, j + 1], values: [...a], description: `Swapped a[${j}] and a[${j+1}]`, highlightLine: 5 });
      }
    }
    sorted.add(n - 1 - i);
    steps.push({ type: 'sorted', indices: [n - 1 - i], values: [...a], description: `Element ${a[n-1-i]} is in its correct position` });
  }
  sorted.add(0);
  steps.push({ type: 'sorted', indices: [0], values: [...a], description: 'Array is fully sorted' });
  return steps;
}

export function selectionSortSteps(arr: number[]): AlgorithmStep[] {
  const a = [...arr];
  const steps: AlgorithmStep[] = [];
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      steps.push({ type: 'compare', indices: [minIdx, j], values: [...a], description: `Comparing a[${minIdx}]=${a[minIdx]} and a[${j}]=${a[j]}`, highlightLine: 3 });
      if (a[j] < a[minIdx]) {
        minIdx = j;
        steps.push({ type: 'highlight', indices: [minIdx], values: [...a], description: `New minimum found at index ${minIdx}: ${a[minIdx]}`, highlightLine: 4 });
      }
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      steps.push({ type: 'swap', indices: [i, minIdx], values: [...a], description: `Swapping a[${i}]=${a[i]} into position ${i}`, highlightLine: 5 });
    }
    steps.push({ type: 'sorted', indices: [i], values: [...a], description: `Position ${i} is now sorted` });
  }
  steps.push({ type: 'sorted', indices: [n - 1], values: [...a], description: 'Array is fully sorted' });
  return steps;
}

export function insertionSortSteps(arr: number[]): AlgorithmStep[] {
  const a = [...arr];
  const steps: AlgorithmStep[] = [];
  const n = a.length;
  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    steps.push({ type: 'highlight', indices: [i], values: [...a], description: `Picking key = ${key} at index ${i}`, highlightLine: 2 });
    while (j >= 0 && a[j] > key) {
      steps.push({ type: 'compare', indices: [j, j + 1], values: [...a], description: `a[${j}]=${a[j]} > key=${key}, shifting right`, highlightLine: 3 });
      a[j + 1] = a[j];
      steps.push({ type: 'set', indices: [j + 1], values: [...a], description: `Shifted ${a[j+1]} to position ${j+1}`, highlightLine: 4 });
      j--;
    }
    a[j + 1] = key;
    steps.push({ type: 'insert', indices: [j + 1], values: [...a], description: `Inserted key=${key} at position ${j+1}`, highlightLine: 5 });
  }
  steps.push({ type: 'sorted', indices: Array.from({ length: a.length }, (_, i) => i), values: [...a], description: 'Array is fully sorted' });
  return steps;
}

function mergeSortHelper(arr: number[], left: number, right: number, steps: AlgorithmStep[]): void {
  if (left >= right) return;
  const mid = Math.floor((left + right) / 2);
  mergeSortHelper(arr, left, mid, steps);
  mergeSortHelper(arr, mid + 1, right, steps);
  mergeArrays(arr, left, mid, right, steps);
}

function mergeArrays(arr: number[], left: number, mid: number, right: number, steps: AlgorithmStep[]): void {
  const L = arr.slice(left, mid + 1);
  const R = arr.slice(mid + 1, right + 1);
  let i = 0, j = 0, k = left;
  while (i < L.length && j < R.length) {
    steps.push({ type: 'compare', indices: [left + i, mid + 1 + j], values: [...arr], description: `Merging: ${L[i]} vs ${R[j]}`, highlightLine: 5 });
    if (L[i] <= R[j]) { arr[k] = L[i++]; } else { arr[k] = R[j++]; }
    steps.push({ type: 'merge', indices: [k], values: [...arr], description: `Placed ${arr[k]} at position ${k}`, highlightLine: 6 });
    k++;
  }
  while (i < L.length) { arr[k] = L[i++]; steps.push({ type: 'merge', indices: [k], values: [...arr], description: `Copying ${arr[k]}` }); k++; }
  while (j < R.length) { arr[k] = R[j++]; steps.push({ type: 'merge', indices: [k], values: [...arr], description: `Copying ${arr[k]}` }); k++; }
}

export function mergeSortSteps(arr: number[]): AlgorithmStep[] {
  const a = [...arr];
  const steps: AlgorithmStep[] = [];
  mergeSortHelper(a, 0, a.length - 1, steps);
  steps.push({ type: 'sorted', indices: Array.from({ length: a.length }, (_, i) => i), values: [...a], description: 'Array is fully sorted' });
  return steps;
}

function partition(arr: number[], low: number, high: number, steps: AlgorithmStep[]): number {
  const pivot = arr[high];
  steps.push({ type: 'pivot', indices: [high], values: [...arr], description: `Pivot: ${pivot} at index ${high}`, highlightLine: 2 });
  let i = low - 1;
  for (let j = low; j < high; j++) {
    steps.push({ type: 'compare', indices: [j, high], values: [...arr], description: `Comparing ${arr[j]} with pivot ${pivot}`, highlightLine: 3 });
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
      steps.push({ type: 'swap', indices: [i, j], values: [...arr], description: `Swapping ${arr[i]} and ${arr[j]}`, highlightLine: 4 });
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  steps.push({ type: 'swap', indices: [i + 1, high], values: [...arr], description: `Placing pivot ${arr[i+1]} at index ${i+1}`, highlightLine: 5 });
  return i + 1;
}

function quickSortHelper(arr: number[], low: number, high: number, steps: AlgorithmStep[]): void {
  if (low >= high) return;
  const pivotIdx = partition(arr, low, high, steps);
  steps.push({ type: 'sorted', indices: [pivotIdx], values: [...arr], description: `Pivot ${arr[pivotIdx]} is in its final position` });
  quickSortHelper(arr, low, pivotIdx - 1, steps);
  quickSortHelper(arr, pivotIdx + 1, high, steps);
}

export function quickSortSteps(arr: number[]): AlgorithmStep[] {
  const a = [...arr];
  const steps: AlgorithmStep[] = [];
  quickSortHelper(a, 0, a.length - 1, steps);
  steps.push({ type: 'sorted', indices: Array.from({ length: a.length }, (_, i) => i), values: [...a], description: 'Array is fully sorted' });
  return steps;
}

function heapify(arr: number[], n: number, i: number, steps: AlgorithmStep[]): void {
  let largest = i;
  const l = 2 * i + 1, r = 2 * i + 2;
  if (l < n && arr[l] > arr[largest]) largest = l;
  if (r < n && arr[r] > arr[largest]) largest = r;
  if (largest !== i) {
    steps.push({ type: 'compare', indices: [i, largest], values: [...arr], description: `Heapify: swapping ${arr[i]} and ${arr[largest]}` });
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    steps.push({ type: 'swap', indices: [i, largest], values: [...arr], description: `Swapped positions ${i} and ${largest}` });
    heapify(arr, n, largest, steps);
  }
}

export function heapSortSteps(arr: number[]): AlgorithmStep[] {
  const a = [...arr];
  const steps: AlgorithmStep[] = [];
  const n = a.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(a, n, i, steps);
  steps.push({ type: 'highlight', indices: Array.from({ length: n }, (_, i) => i), values: [...a], description: 'Max heap built' });
  for (let i = n - 1; i > 0; i--) {
    [a[0], a[i]] = [a[i], a[0]];
    steps.push({ type: 'swap', indices: [0, i], values: [...a], description: `Moved max ${a[i]} to position ${i}` });
    steps.push({ type: 'sorted', indices: [i], values: [...a], description: `Position ${i} sorted` });
    heapify(a, i, 0, steps);
  }
  steps.push({ type: 'sorted', indices: [0], values: [...a], description: 'Array is fully sorted' });
  return steps;
}

export type SortAlgorithm = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick' | 'heap';

export function getSortSteps(algorithm: SortAlgorithm, arr: number[]): AlgorithmStep[] {
  switch (algorithm) {
    case 'bubble': return bubbleSortSteps(arr);
    case 'selection': return selectionSortSteps(arr);
    case 'insertion': return insertionSortSteps(arr);
    case 'merge': return mergeSortSteps(arr);
    case 'quick': return quickSortSteps(arr);
    case 'heap': return heapSortSteps(arr);
  }
}
