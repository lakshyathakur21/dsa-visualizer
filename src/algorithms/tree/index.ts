import type { TreeNode, TreeStep } from '@/types';

export function bstInsert(root: TreeNode | null, value: number, steps: TreeStep[]): TreeNode {
  if (!root) {
    steps.push({ type: 'insert', nodeValue: value, description: `Inserted ${value} as new node` });
    return { value, left: null, right: null };
  }
  steps.push({ type: 'compare', nodeValue: root.value, description: `Comparing ${value} with ${root.value}` });
  if (value < root.value) {
    steps.push({ type: 'visit', nodeValue: root.value, description: `${value} < ${root.value}, go left` });
    return { ...root, left: bstInsert(root.left, value, steps) };
  } else if (value > root.value) {
    steps.push({ type: 'visit', nodeValue: root.value, description: `${value} > ${root.value}, go right` });
    return { ...root, right: bstInsert(root.right, value, steps) };
  }
  steps.push({ type: 'found', nodeValue: value, description: `${value} already exists in BST` });
  return root;
}

export function bstSearch(root: TreeNode | null, value: number, steps: TreeStep[]): boolean {
  if (!root) {
    steps.push({ type: 'done', description: `${value} not found` });
    return false;
  }
  steps.push({ type: 'compare', nodeValue: root.value, description: `Comparing ${value} with ${root.value}` });
  if (value === root.value) {
    steps.push({ type: 'found', nodeValue: value, description: `Found ${value}!` });
    return true;
  }
  return value < root.value
    ? bstSearch(root.left, value, steps)
    : bstSearch(root.right, value, steps);
}

function minValueNode(node: TreeNode): TreeNode {
  let current = node;
  while (current.left) current = current.left;
  return current;
}

export function bstDelete(root: TreeNode | null, value: number, steps: TreeStep[]): TreeNode | null {
  if (!root) return null;
  steps.push({ type: 'compare', nodeValue: root.value, description: `Searching for ${value} at node ${root.value}` });
  if (value < root.value) {
    return { ...root, left: bstDelete(root.left, value, steps) };
  } else if (value > root.value) {
    return { ...root, right: bstDelete(root.right, value, steps) };
  }
  steps.push({ type: 'delete', nodeValue: value, description: `Deleting node ${value}` });
  if (!root.left) return root.right;
  if (!root.right) return root.left;
  const successor = minValueNode(root.right);
  steps.push({ type: 'visit', nodeValue: successor.value, description: `Using inorder successor ${successor.value}` });
  return { ...root, value: successor.value, right: bstDelete(root.right, successor.value, steps) };
}

export function bstTraverse(root: TreeNode | null, order: 'inorder' | 'preorder' | 'postorder', steps: TreeStep[]): number[] {
  const result: number[] = [];
  function inorder(n: TreeNode | null) {
    if (!n) return;
    if (order === 'preorder') { steps.push({ type: 'visit', nodeValue: n.value, description: `Visit ${n.value} (preorder)` }); result.push(n.value); }
    inorder(n.left);
    if (order === 'inorder') { steps.push({ type: 'visit', nodeValue: n.value, description: `Visit ${n.value} (inorder)` }); result.push(n.value); }
    inorder(n.right);
    if (order === 'postorder') { steps.push({ type: 'visit', nodeValue: n.value, description: `Visit ${n.value} (postorder)` }); result.push(n.value); }
  }
  inorder(root);
  return result;
}

export function levelOrder(root: TreeNode | null, steps: TreeStep[]): number[][] {
  if (!root) return [];
  const result: number[][] = [];
  const queue: TreeNode[] = [root];
  while (queue.length) {
    const level: number[] = [];
    const size = queue.length;
    for (let i = 0; i < size; i++) {
      const node = queue.shift()!;
      steps.push({ type: 'visit', nodeValue: node.value, description: `Level-order visit ${node.value}` });
      level.push(node.value);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}

// ---- AVL ----
function height(node: TreeNode | null): number { return node?.height ?? 0; }
function getBalance(node: TreeNode): number { return height(node.left) - height(node.right); }
function updH(node: TreeNode): TreeNode { return { ...node, height: 1 + Math.max(height(node.left), height(node.right)) }; }

function rotRight(y: TreeNode, steps: TreeStep[]): TreeNode {
  const x = y.left!;
  steps.push({ type: 'rotate-right', nodeValue: y.value, description: `Right rotation at ${y.value}` });
  const newY = updH({ ...y, left: x.right });
  return updH({ ...x, right: newY });
}
function rotLeft(x: TreeNode, steps: TreeStep[]): TreeNode {
  const y = x.right!;
  steps.push({ type: 'rotate-left', nodeValue: x.value, description: `Left rotation at ${x.value}` });
  const newX = updH({ ...x, right: y.left });
  return updH({ ...y, left: newX });
}

export function avlInsert(node: TreeNode | null, value: number, steps: TreeStep[]): TreeNode {
  if (!node) { steps.push({ type: 'insert', nodeValue: value, description: `Inserted ${value}` }); return { value, left: null, right: null, height: 1 }; }
  steps.push({ type: 'compare', nodeValue: node.value, description: `Comparing ${value} with ${node.value}` });
  let n: TreeNode;
  if (value < node.value) n = { ...node, left: avlInsert(node.left, value, steps) };
  else if (value > node.value) n = { ...node, right: avlInsert(node.right, value, steps) };
  else return node;
  n = updH(n);
  const bal = getBalance(n);
  if (bal > 1 && value < (n.left?.value ?? 0)) { steps.push({ type: 'rotate-right', nodeValue: n.value, description: `LL case at ${n.value}` }); return rotRight(n, steps); }
  if (bal < -1 && value > (n.right?.value ?? 0)) { steps.push({ type: 'rotate-left', nodeValue: n.value, description: `RR case at ${n.value}` }); return rotLeft(n, steps); }
  if (bal > 1 && value > (n.left?.value ?? 0)) {
    steps.push({ type: 'rotate-left', nodeValue: n.left!.value, description: `LR case: left rotate ${n.left!.value}` });
    n = { ...n, left: rotLeft(n.left!, steps) };
    return rotRight(n, steps);
  }
  if (bal < -1 && value < (n.right?.value ?? 0)) {
    steps.push({ type: 'rotate-right', nodeValue: n.right!.value, description: `RL case: right rotate ${n.right!.value}` });
    n = { ...n, right: rotRight(n.right!, steps) };
    return rotLeft(n, steps);
  }
  return n;
}

export function buildBST(values: number[]): TreeNode | null {
  let root: TreeNode | null = null;
  const steps: TreeStep[] = [];
  for (const v of values) root = bstInsert(root, v, steps);
  return root;
}

export function buildAVL(values: number[]): TreeNode | null {
  let root: TreeNode | null = null;
  const steps: TreeStep[] = [];
  for (const v of values) root = avlInsert(root, v, steps);
  return root;
}
