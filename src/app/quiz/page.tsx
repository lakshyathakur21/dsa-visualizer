'use client';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, CheckCircle, XCircle, RotateCcw, ChevronRight } from 'lucide-react';
import { quizQuestions, quizCategories } from '@/data/questions';
import { useProgress } from '@/hooks/useProgress';
import { cn } from '@/lib/utils';
import type { Difficulty } from '@/types';

type Phase = 'setup' | 'quiz' | 'results';

export default function QuizPage() {
  const { addQuizScore } = useProgress();
  const [phase, setPhase] = useState<Phase>('setup');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [questions, setQuestions] = useState(quizQuestions.slice(0, 10));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);

  const score = answers.filter((a, i) => a === questions[i]?.correctIndex).length;

  const filteredQuestions = useMemo(() => {
    return quizQuestions.filter((q) => {
      if (category !== 'All' && q.category !== category) return false;
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
      return true;
    });
  }, [category, difficulty]);

  function startQuiz() {
    const shuffled = [...filteredQuestions].sort(() => Math.random() - 0.5).slice(0, 10);
    setQuestions(shuffled);
    setAnswers([]);
    setCurrent(0);
    setSelected(null);
    setShowExplanation(false);
    setPhase('quiz');
  }

  function submitAnswer() {
    if (selected === null) return;
    const newAnswers = [...answers, selected];
    setAnswers(newAnswers);
    setShowExplanation(true);
  }

  function nextQuestion() {
    if (current + 1 >= questions.length) {
      const finalScore = answers.filter((a, i) => a === questions[i]?.correctIndex).length +
        (selected === questions[current]?.correctIndex ? 1 : 0);
      addQuizScore(category, finalScore, questions.length);
      setPhase('results');
    } else {
      setCurrent(current + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  }

  function reset() {
    setPhase('setup');
    setSelected(null);
    setAnswers([]);
    setCurrent(0);
    setShowExplanation(false);
  }

  const q = questions[current];

  if (phase === 'setup') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-10">
            <Trophy className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-2">DSA Quiz</h1>
            <p className="text-muted-foreground">Test your knowledge with 10 random questions</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-3">Category</label>
              <div className="flex flex-wrap gap-2">
                {['All', ...quizCategories].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={cn('px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors',
                      category === c ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-accent')}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3">Difficulty</label>
              <div className="flex gap-2">
                {(['all', 'easy', 'medium', 'hard'] as const).map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={cn('px-3 py-1.5 rounded-lg text-sm font-medium border capitalize transition-colors',
                      difficulty === d ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-accent')}
                  >
                    {d === 'all' ? 'All' : d}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <p className="text-sm text-muted-foreground mb-4">{filteredQuestions.length} questions available</p>
              <button
                onClick={startQuiz}
                disabled={filteredQuestions.length === 0}
                className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                Start Quiz
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (phase === 'results') {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <Trophy className={cn('h-16 w-16 mx-auto mb-4', pct >= 70 ? 'text-yellow-500' : 'text-muted-foreground')} />
          <h1 className="text-4xl font-bold mb-2">Your DSA Score</h1>
          <div className="text-7xl font-bold mb-2" style={{ color: pct >= 70 ? '#22c55e' : pct >= 50 ? '#eab308' : '#ef4444' }}>
            {pct}%
          </div>
          <p className="text-muted-foreground mb-2">
            {score} / {questions.length} correct
          </p>
          <p className="text-lg font-medium mb-8">
            {pct >= 80 ? '🎉 Excellent!' : pct >= 60 ? '👍 Good job!' : '📚 Keep practicing!'}
          </p>

          <div className="rounded-xl border border-border bg-card p-6 text-left mb-6">
            <h3 className="font-semibold mb-4">Review Answers</h3>
            <div className="space-y-3">
              {questions.map((ques, i) => {
                const userAns = answers[i];
                const correct = userAns === ques.correctIndex;
                return (
                  <div key={ques.id} className="flex items-start gap-3">
                    {correct ? <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" /> : <XCircle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />}
                    <div>
                      <p className="text-sm font-medium">{ques.question}</p>
                      {!correct && <p className="text-xs text-muted-foreground mt-0.5">Correct: {ques.options[ques.correctIndex]}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <button onClick={reset} className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-border hover:bg-accent transition-colors">
              <RotateCcw className="h-4 w-4" /> Try Again
            </button>
            <button onClick={startQuiz} className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
              Next Quiz
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
          <span>Question {current + 1} of {questions.length}</span>
          <span>{score} correct so far</span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: `${((current) / questions.length) * 100}%` }} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {q && (
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium',
                  q.difficulty === 'easy' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                  q.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                  'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                )}>{q.difficulty}</span>
                <span className="text-xs text-muted-foreground">{q.category}</span>
              </div>

              <h2 className="text-lg font-semibold mb-6">{q.question}</h2>

              <div className="space-y-3 mb-6">
                {q.options.map((opt, i) => {
                  let variant = 'border-border hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/20';
                  if (showExplanation) {
                    if (i === q.correctIndex) variant = 'border-green-500 bg-green-50 dark:bg-green-950/20';
                    else if (i === selected && i !== q.correctIndex) variant = 'border-red-500 bg-red-50 dark:bg-red-950/20';
                    else variant = 'border-border opacity-50';
                  } else if (selected === i) {
                    variant = 'border-blue-500 bg-blue-50 dark:bg-blue-950/20';
                  }
                  return (
                    <button
                      key={i}
                      onClick={() => !showExplanation && setSelected(i)}
                      disabled={showExplanation}
                      className={cn('w-full text-left px-4 py-3 rounded-lg border-2 transition-all text-sm', variant)}
                    >
                      <span className="font-mono text-muted-foreground mr-2">{String.fromCharCode(65 + i)}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {showExplanation && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg bg-muted/50 border border-border p-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    {selected === q.correctIndex ? <CheckCircle className="h-4 w-4 text-green-500" /> : <XCircle className="h-4 w-4 text-red-500" />}
                    <span className="font-semibold text-sm">{selected === q.correctIndex ? 'Correct!' : 'Incorrect'}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{q.explanation}</p>
                </motion.div>
              )}

              {!showExplanation ? (
                <button onClick={submitAnswer} disabled={selected === null} className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50">
                  Submit Answer
                </button>
              ) : (
                <button onClick={nextQuestion} className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
                  {current + 1 >= questions.length ? 'See Results' : 'Next Question'}
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
