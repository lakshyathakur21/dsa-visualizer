import { describe, it, expect } from 'vitest';
import { bstInsert, bstSearch, bstDelete, bstTraverse, buildBST } from '../src/algorithms/tree';
import type { TreeStep } from '../src/types';

describe('BST Insert', () => {
  it('builds correct BST from array', () => {
    const root = buildBST([5, 3, 7, 1, 4]);
    expect(root?.value).toBe(5);
    expect(root?.left?.value).toBe(3);
    expect(root?.right?.value).toBe(7);
    expect(root?.left?.left?.value).toBe(1);
    expect(root?.left?.right?.value).toBe(4);
  });

  it('does not insert duplicates', () => {
    const steps: TreeStep[] = [];
    let root = bstInsert(null, 5, steps);
    root = bstInsert(root, 5, steps);
    expect(root.value).toBe(5);
    expect(root.left).toBeNull();
    expect(root.right).toBeNull();
  });
});

describe('BST Search', () => {
  it('finds existing value', () => {
    const root = buildBST([5, 3, 7]);
    const steps: TreeStep[] = [];
    expect(bstSearch(root, 3, steps)).toBe(true);
    expect(steps.some((s) => s.type === 'found')).toBe(true);
  });

  it('returns false for missing value', () => {
    const root = buildBST([5, 3, 7]);
    const steps: TreeStep[] = [];
    expect(bstSearch(root, 99, steps)).toBe(false);
  });
});

describe('BST Inorder Traversal', () => {
  it('returns sorted order', () => {
    const root = buildBST([5, 3, 7, 1, 4, 6, 8]);
    const steps: TreeStep[] = [];
    const result = bstTraverse(root, 'inorder', steps);
    expect(result).toEqual([1, 3, 4, 5, 6, 7, 8]);
  });
});
