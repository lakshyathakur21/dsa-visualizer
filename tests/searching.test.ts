import { describe, it, expect } from 'vitest';
import { linearSearchSteps, binarySearchSteps } from '../src/algorithms/searching';

describe('Linear Search', () => {
  it('finds existing element', () => {
    const arr = [5, 3, 8, 1, 9];
    const steps = linearSearchSteps(arr, 8);
    const foundStep = steps.find((s) => s.type === 'found');
    expect(foundStep).toBeDefined();
    expect(foundStep!.indices[0]).toBe(2);
  });

  it('returns visit step when not found', () => {
    const arr = [1, 2, 3, 4, 5];
    const steps = linearSearchSteps(arr, 99);
    const foundStep = steps.find((s) => s.type === 'found');
    expect(foundStep).toBeUndefined();
  });

  it('finds first element', () => {
    const steps = linearSearchSteps([42, 1, 2], 42);
    const found = steps.find((s) => s.type === 'found');
    expect(found?.indices[0]).toBe(0);
  });
});

describe('Binary Search', () => {
  it('finds element in sorted array', () => {
    const arr = [1, 3, 5, 7, 9, 11];
    const steps = binarySearchSteps(arr, 7);
    const found = steps.find((s) => s.type === 'found');
    expect(found).toBeDefined();
  });

  it('handles unsorted input (auto-sorts)', () => {
    const arr = [9, 1, 5, 3, 7];
    const steps = binarySearchSteps(arr, 5);
    const found = steps.find((s) => s.type === 'found');
    expect(found).toBeDefined();
  });

  it('returns not-found when element absent', () => {
    const arr = [1, 2, 3, 4, 5];
    const steps = binarySearchSteps(arr, 99);
    const found = steps.find((s) => s.type === 'found');
    expect(found).toBeUndefined();
  });
});
