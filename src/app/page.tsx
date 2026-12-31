'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Play, BarChart2, Code, Zap, BookOpen, Trophy, Layers, GitBranch, Binary, Hash, Network, TreePine } from 'lucide-react';

const features = [
  { icon: Play, title: 'Interactive Visualization', desc: 'Watch algorithms execute step by step with smooth animations.', color: 'text-blue-500' },
  { icon: Zap, title: 'Step-by-Step Execution', desc: 'Go forward and backward through each algorithm step.', color: 'text-yellow-500' },
  { icon: Code, title: 'Code + Visualization', desc: 'See the implementation in C++, Java, Python, and JavaScript.', color: 'text-green-500' },
  { icon: BarChart2, title: 'Complexity Analysis', desc: 'Understand Big O time and space complexity with visual charts.', color: 'text-purple-500' },
  { icon: Trophy, title: 'DSA Quizzes', desc: 'Test your knowledge with 50+ curated questions across topics.', color: 'text-orange-500' },
  { icon: BookOpen, title: 'Beginner Friendly', desc: 'Clear explanations and examples for every algorithm.', color: 'text-pink-500' },
];

const categories = [
  { label: 'Sorting', icon: BarChart2, href: '/visualizer?alg=bubble-sort', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20' },
  { label: 'Searching', icon: Binary, href: '/visualizer?alg=binary-search', color: 'bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-500/20' },
  { label: 'Arrays', icon: Layers, href: '/data-structures?ds=array', color: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-500/20' },
  { label: 'Linked Lists', icon: GitBranch, href: '/data-structures?ds=linked-list', color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 hover:bg-purple-500/20' },
  { label: 'Stacks', icon: Layers, href: '/data-structures?ds=stack', color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 hover:bg-orange-500/20' },
  { label: 'Queues', icon: Layers, href: '/data-structures?ds=queue', color: 'bg-pink-500/10 text-pink-600 dark:text-pink-400 hover:bg-pink-500/20' },
  { label: 'Trees', icon: TreePine, href: '/data-structures?ds=bst', color: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 hover:bg-teal-500/20' },
  { label: 'Graphs', icon: Network, href: '/visualizer?alg=bfs', color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20' },
  { label: 'Hashing', icon: Hash, href: '/data-structures?ds=hash-table', color: 'bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20' },
  { label: 'Heaps', icon: TreePine, href: '/data-structures?ds=heap', color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/20' },
];

const sortingAlgs = ['Bubble', 'Selection', 'Insertion', 'Merge', 'Quick', 'Heap'];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-24 md:py-32 text-center">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-purple-600/5" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm text-muted-foreground mb-6">
            <Zap className="h-3.5 w-3.5 text-yellow-500" />
            Interactive DSA Learning Platform
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Visualize.{' '}
            <span className="text-blue-500">Understand.</span>{' '}
            <span className="text-purple-500">Master DSA.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Learn Data Structures and Algorithms through interactive visualizations,
            step-by-step execution, code in multiple languages, and complexity analysis.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/algorithms"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90 transition-opacity"
            >
              Explore Algorithms <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/visualizer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-3 font-semibold hover:bg-accent transition-colors"
            >
              <Play className="h-4 w-4" /> Start Visualizing
            </Link>
          </div>

          {/* Animated array bars demo */}
          <div className="flex items-end justify-center gap-1 h-24 mb-4">
            {[40, 70, 25, 85, 55, 60, 35, 90, 45, 75, 30, 65, 50, 80, 20].map((h, i) => (
              <motion.div
                key={i}
                className="w-5 rounded-t-sm"
                style={{ height: `${h}%` }}
                initial={{ height: '10%' }}
                animate={{
                  height: `${h}%`,
                  backgroundColor: i === 7 ? '#3b82f6' : i === 2 || i === 14 ? '#a855f7' : '#64748b',
                }}
                transition={{ delay: i * 0.05, duration: 0.5, ease: 'easeOut' }}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">Live algorithm visualization preview</p>
        </motion.div>
      </section>

      {/* Features */}
      <section className="px-4 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-3">Everything You Need to Master DSA</h2>
            <p className="text-muted-foreground">A complete toolkit for learning algorithms and data structures</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-border bg-card p-6"
              >
                <f.icon className={`h-8 w-8 mb-4 ${f.color}`} />
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore DSA Categories */}
      <section className="px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-3">Explore DSA</h2>
            <p className="text-muted-foreground">Jump into any topic and start learning</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={cat.href}
                  className={`flex flex-col items-center gap-3 rounded-xl p-5 transition-colors font-medium text-sm ${cat.color}`}
                >
                  <cat.icon className="h-6 w-6" />
                  {cat.label}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sorting preview */}
      <section className="px-4 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-3">6 Sorting Algorithms</h2>
            <p className="text-muted-foreground">Visualize and compare the most important sorting algorithms</p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {sortingAlgs.map((name, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  href={`/visualizer?alg=${name.toLowerCase()}-sort`}
                  className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 hover:border-blue-500 hover:shadow-md transition-all group"
                >
                  <BarChart2 className="h-6 w-6 text-blue-500 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium">{name} Sort</span>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/algorithms"
              className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium"
            >
              View all algorithms <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Trophy className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Ready to Test Your Knowledge?</h2>
            <p className="text-muted-foreground mb-8">
              Take our DSA quiz with 50+ questions across all topics. Track your progress and improve.
            </p>
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground px-8 py-3 font-semibold hover:opacity-90 transition-opacity"
            >
              Start Quiz <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
