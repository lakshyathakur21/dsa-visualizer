'use client';
import { useState } from 'react';
import type { AlgorithmInfo, Language } from '@/types';
import { Copy, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
  alg: AlgorithmInfo | undefined;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentLine?: number;
}

const LANGUAGES: { value: Language; label: string }[] = [
  { value: 'javascript', label: 'JS' },
  { value: 'python', label: 'Python' },
  { value: 'cpp', label: 'C++' },
  { value: 'java', label: 'Java' },
];

export function CodePanel({ alg, language, onLanguageChange, currentLine }: Props) {
  const [copied, setCopied] = useState(false);

  const code = alg?.code[language] ?? '';

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const lines = code.split('\n');

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-muted/30">
        <div className="flex gap-1">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.value}
              onClick={() => onLanguageChange(lang.value)}
              className={cn(
                'px-2.5 py-1 rounded text-xs font-medium transition-colors',
                language === lang.value
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-accent text-muted-foreground'
              )}
            >
              {lang.label}
            </button>
          ))}
        </div>
        <button
          onClick={handleCopy}
          className="p-1.5 rounded hover:bg-accent transition-colors text-muted-foreground"
          title="Copy code"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Code */}
      <div className="overflow-auto max-h-[calc(100vh-280px)] text-xs font-mono p-0">
        {!alg ? (
          <div className="p-4 text-muted-foreground">Select an algorithm to view its code.</div>
        ) : (
          <table className="w-full">
            <tbody>
              {lines.map((line, i) => {
                const lineNum = i + 1;
                const isHighlighted = currentLine === lineNum;
                return (
                  <tr
                    key={i}
                    className={cn(
                      'hover:bg-muted/20 transition-colors',
                      isHighlighted ? 'bg-yellow-500/20 border-l-2 border-yellow-500' : ''
                    )}
                  >
                    <td className="pl-3 pr-4 py-0.5 text-muted-foreground select-none text-right w-8 shrink-0">
                      {lineNum}
                    </td>
                    <td className="pr-4 py-0.5 whitespace-pre">{line || ' '}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
