'use client';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Layers, GitBranch, Hash, TreePine, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const dsCategories = [
  {
    id: 'array', name: 'Array', icon: Layers,
    desc: 'A contiguous block of memory storing elements of the same type. Supports O(1) random access.',
    ops: ['Access', 'Search', 'Insert', 'Delete'],
    complexity: { access: 'O(1)', search: 'O(n)', insert: 'O(n)', delete: 'O(n)' },
    href: '/visualizer?ds=array',
    color: 'blue',
  },
  {
    id: 'stack', name: 'Stack', icon: Layers,
    desc: 'LIFO data structure. Push and pop operations at the top.',
    ops: ['Push', 'Pop', 'Peek', 'isEmpty'],
    complexity: { push: 'O(1)', pop: 'O(1)', peek: 'O(1)', search: 'O(n)' },
    href: '/visualizer?ds=stack',
    color: 'green',
  },
  {
    id: 'queue', name: 'Queue', icon: Layers,
    desc: 'FIFO data structure. Enqueue at rear, dequeue from front.',
    ops: ['Enqueue', 'Dequeue', 'Front', 'Rear'],
    complexity: { enqueue: 'O(1)', dequeue: 'O(1)', front: 'O(1)', search: 'O(n)' },
    href: '/visualizer?ds=queue',
    color: 'yellow',
  },
  {
    id: 'linked-list', name: 'Linked List', icon: GitBranch,
    desc: 'Nodes linked via pointers. Dynamic size, O(1) insert at head.',
    ops: ['Insert', 'Delete', 'Search', 'Reverse'],
    complexity: { access: 'O(n)', search: 'O(n)', insert: 'O(1)', delete: 'O(1)' },
    href: '/visualizer?ds=linked-list',
    color: 'purple',
  },
  {
    id: 'hash-table', name: 'Hash Table', icon: Hash,
    desc: 'Key-value store with O(1) average access via hash function.',
    ops: ['Insert', 'Delete', 'Search', 'Hash'],
    complexity: { access: 'O(1)', search: 'O(1)', insert: 'O(1)', delete: 'O(1)' },
    href: '/visualizer?ds=hash-table',
    color: 'orange',
  },
  {
    id: 'bst', name: 'Binary Search Tree', icon: TreePine,
    desc: 'Binary tree with BST property: left < root < right.',
    ops: ['Insert', 'Delete', 'Search', 'Traverse'],
    complexity: { search: 'O(log n)', insert: 'O(log n)', delete: 'O(log n)', space: 'O(n)' },
    href: '/visualizer?ds=bst',
    color: 'teal',
  },
  {
    id: 'avl', name: 'AVL Tree', icon: TreePine,
    desc: 'Self-balancing BST with balance factor in [-1, 0, 1].',
    ops: ['Insert', 'Delete', 'Rotate LL', 'Rotate RR'],
    complexity: { search: 'O(log n)', insert: 'O(log n)', delete: 'O(log n)', space: 'O(n)' },
    href: '/visualizer?ds=avl',
    color: 'indigo',
  },
  {
    id: 'heap', name: 'Min/Max Heap', icon: TreePine,
    desc: 'Complete binary tree satisfying heap property.',
    ops: ['Insert', 'Extract-Min', 'Peek', 'Heapify'],
    complexity: { insert: 'O(log n)', extract: 'O(log n)', peek: 'O(1)', build: 'O(n)' },
    href: '/visualizer?ds=heap',
    color: 'pink',
  },
];

const colorMap: Record<string, string> = {
  blue: 'border-blue-500 bg-blue-500/5 hover:bg-blue-500/10',
  green: 'border-green-500 bg-green-500/5 hover:bg-green-500/10',
  yellow: 'border-yellow-500 bg-yellow-500/5 hover:bg-yellow-500/10',
  purple: 'border-purple-500 bg-purple-500/5 hover:bg-purple-500/10',
  orange: 'border-orange-500 bg-orange-500/5 hover:bg-orange-500/10',
  teal: 'border-teal-500 bg-teal-500/5 hover:bg-teal-500/10',
  indigo: 'border-indigo-500 bg-indigo-500/5 hover:bg-indigo-500/10',
  pink: 'border-pink-500 bg-pink-500/5 hover:bg-pink-500/10',
};

const iconColorMap: Record<string, string> = {
  blue: 'text-blue-500', green: 'text-green-500', yellow: 'text-yellow-500',
  purple: 'text-purple-500', orange: 'text-orange-500', teal: 'text-teal-500',
  indigo: 'text-indigo-500', pink: 'text-pink-500',
};

export default function DataStructuresPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <h1 className="text-4xl font-bold mb-2">Data Structures</h1>
        <p className="text-muted-foreground">Interactive visualizations of fundamental data structures with operations and complexity analysis.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {dsCategories.map((ds, i) => (
          <motion.div
            key={ds.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Link
              href={ds.href}
              className={cn(
                'flex flex-col h-full rounded-xl border-2 p-5 transition-all group',
                colorMap[ds.color]
              )}
            >
              <ds.icon className={cn('h-7 w-7 mb-3', iconColorMap[ds.color])} />
              <h3 className="font-bold text-lg mb-2 group-hover:opacity-80 transition-opacity">{ds.name}</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-1">{ds.desc}</p>
              <div className="flex flex-wrap gap-1 mb-4">
                {ds.ops.map((op) => (
                  <span key={op} className="text-xs px-2 py-0.5 rounded-full bg-background border border-border">{op}</span>
                ))}
              </div>
              <div className="flex items-center gap-1 text-sm font-medium opacity-70 group-hover:opacity-100 transition-opacity">
                Visualize <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
