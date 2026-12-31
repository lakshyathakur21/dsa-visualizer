export type AlgorithmCategory = 'sorting' | 'searching' | 'graph' | 'tree' | 'data-structure';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Language = 'cpp' | 'java' | 'python' | 'javascript';

export interface AlgorithmStep {
  type: 'compare' | 'swap' | 'insert' | 'delete' | 'visit' | 'sorted' | 'found' | 'pivot' | 'merge' | 'highlight' | 'set';
  indices: number[];
  description: string;
  values?: number[];
  highlightLine?: number;
  index?: number;
}

export interface GraphStep {
  type: 'visit' | 'explore' | 'backtrack' | 'done' | 'edge' | 'update-dist';
  node?: number;
  edge?: [number, number];
  visited: Set<number>;
  distances?: Map<number, number>;
  path?: number[];
  description: string;
  highlightLine?: number;
}

export interface TreeStep {
  type: 'compare' | 'insert' | 'delete' | 'found' | 'visit' | 'rotate-left' | 'rotate-right' | 'done';
  nodeValue?: number;
  description: string;
  highlightLine?: number;
}

export interface GraphNode { id: number; x: number; y: number; label: string; }
export interface GraphEdge { from: number; to: number; weight?: number; directed?: boolean; }
export interface Graph { nodes: GraphNode[]; edges: GraphEdge[]; }

export interface TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
  height?: number;
}

export interface ComplexityInfo { best: string; average: string; worst: string; space: string; }
export interface CodeSnippets { cpp: string; java: string; python: string; javascript: string; }

export interface AlgorithmInfo {
  id: string;
  name: string;
  category: AlgorithmCategory;
  description: string;
  howItWorks: string;
  stepByStep: string[];
  complexity: ComplexityInfo;
  code: CodeSnippets;
  stable: boolean;
  inPlace: boolean;
  bestUseCase: string;
  difficulty: Difficulty;
  tags: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
  difficulty: Difficulty;
  topic: string;
}

export interface QuizState {
  currentIndex: number;
  answers: (number | null)[];
  score: number;
  completed: boolean;
}

export interface ProgressData {
  algorithmsViewed: string[];
  algorithmsCompleted: string[];
  quizScores: { category: string; score: number; total: number; date: string }[];
  topicsCompleted: string[];
}

export interface VisualizerState {
  array: number[];
  steps: AlgorithmStep[];
  currentStep: number;
  isPlaying: boolean;
  speed: number;
  isComplete: boolean;
}

export interface StackItem { value: number; id: number; }
export interface QueueItem { value: number; id: number; }
export interface LinkedListNodeData { value: number; id: number; }
export interface HashTableEntry { key: string; value: string; hash: number; }
export interface TrieNodeData { char: string; children: Record<string, TrieNodeData>; isEnd: boolean; }
export interface ComplexityRow {
  algorithm: string; best: string; average: string; worst: string;
  space: string; stable: boolean; inPlace: boolean; category: string;
}
