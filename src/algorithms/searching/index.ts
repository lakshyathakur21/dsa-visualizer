import type { AlgorithmStep } from '@/types';

export function linearSearchSteps(arr: number[], target: number): AlgorithmStep[] {
  const steps: AlgorithmStep[] = [];
  for (let i = 0; i < arr.length; i++) {
    steps.push({ type: 'compare', indices: [i], values: [...arr], description: `Checking index ${i}: ${arr[i]} === ${target}?`, highlightLine: 2 });
    if (arr[i] === target) {
      steps.push({ type: 'found', indices: [i], values: [...arr], description: `Found ${target} at index ${i}!`, highlightLine: 3 });
      return steps;
    }
  }
  steps.push({ type: 'visit', indices: [], values: [...arr], description: `${target} not found in array` });
  return steps;
}

export function binarySearchSteps(arr: number[], target: number): AlgorithmStep[] {
  const sorted = [...arr].sort((a, b) => a - b);
  const steps: AlgorithmStep[] = [];
  steps.push({ type: 'highlight', indices: Array.from({ length: sorted.length }, (_, i) => i), values: [...sorted], description: 'Array must be sorted first' });
  let left = 0;
  let right = sorted.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const range = Array.from({ length: right - left + 1 }, (_, i) => left + i);
    steps.push({ type: 'highlight', indices: range, values: [...sorted], description: `Search range: [${left}, ${right}], mid = ${mid}`, highlightLine: 4 });
    steps.push({ type: 'compare', indices: [mid], values: [...sorted], description: `Checking mid element ${sorted[mid]} at index ${mid}`, highlightLine: 5 });
    if (sorted[mid] === target) {
      steps.push({ type: 'found', indices: [mid], values: [...sorted], description: `Found ${target} at index ${mid}!`, highlightLine: 6 });
      return steps;
    } else if (sorted[mid] < target) {
      const eliminated = Array.from({ length: mid - left + 1 }, (_, i) => left + i);
      steps.push({ type: 'visit', indices: eliminated, values: [...sorted], description: `${sorted[mid]} < ${target}, eliminate left half, search right`, highlightLine: 7 });
      left = mid + 1;
    } else {
      const eliminated = Array.from({ length: right - mid + 1 }, (_, i) => mid + i);
      steps.push({ type: 'visit', indices: eliminated, values: [...sorted], description: `${sorted[mid]} > ${target}, eliminate right half, search left`, highlightLine: 8 });
      right = mid - 1;
    }
  }
  steps.push({ type: 'visit', indices: [], values: [...sorted], description: `${target} not found in array` });
  return steps;
}
