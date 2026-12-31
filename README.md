# 🧠 DSA Visualizer

> **Visualize. Understand. Master DSA.**

A complete, production-quality web application for learning Data Structures and Algorithms through interactive visualizations, step-by-step execution, code snippets in multiple languages, and quizzes.

---

## ✨ Features

- 🎯 **Interactive Visualizations** — Watch algorithms execute step by step with smooth animations
- ⏯️ **Playback Controls** — Play, pause, step forward/backward, reset
- 💻 **Multi-language Code** — View implementations in JavaScript, Python, C++, and Java
- 📊 **Complexity Analysis** — Big O time & space complexity charts and comparison tables
- 🧩 **50+ Quiz Questions** — Test your knowledge across all topics
- 🌙 **Dark/Light Mode** — Beautiful in both themes
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop
- 🔍 **Global Search** — Search algorithms by name, complexity, or tag
- 📈 **Progress Tracking** — localStorage-based progress without any account

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/lakshyathakur21/dsa-visualizer.git
cd dsa-visualizer

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 15** | React framework with App Router |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Smooth animations |
| **Recharts** | Complexity charts |
| **Lucide React** | Icons |
| **next-themes** | Dark/light mode |
| **Radix UI** | Accessible primitives |

---

## 📁 Project Structure

```
src/
├── algorithms/
│   ├── sorting/     # Bubble, Selection, Insertion, Merge, Quick, Heap
│   ├── searching/   # Linear, Binary
│   ├── graph/       # BFS, DFS, Dijkstra, Prim, Kruskal, Topological Sort
│   └── tree/        # BST, AVL, Heap operations
├── app/
│   ├── page.tsx              # Home page
│   ├── algorithms/           # Algorithm catalog
│   ├── data-structures/      # DS catalog
│   ├── visualizer/           # Main visualizer workspace
│   ├── quiz/                 # Interactive quiz
│   ├── complexity/           # Complexity comparison
│   └── about/                # About page
├── components/
│   ├── layout/     # Navbar, Footer, ThemeProvider
│   ├── visualizer/ # VisualizerWorkspace, ArrayVisualizer, Controls
│   ├── code-editor/# CodePanel
│   └── quiz/       # Quiz components
├── data/
│   ├── algorithms.ts      # Algorithm metadata + code snippets
│   ├── questions.ts       # 50+ quiz questions
│   └── complexityData.ts  # Complexity comparison table data
├── hooks/
│   ├── useAnimationEngine.ts  # Core animation state machine
│   ├── useLocalStorage.ts     # localStorage hook
│   └── useProgress.ts         # Progress tracking
├── lib/
│   └── utils.ts           # cn(), generateRandomArray(), etc.
└── types/
    └── index.ts           # All TypeScript interfaces
```

---

## 🧮 Algorithms Supported

### Sorting
| Algorithm | Best | Average | Worst | Space |
|-----------|------|---------|-------|-------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) |

### Searching
| Algorithm | Best | Average | Worst |
|-----------|------|---------|-------|
| Linear Search | O(1) | O(n) | O(n) |
| Binary Search | O(1) | O(log n) | O(log n) |

### Graph
- BFS, DFS, Dijkstra's Shortest Path, Prim's MST, Kruskal's MST, Topological Sort

### Tree
- BST Insert/Delete/Search, AVL Rotations (LL, RR, LR, RL), Traversals

---

## 📊 Data Structures

Array, Stack, Queue, Linked List (Singly/Doubly), Hash Table, Binary Search Tree, AVL Tree, Min/Max Heap

---

## 🧪 Testing

```bash
npm run test
```

---

## 🏗️ Building for Production

```bash
npm run build
npm start
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-algorithm`
3. Commit your changes: `git commit -m 'Add topological sort visualization'`
4. Push and open a Pull Request

---

## 📝 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🔮 Future Improvements

- [ ] Graph editor with drag-and-drop node placement
- [ ] Tree visualizer with animated rotations
- [ ] Stack/Queue/Linked List visualizers
- [ ] Monaco Editor with line highlighting
- [ ] More graph algorithms (Bellman-Ford, Floyd-Warshall)
- [ ] Interview mode
- [ ] Algorithm comparison side-by-side
- [ ] Export visualization as GIF
