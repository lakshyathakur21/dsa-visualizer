import type { AlgorithmInfo } from '@/types';

export const algorithms: AlgorithmInfo[] = [
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'sorting',
    description: 'Bubble Sort is the simplest sorting algorithm that works by repeatedly swapping adjacent elements if they are in the wrong order.',
    howItWorks: 'It iterates through the array multiple times. In each pass, it compares adjacent elements and swaps them if they are in the wrong order. After each full pass, the largest unsorted element "bubbles up" to its correct position.',
    stepByStep: [
      'Start from the beginning of the array.',
      'Compare adjacent elements and swap if out of order.',
      'Repeat for all pairs in the current unsorted portion.',
      'After each pass, the last element of the pass is in its final position.',
      'Continue until no swaps are needed.',
    ],
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    stable: true,
    inPlace: true,
    bestUseCase: 'Educational purposes; nearly sorted small arrays',
    difficulty: 'easy',
    tags: ['sorting', 'comparison', 'in-place', 'stable'],
    code: {
      javascript: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`,
      python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
      cpp: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n-1; i++)
        for (int j = 0; j < n-i-1; j++)
            if (arr[j] > arr[j+1])
                swap(arr[j], arr[j+1]);
}`,
      java: `void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n-1; i++)
        for (int j = 0; j < n-i-1; j++)
            if (arr[j] > arr[j+1]) {
                int temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
}`,
    },
  },
  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'sorting',
    description: 'Selection Sort divides the array into sorted and unsorted portions and repeatedly selects the minimum element from the unsorted portion.',
    howItWorks: 'The algorithm repeatedly finds the minimum element from the unsorted portion and places it at the beginning of the unsorted section, growing the sorted portion by one each iteration.',
    stepByStep: [
      'Set the first position as the current position.',
      'Find the minimum element in the unsorted portion.',
      'Swap it with the element at the current position.',
      'Move the boundary of the sorted portion one step right.',
      'Repeat until the array is sorted.',
    ],
    complexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    stable: false,
    inPlace: true,
    bestUseCase: 'Small arrays; when memory writes are costly',
    difficulty: 'easy',
    tags: ['sorting', 'comparison', 'in-place'],
    code: {
      javascript: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}`,
      python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
      cpp: `void selectionSort(int arr[], int n) {
    for (int i = 0; i < n-1; i++) {
        int min_idx = i;
        for (int j = i+1; j < n; j++)
            if (arr[j] < arr[min_idx])
                min_idx = j;
        swap(arr[min_idx], arr[i]);
    }
}`,
      java: `void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n-1; i++) {
        int min_idx = i;
        for (int j = i+1; j < n; j++)
            if (arr[j] < arr[min_idx])
                min_idx = j;
        int temp = arr[min_idx];
        arr[min_idx] = arr[i];
        arr[i] = temp;
    }
}`,
    },
  },
  {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'sorting',
    description: 'Insertion Sort builds the sorted array one element at a time by inserting each element into its correct position.',
    howItWorks: 'For each element, it finds the correct position in the already-sorted portion and inserts it there by shifting larger elements to the right.',
    stepByStep: [
      'Start with the second element as the key.',
      'Compare the key with elements to its left.',
      'Shift elements that are greater than the key to the right.',
      'Insert the key in the correct position.',
      'Move to the next element and repeat.',
    ],
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    stable: true,
    inPlace: true,
    bestUseCase: 'Small arrays; nearly sorted data; online sorting',
    difficulty: 'easy',
    tags: ['sorting', 'comparison', 'in-place', 'stable', 'online'],
    code: {
      javascript: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
      python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
      cpp: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j+1] = arr[j];
            j--;
        }
        arr[j+1] = key;
    }
}`,
      java: `void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j+1] = arr[j];
            j--;
        }
        arr[j+1] = key;
    }
}`,
    },
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'sorting',
    description: 'Merge Sort is a divide-and-conquer algorithm that splits the array in half, sorts each half, and merges them back together.',
    howItWorks: 'It recursively splits the array until each sub-array has one element, then merges them back in sorted order. The merge step compares elements from both halves and places them in the correct order.',
    stepByStep: [
      'Divide the array in half.',
      'Recursively sort each half.',
      'Merge the two sorted halves.',
      'During merge: compare elements from each half and pick the smaller one.',
      'Continue until both halves are exhausted.',
    ],
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
    stable: true,
    inPlace: false,
    bestUseCase: 'Large datasets; linked lists; when stability is required',
    difficulty: 'medium',
    tags: ['sorting', 'divide-and-conquer', 'stable', 'recursive'],
    code: {
      javascript: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}
function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}`,
      python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    return result + left[i:] + right[j:]`,
      cpp: `void merge(int arr[], int l, int m, int r) {
    vector<int> L(arr+l, arr+m+1), R(arr+m+1, arr+r+1);
    int i=0,j=0,k=l;
    while(i<L.size()&&j<R.size())
        arr[k++]=L[i]<=R[j]?L[i++]:R[j++];
    while(i<L.size()) arr[k++]=L[i++];
    while(j<R.size()) arr[k++]=R[j++];
}
void mergeSort(int arr[], int l, int r) {
    if(l<r){int m=(l+r)/2;mergeSort(arr,l,m);mergeSort(arr,m+1,r);merge(arr,l,m,r);}
}`,
      java: `void mergeSort(int[] arr, int l, int r) {
    if (l < r) {
        int m = (l + r) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`,
    },
  },
  {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'sorting',
    description: 'Quick Sort is a highly efficient divide-and-conquer algorithm that selects a pivot and partitions the array around it.',
    howItWorks: 'It selects a pivot element, rearranges elements so all smaller elements come before the pivot and all larger elements come after it. Then it recursively sorts the sub-arrays on each side.',
    stepByStep: [
      'Choose a pivot element (last element in this implementation).',
      'Partition: move elements smaller than pivot to the left, larger to the right.',
      'Place pivot in its correct sorted position.',
      'Recursively apply to left and right sub-arrays.',
      'Base case: sub-arrays of size 0 or 1 are already sorted.',
    ],
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
    stable: false,
    inPlace: true,
    bestUseCase: 'General-purpose sorting; cache-friendly; large datasets',
    difficulty: 'medium',
    tags: ['sorting', 'divide-and-conquer', 'in-place', 'recursive'],
    code: {
      javascript: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pivot = partition(arr, low, high);
    quickSort(arr, low, pivot - 1);
    quickSort(arr, pivot + 1, high);
  }
  return arr;
}
function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }
  }
  [arr[i+1], arr[high]] = [arr[high], arr[i+1]];
  return i + 1;
}`,
      python: `def quick_sort(arr, low=0, high=None):
    if high is None: high = len(arr) - 1
    if low < high:
        pivot = partition(arr, low, high)
        quick_sort(arr, low, pivot - 1)
        quick_sort(arr, pivot + 1, high)
    return arr

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i+1], arr[high] = arr[high], arr[i+1]
    return i + 1`,
      cpp: `int partition(int arr[], int low, int high) {
    int pivot = arr[high], i = low - 1;
    for (int j = low; j < high; j++)
        if (arr[j] <= pivot) swap(arr[++i], arr[j]);
    swap(arr[i+1], arr[high]);
    return i + 1;
}
void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
      java: `void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
    },
  },
  {
    id: 'heap-sort',
    name: 'Heap Sort',
    category: 'sorting',
    description: 'Heap Sort uses a binary heap data structure to sort elements. It builds a max-heap and repeatedly extracts the maximum.',
    howItWorks: 'First, it builds a max-heap from the array. Then it repeatedly extracts the maximum element (root) and places it at the end of the array, reducing the heap size by one each time.',
    stepByStep: [
      'Build a max-heap from the input array.',
      'Swap the root (maximum) with the last element.',
      'Reduce heap size by 1.',
      'Heapify the root to maintain max-heap property.',
      'Repeat steps 2-4 until heap size is 1.',
    ],
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
    stable: false,
    inPlace: true,
    bestUseCase: 'Guaranteed O(n log n); priority queues; embedded systems',
    difficulty: 'hard',
    tags: ['sorting', 'heap', 'in-place', 'comparison'],
    code: {
      javascript: `function heapSort(arr) {
  const n = arr.length;
  for (let i = Math.floor(n/2)-1; i >= 0; i--) heapify(arr, n, i);
  for (let i = n-1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }
  return arr;
}
function heapify(arr, n, i) {
  let largest = i, l = 2*i+1, r = 2*i+2;
  if (l < n && arr[l] > arr[largest]) largest = l;
  if (r < n && arr[r] > arr[largest]) largest = r;
  if (largest !== i) { [arr[i], arr[largest]] = [arr[largest], arr[i]]; heapify(arr, n, largest); }
}`,
      python: `def heap_sort(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)
    return arr

def heapify(arr, n, i):
    largest, l, r = i, 2*i+1, 2*i+2
    if l < n and arr[l] > arr[largest]: largest = l
    if r < n and arr[r] > arr[largest]: largest = r
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)`,
      cpp: `void heapify(int arr[], int n, int i) {
    int largest=i, l=2*i+1, r=2*i+2;
    if(l<n && arr[l]>arr[largest]) largest=l;
    if(r<n && arr[r]>arr[largest]) largest=r;
    if(largest!=i){swap(arr[i],arr[largest]);heapify(arr,n,largest);}
}
void heapSort(int arr[], int n) {
    for(int i=n/2-1;i>=0;i--) heapify(arr,n,i);
    for(int i=n-1;i>0;i--){swap(arr[0],arr[i]);heapify(arr,i,0);}
}`,
      java: `void heapSort(int[] arr) {
    int n = arr.length;
    for (int i = n/2-1; i >= 0; i--) heapify(arr, n, i);
    for (int i = n-1; i > 0; i--) {
        int temp = arr[0]; arr[0] = arr[i]; arr[i] = temp;
        heapify(arr, i, 0);
    }
}`,
    },
  },
  {
    id: 'linear-search',
    name: 'Linear Search',
    category: 'searching',
    description: 'Linear Search sequentially checks each element until the target is found or the list ends.',
    howItWorks: 'It starts from the first element and checks each element one by one until it finds the target or reaches the end of the array.',
    stepByStep: [
      'Start at index 0.',
      'Compare current element with target.',
      'If match found, return the index.',
      'Otherwise, move to the next element.',
      'If end of array reached, target is not present.',
    ],
    complexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
    stable: true,
    inPlace: true,
    bestUseCase: 'Unsorted arrays; small datasets',
    difficulty: 'easy',
    tags: ['searching', 'sequential', 'unsorted'],
    code: {
      javascript: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}`,
      python: `def linear_search(arr, target):
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1`,
      cpp: `int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++)
        if (arr[i] == target) return i;
    return -1;
}`,
      java: `int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++)
        if (arr[i] == target) return i;
    return -1;
}`,
    },
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'searching',
    description: 'Binary Search efficiently finds an element in a sorted array by repeatedly halving the search space.',
    howItWorks: 'It compares the target with the middle element. If they match, done. If target is smaller, search the left half. If larger, search the right half. Repeat until found or range is empty.',
    stepByStep: [
      'Ensure the array is sorted.',
      'Set left = 0, right = n-1.',
      'Calculate mid = (left + right) / 2.',
      'If arr[mid] == target, found!',
      'If target < arr[mid], search left half (right = mid - 1).',
      'If target > arr[mid], search right half (left = mid + 1).',
      'Repeat until left > right.',
    ],
    complexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)', space: 'O(1)' },
    stable: true,
    inPlace: true,
    bestUseCase: 'Sorted arrays; large datasets',
    difficulty: 'easy',
    tags: ['searching', 'divide-and-conquer', 'sorted'],
    code: {
      javascript: `function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
      python: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target: return mid
        elif arr[mid] < target: left = mid + 1
        else: right = mid - 1
    return -1`,
      cpp: `int binarySearch(int arr[], int n, int target) {
    int left=0, right=n-1;
    while(left<=right){
        int mid=(left+right)/2;
        if(arr[mid]==target) return mid;
        else if(arr[mid]<target) left=mid+1;
        else right=mid-1;
    }
    return -1;
}`,
      java: `int binarySearch(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    while (left <= right) {
        int mid = (left + right) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
    },
  },
  {
    id: 'bfs',
    name: 'Breadth-First Search',
    category: 'graph',
    description: 'BFS explores a graph level by level, visiting all neighbors of a node before moving to the next level.',
    howItWorks: 'Starting from a source node, BFS uses a queue to visit nodes. It marks each node as visited when enqueued and explores all its neighbors before moving to nodes farther away.',
    stepByStep: [
      'Initialize: enqueue the start node and mark it visited.',
      'Dequeue a node and process it.',
      'Enqueue all unvisited neighbors and mark them visited.',
      'Repeat until queue is empty.',
    ],
    complexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
    stable: true,
    inPlace: false,
    bestUseCase: 'Shortest path in unweighted graphs; level-order traversal',
    difficulty: 'medium',
    tags: ['graph', 'traversal', 'queue', 'shortest-path'],
    code: {
      javascript: `function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const order = [];
  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return order;
}`,
      python: `from collections import deque
def bfs(graph, start):
    visited, queue, order = {start}, deque([start]), []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return order`,
      cpp: `vector<int> bfs(vector<vector<int>>& adj, int start) {
    vector<bool> visited(adj.size(), false);
    queue<int> q;
    vector<int> order;
    visited[start] = true; q.push(start);
    while(!q.empty()) {
        int node = q.front(); q.pop(); order.push_back(node);
        for(int n : adj[node]) if(!visited[n]) {visited[n]=true;q.push(n);}
    }
    return order;
}`,
      java: `List<Integer> bfs(List<List<Integer>> adj, int start) {
    boolean[] visited = new boolean[adj.size()];
    Queue<Integer> queue = new LinkedList<>();
    List<Integer> order = new ArrayList<>();
    visited[start] = true; queue.add(start);
    while (!queue.isEmpty()) {
        int node = queue.poll(); order.add(node);
        for (int n : adj.get(node)) if (!visited[n]) { visited[n]=true; queue.add(n); }
    }
    return order;
}`,
    },
  },
  {
    id: 'dfs',
    name: 'Depth-First Search',
    category: 'graph',
    description: 'DFS explores a graph by going as deep as possible along each branch before backtracking.',
    howItWorks: 'Starting from a source, DFS recursively explores each neighbor deeply before backtracking. It uses a stack (implicit via recursion or explicit) to track the path.',
    stepByStep: [
      'Mark the current node as visited.',
      'Recursively visit all unvisited neighbors.',
      'If all neighbors are visited, backtrack.',
      'Continue until all reachable nodes are visited.',
    ],
    complexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
    stable: true,
    inPlace: false,
    bestUseCase: 'Cycle detection; topological sort; maze solving',
    difficulty: 'medium',
    tags: ['graph', 'traversal', 'stack', 'recursive'],
    code: {
      javascript: `function dfs(graph, start, visited = new Set()) {
  visited.add(start);
  const order = [start];
  for (const neighbor of graph[start] || []) {
    if (!visited.has(neighbor)) {
      order.push(...dfs(graph, neighbor, visited));
    }
  }
  return order;
}`,
      python: `def dfs(graph, start, visited=None):
    if visited is None: visited = set()
    visited.add(start)
    order = [start]
    for neighbor in graph.get(start, []):
        if neighbor not in visited:
            order.extend(dfs(graph, neighbor, visited))
    return order`,
      cpp: `void dfs(vector<vector<int>>& adj, int node, vector<bool>& visited) {
    visited[node] = true;
    cout << node << " ";
    for (int n : adj[node]) if (!visited[n]) dfs(adj, n, visited);
}`,
      java: `void dfs(List<List<Integer>> adj, int node, boolean[] visited) {
    visited[node] = true;
    System.out.print(node + " ");
    for (int n : adj.get(node)) if (!visited[n]) dfs(adj, n, visited);
}`,
    },
  },
  {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    category: 'graph',
    description: "Dijkstra's algorithm finds the shortest path from a source node to all other nodes in a weighted graph.",
    howItWorks: 'It maintains a set of unvisited nodes and a distance array. At each step, it picks the unvisited node with the smallest distance, marks it as visited, and updates the distances of its neighbors.',
    stepByStep: [
      'Set distance to source = 0, all others = infinity.',
      'Pick the unvisited node with minimum distance.',
      'For each neighbor, calculate the new distance via this node.',
      'If new distance is smaller, update it.',
      'Mark the current node as visited.',
      'Repeat until all nodes are visited.',
    ],
    complexity: { best: 'O(V²)', average: 'O((V+E) log V)', worst: 'O(V²)', space: 'O(V)' },
    stable: true,
    inPlace: false,
    bestUseCase: 'GPS navigation; network routing; shortest paths in weighted graphs',
    difficulty: 'hard',
    tags: ['graph', 'shortest-path', 'greedy', 'weighted'],
    code: {
      javascript: `function dijkstra(graph, start) {
  const dist = {};
  const visited = new Set();
  for (const node in graph) dist[node] = Infinity;
  dist[start] = 0;
  while (true) {
    let u = null;
    for (const node in dist)
      if (!visited.has(node) && (u === null || dist[node] < dist[u])) u = node;
    if (u === null || dist[u] === Infinity) break;
    visited.add(u);
    for (const [v, w] of graph[u]) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }
  return dist;
}`,
      python: `import heapq
def dijkstra(graph, start):
    dist = {node: float('inf') for node in graph}
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in graph[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
      cpp: `vector<int> dijkstra(vector<vector<pair<int,int>>>& adj, int src) {
    vector<int> dist(adj.size(), INT_MAX);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[src] = 0; pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u])
            if (dist[u]+w < dist[v]) { dist[v]=dist[u]+w; pq.push({dist[v],v}); }
    }
    return dist;
}`,
      java: `int[] dijkstra(List<int[]>[] graph, int src) {
    int[] dist = new int[graph.length];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    pq.offer(new int[]{0, src});
    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int d = curr[0], u = curr[1];
        if (d > dist[u]) continue;
        for (int[] e : graph[u]) if (dist[u]+e[1] < dist[e[0]]) { dist[e[0]]=dist[u]+e[1]; pq.offer(new int[]{dist[e[0]],e[0]}); }
    }
    return dist;
}`,
    },
  },
];

export const algorithmMap = new Map(algorithms.map((a) => [a.id, a]));

export function getAlgorithmsByCategory(category: string): AlgorithmInfo[] {
  return algorithms.filter((a) => a.category === category);
}

export function searchAlgorithms(query: string): AlgorithmInfo[] {
  const q = query.toLowerCase();
  return algorithms.filter(
    (a) =>
      a.name.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.tags.some((t) => t.includes(q)) ||
      a.complexity.best.toLowerCase().includes(q) ||
      a.complexity.worst.toLowerCase().includes(q)
  );
}
