import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DSA Visualizer | Visualize. Understand. Master DSA.',
  description: 'Learn Data Structures and Algorithms through interactive visualizations, step-by-step execution, code, and complexity analysis.',
  keywords: ['DSA', 'Data Structures', 'Algorithms', 'Visualizer', 'Sorting', 'Searching', 'Graph', 'Tree', 'Learn'],
  openGraph: {
    title: 'DSA Visualizer | Visualize. Understand. Master DSA.',
    description: 'Interactive DSA learning platform with visualizations, code, and quizzes.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
