import { Code2, BarChart2, Trophy, Layers, ExternalLink, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <Code2 className="h-12 w-12 text-blue-500 mx-auto mb-4" />
        <h1 className="text-4xl font-bold mb-4">About DSA Visualizer</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A comprehensive, open-source platform for learning Data Structures and Algorithms
          through interactive visualizations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="font-bold text-xl mb-4">Mission</h2>
          <p className="text-muted-foreground">
            DSA Visualizer was built to make learning algorithms accessible to everyone. By showing algorithms
            execute in real-time with step-by-step breakdowns, we bridge the gap between theory and understanding.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="font-bold text-xl mb-4">How to Use</h2>
          <ol className="text-muted-foreground space-y-2 list-decimal list-inside">
            <li>Choose an algorithm or data structure</li>
            <li>Press Play or step through manually</li>
            <li>Read the explanation panel</li>
            <li>Study the code in your language</li>
            <li>Take the quiz to test yourself</li>
          </ol>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-2xl font-bold text-center mb-8">Tech Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'Lucide React', 'next-themes', 'Radix UI'].map((tech) => (
            <div key={tech} className="rounded-lg border border-border bg-muted/30 px-4 py-3 text-center text-sm font-medium">
              {tech}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 text-center">
        {[
          { icon: BarChart2, label: 'Algorithms', value: '11+' },
          { icon: Layers, label: 'Data Structures', value: '10+' },
          { icon: Trophy, label: 'Quiz Questions', value: '50+' },
          { icon: Code2, label: 'Languages', value: '4' },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-xl border border-border bg-card p-6">
            <Icon className="h-6 w-6 text-blue-500 mx-auto mb-2" />
            <div className="text-3xl font-bold mb-1">{value}</div>
            <div className="text-sm text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <p className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
          Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> for learners everywhere
        </p>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 font-medium hover:bg-accent transition-colors"
        >
          <ExternalLink className="h-4 w-4" /> View on GitHub
        </a>
      </div>
    </div>
  );
}
