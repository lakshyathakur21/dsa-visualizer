import type { ComplexityRow } from '@/types';

export const complexityData: ComplexityRow[] = [
  { algorithm: 'Bubble Sort',     best: 'O(n)',       average: 'O(n²)',      worst: 'O(n²)',      space: 'O(1)',     stable: true,  inPlace: true,  category: 'Sorting' },
  { algorithm: 'Selection Sort',  best: 'O(n²)',      average: 'O(n²)',      worst: 'O(n²)',      space: 'O(1)',     stable: false, inPlace: true,  category: 'Sorting' },
  { algorithm: 'Insertion Sort',  best: 'O(n)',       average: 'O(n²)',      worst: 'O(n²)',      space: 'O(1)',     stable: true,  inPlace: true,  category: 'Sorting' },
  { algorithm: 'Merge Sort',      best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)',     stable: true,  inPlace: false, category: 'Sorting' },
  { algorithm: 'Quick Sort',      best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)',      space: 'O(log n)',stable: false, inPlace: true,  category: 'Sorting' },
  { algorithm: 'Heap Sort',       best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)',     stable: false, inPlace: true,  category: 'Sorting' },
  { algorithm: 'Linear Search',   best: 'O(1)',       average: 'O(n)',       worst: 'O(n)',       space: 'O(1)',     stable: true,  inPlace: true,  category: 'Searching' },
  { algorithm: 'Binary Search',   best: 'O(1)',       average: 'O(log n)',   worst: 'O(log n)',   space: 'O(1)',     stable: true,  inPlace: true,  category: 'Searching' },
  { algorithm: 'BFS',             best: 'O(V + E)',   average: 'O(V + E)',   worst: 'O(V + E)',   space: 'O(V)',     stable: true,  inPlace: false, category: 'Graph' },
  { algorithm: 'DFS',             best: 'O(V + E)',   average: 'O(V + E)',   worst: 'O(V + E)',   space: 'O(V)',     stable: true,  inPlace: false, category: 'Graph' },
  { algorithm: "Dijkstra's",      best: 'O(V²)',      average: 'O((V+E)logV)',worst: 'O(V²)',      space: 'O(V)',     stable: true,  inPlace: false, category: 'Graph' },
  { algorithm: "Prim's",          best: 'O(E log V)', average: 'O(E log V)', worst: 'O(V²)',      space: 'O(V)',     stable: true,  inPlace: false, category: 'Graph' },
  { algorithm: "Kruskal's",       best: 'O(E log E)', average: 'O(E log E)', worst: 'O(E log E)', space: 'O(V)',     stable: true,  inPlace: false, category: 'Graph' },
  { algorithm: 'BST Search',      best: 'O(log n)',   average: 'O(log n)',   worst: 'O(n)',       space: 'O(h)',     stable: true,  inPlace: true,  category: 'Tree' },
  { algorithm: 'AVL Insert',      best: 'O(log n)',   average: 'O(log n)',   worst: 'O(log n)',   space: 'O(log n)',stable: true,  inPlace: true,  category: 'Tree' },
  { algorithm: 'Heap Insert',     best: 'O(1)',       average: 'O(log n)',   worst: 'O(log n)',   space: 'O(1)',     stable: false, inPlace: true,  category: 'Tree' },
];

export const complexityClasses = [
  { label: 'O(1)',      color: '#22c55e', description: 'Constant time — independent of input size', example: 'Array index access, Hash map lookup' },
  { label: 'O(log n)', color: '#84cc16', description: 'Logarithmic — halves problem each step',      example: 'Binary search, AVL tree operations' },
  { label: 'O(n)',     color: '#eab308', description: 'Linear — proportional to input size',         example: 'Linear search, Array traversal' },
  { label: 'O(n log n)', color: '#f97316', description: 'Linearithmic — efficient sorting',          example: 'Merge Sort, Heap Sort, Quick Sort' },
  { label: 'O(n²)',    color: '#ef4444', description: 'Quadratic — nested iteration',                example: 'Bubble Sort, Selection Sort' },
  { label: 'O(2ⁿ)',    color: '#991b1b', description: 'Exponential — doubles per input element',     example: 'Naive Fibonacci, Power set generation' },
];
