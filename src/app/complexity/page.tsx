'use client';
import { motion } from 'framer-motion';
import { complexityData, complexityClasses } from '@/data/complexityData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

const categories = ['Sorting', 'Searching', 'Graph', 'Tree'];

// Generate chart data
function generateChartData() {
  const ns = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024];
  return ns.map((n) => ({
    n,
    'O(1)': 1,
    'O(log n)': Math.log2(n),
    'O(n)': n,
    'O(n log n)': n * Math.log2(n),
    'O(n²)': Math.min(n * n, 50000),
  }));
}

const chartData = generateChartData();

const lineColors: Record<string, string> = {
  'O(1)': '#22c55e',
  'O(log n)': '#84cc16',
  'O(n)': '#eab308',
  'O(n log n)': '#f97316',
  'O(n²)': '#ef4444',
};

export default function ComplexityPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <h1 className="text-4xl font-bold mb-2">Complexity Analysis</h1>
        <p className="text-muted-foreground">Compare time and space complexities across all algorithms</p>
      </motion.div>

      {/* Complexity Classes */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-6">Complexity Classes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {complexityClasses.map((cls, i) => (
            <motion.div
              key={cls.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cls.color }} />
                <span className="font-mono font-bold">{cls.label}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">{cls.description}</p>
              <p className="text-xs text-muted-foreground italic">{cls.example}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Growth Chart */}
      <div className="mb-10 rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-bold mb-4">Growth Rate Comparison</h2>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="n" label={{ value: 'Input Size (n)', position: 'insideBottom', offset: -5 }} />
            <YAxis label={{ value: 'Operations', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            {Object.entries(lineColors).map(([key, color]) => (
              <Line key={key} type="monotone" dataKey={key} stroke={color} strokeWidth={2} dot={false} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Tables by Category */}
      {categories.map((cat) => {
        const rows = complexityData.filter((r) => r.category === cat);
        if (!rows.length) return null;
        return (
          <div key={cat} className="mb-10">
            <h2 className="text-2xl font-bold mb-4">{cat} Algorithms</h2>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    {['Algorithm', 'Best Case', 'Average Case', 'Worst Case', 'Space', 'Stable', 'In-Place'].map((h) => (
                      <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={row.algorithm} className={cn('border-t border-border', i % 2 === 0 ? 'bg-background' : 'bg-muted/20')}>
                      <td className="px-4 py-3 font-medium">{row.algorithm}</td>
                      <td className="px-4 py-3 font-mono text-green-600 dark:text-green-400">{row.best}</td>
                      <td className="px-4 py-3 font-mono text-yellow-600 dark:text-yellow-400">{row.average}</td>
                      <td className="px-4 py-3 font-mono text-red-600 dark:text-red-400">{row.worst}</td>
                      <td className="px-4 py-3 font-mono text-blue-600 dark:text-blue-400">{row.space}</td>
                      <td className="px-4 py-3">
                        <span className={cn('text-xs px-2 py-0.5 rounded-full', row.stable ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400')}>
                          {row.stable ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn('text-xs px-2 py-0.5 rounded-full', row.inPlace ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400')}>
                          {row.inPlace ? 'Yes' : 'No'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
