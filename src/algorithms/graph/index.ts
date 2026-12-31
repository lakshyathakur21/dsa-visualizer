import type { Graph, GraphStep } from '@/types';

function getNeighbors(graph: Graph, nodeId: number): number[] {
  return graph.edges
    .filter((e) => e.from === nodeId || (!e.directed && e.to === nodeId))
    .map((e) => (e.from === nodeId ? e.to : e.from));
}

export function bfsSteps(graph: Graph, startId: number): GraphStep[] {
  const steps: GraphStep[] = [];
  const visited = new Set<number>();
  const queue: number[] = [startId];
  visited.add(startId);
  steps.push({ type: 'visit', node: startId, visited: new Set(visited), description: `BFS starts from node ${startId}`, highlightLine: 1 });
  while (queue.length > 0) {
    const node = queue.shift()!;
    steps.push({ type: 'explore', node, visited: new Set(visited), description: `Processing node ${node} from queue`, highlightLine: 4 });
    for (const neighbor of getNeighbors(graph, node)) {
      steps.push({ type: 'edge', edge: [node, neighbor], visited: new Set(visited), description: `Checking edge ${node} → ${neighbor}`, highlightLine: 5 });
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
        steps.push({ type: 'visit', node: neighbor, visited: new Set(visited), description: `Enqueued and visited node ${neighbor}`, highlightLine: 6 });
      }
    }
  }
  steps.push({ type: 'done', visited: new Set(visited), description: `BFS complete. Order: ${Array.from(visited).join(' → ')}`, path: Array.from(visited) });
  return steps;
}

export function dfsSteps(graph: Graph, startId: number): GraphStep[] {
  const steps: GraphStep[] = [];
  const visited = new Set<number>();
  function dfs(node: number) {
    visited.add(node);
    steps.push({ type: 'visit', node, visited: new Set(visited), description: `Visiting node ${node}`, highlightLine: 2 });
    for (const neighbor of getNeighbors(graph, node)) {
      steps.push({ type: 'edge', edge: [node, neighbor], visited: new Set(visited), description: `Exploring edge ${node} → ${neighbor}`, highlightLine: 4 });
      if (!visited.has(neighbor)) {
        dfs(neighbor);
      } else {
        steps.push({ type: 'backtrack', node, visited: new Set(visited), description: `Node ${neighbor} already visited, backtrack`, highlightLine: 5 });
      }
    }
  }
  dfs(startId);
  steps.push({ type: 'done', visited: new Set(visited), description: `DFS complete. Order: ${Array.from(visited).join(' → ')}`, path: Array.from(visited) });
  return steps;
}

export function dijkstraSteps(graph: Graph, startId: number): GraphStep[] {
  const steps: GraphStep[] = [];
  const dist = new Map<number, number>();
  const visited = new Set<number>();
  for (const node of graph.nodes) dist.set(node.id, node.id === startId ? 0 : Infinity);
  steps.push({ type: 'visit', node: startId, visited: new Set(visited), distances: new Map(dist), description: `Init distances: ${startId}=0, others=∞`, highlightLine: 1 });
  while (true) {
    let u = -1, minD = Infinity;
    for (const [id, d] of dist.entries()) {
      if (!visited.has(id) && d < minD) { minD = d; u = id; }
    }
    if (u === -1) break;
    visited.add(u);
    steps.push({ type: 'explore', node: u, visited: new Set(visited), distances: new Map(dist), description: `Processing nearest unvisited node ${u} (dist=${minD})`, highlightLine: 4 });
    for (const edge of graph.edges.filter((e) => e.from === u || (!e.directed && e.to === u))) {
      const v = edge.from === u ? edge.to : edge.from;
      const w = edge.weight ?? 1;
      const newDist = (dist.get(u) ?? Infinity) + w;
      steps.push({ type: 'edge', edge: [u, v], visited: new Set(visited), distances: new Map(dist), description: `Edge ${u}→${v} weight=${w}, trying dist=${newDist}`, highlightLine: 5 });
      if (!visited.has(v) && newDist < (dist.get(v) ?? Infinity)) {
        dist.set(v, newDist);
        steps.push({ type: 'update-dist', node: v, visited: new Set(visited), distances: new Map(dist), description: `Updated dist[${v}] = ${newDist}`, highlightLine: 6 });
      }
    }
  }
  steps.push({ type: 'done', visited: new Set(visited), distances: new Map(dist), description: 'Dijkstra complete', path: Array.from(visited) });
  return steps;
}

export function topologicalSortSteps(graph: Graph): GraphStep[] {
  const steps: GraphStep[] = [];
  const visited = new Set<number>();
  const stack: number[] = [];
  function dfs(node: number) {
    visited.add(node);
    steps.push({ type: 'visit', node, visited: new Set(visited), description: `Visiting node ${node}` });
    const neighbors = graph.edges.filter((e) => e.from === node).map((e) => e.to);
    for (const n of neighbors) {
      if (!visited.has(n)) dfs(n);
    }
    stack.push(node);
    steps.push({ type: 'backtrack', node, visited: new Set(visited), description: `Finished node ${node}, pushing to stack` });
  }
  for (const node of graph.nodes) {
    if (!visited.has(node.id)) dfs(node.id);
  }
  const order = [...stack].reverse();
  steps.push({ type: 'done', visited: new Set(visited), description: `Topological order: ${order.join(' → ')}`, path: order });
  return steps;
}

export function primSteps(graph: Graph): GraphStep[] {
  const steps: GraphStep[] = [];
  if (graph.nodes.length === 0) return steps;
  const visited = new Set<number>();
  visited.add(graph.nodes[0].id);
  steps.push({ type: 'visit', node: graph.nodes[0].id, visited: new Set(visited), description: `Start Prim from node ${graph.nodes[0].id}` });
  while (visited.size < graph.nodes.length) {
    let minW = Infinity, minEdge: [number, number] | null = null;
    for (const edge of graph.edges) {
      const { from, to, weight = 1 } = edge;
      if ((visited.has(from) && !visited.has(to)) || (!visited.has(from) && visited.has(to))) {
        steps.push({ type: 'edge', edge: [from, to], visited: new Set(visited), description: `Considering edge ${from}-${to} (w=${weight})` });
        if (weight < minW) { minW = weight; minEdge = [from, to]; }
      }
    }
    if (!minEdge) break;
    const [f, t] = minEdge;
    const newNode = visited.has(f) ? t : f;
    visited.add(newNode);
    steps.push({ type: 'visit', node: newNode, visited: new Set(visited), description: `Added edge ${f}-${t} (w=${minW}) to MST` });
  }
  steps.push({ type: 'done', visited: new Set(visited), description: `Prim MST complete`, path: Array.from(visited) });
  return steps;
}

export function kruskalSteps(graph: Graph): GraphStep[] {
  const steps: GraphStep[] = [];
  const parent = new Map<number, number>();
  const rank = new Map<number, number>();
  for (const node of graph.nodes) { parent.set(node.id, node.id); rank.set(node.id, 0); }
  function find(x: number): number {
    if (parent.get(x) !== x) parent.set(x, find(parent.get(x)!));
    return parent.get(x)!;
  }
  function union(x: number, y: number): boolean {
    const rx = find(x), ry = find(y);
    if (rx === ry) return false;
    if ((rank.get(rx) ?? 0) < (rank.get(ry) ?? 0)) parent.set(rx, ry);
    else if ((rank.get(rx) ?? 0) > (rank.get(ry) ?? 0)) parent.set(ry, rx);
    else { parent.set(ry, rx); rank.set(rx, (rank.get(rx) ?? 0) + 1); }
    return true;
  }
  const sortedEdges = [...graph.edges].sort((a, b) => (a.weight ?? 1) - (b.weight ?? 1));
  const visited = new Set<number>();
  for (const edge of sortedEdges) {
    const { from, to, weight = 1 } = edge;
    steps.push({ type: 'edge', edge: [from, to], visited: new Set(visited), description: `Considering edge ${from}-${to} (w=${weight})` });
    if (union(from, to)) {
      visited.add(from); visited.add(to);
      steps.push({ type: 'visit', node: to, visited: new Set(visited), description: `Added edge ${from}-${to} to MST` });
    } else {
      steps.push({ type: 'backtrack', node: to, visited: new Set(visited), description: `Skipping: would create cycle` });
    }
  }
  steps.push({ type: 'done', visited: new Set(visited), description: 'Kruskal MST complete', path: Array.from(visited) });
  return steps;
}
