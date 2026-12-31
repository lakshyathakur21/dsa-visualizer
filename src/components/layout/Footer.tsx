import Link from 'next/link';
import { Code2, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-3">
              <Code2 className="h-5 w-5 text-blue-500" />
              DSA Visualizer
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Learn Data Structures and Algorithms through interactive visualizations, step-by-step execution, and quizzes.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm">Algorithms</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/algorithms?cat=sorting" className="hover:text-foreground transition-colors">Sorting</Link></li>
              <li><Link href="/algorithms?cat=searching" className="hover:text-foreground transition-colors">Searching</Link></li>
              <li><Link href="/algorithms?cat=graph" className="hover:text-foreground transition-colors">Graph</Link></li>
              <li><Link href="/algorithms?cat=tree" className="hover:text-foreground transition-colors">Tree</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm">Learn</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/visualizer" className="hover:text-foreground transition-colors">Visualizer</Link></li>
              <li><Link href="/quiz" className="hover:text-foreground transition-colors">Quiz</Link></li>
              <li><Link href="/complexity" className="hover:text-foreground transition-colors">Complexity</Link></li>
              <li><Link href="/about" className="hover:text-foreground transition-colors">About</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} DSA Visualizer. Built for learning.
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View on GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
