import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateRandomArray(size: number, min = 5, max = 99): number[] {
  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * (max - min + 1)) + min
  );
}

export function parseArrayInput(input: string): number[] | null {
  try {
    const nums = input
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => {
        const n = parseInt(s, 10);
        if (isNaN(n)) throw new Error('NaN');
        return n;
      });
    if (nums.length === 0 || nums.length > 100) return null;
    return nums;
  } catch {
    return null;
  }
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function speedToMs(speed: number): number {
  // speed 1 (slow) → 10 (fast) maps to 1000ms → 50ms
  return Math.round(1050 - speed * 100);
}
