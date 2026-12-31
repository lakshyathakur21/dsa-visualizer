'use client';
import { useLocalStorage } from './useLocalStorage';
import type { ProgressData } from '@/types';

const defaultProgress: ProgressData = {
  algorithmsViewed: [],
  algorithmsCompleted: [],
  quizScores: [],
  topicsCompleted: [],
};

export function useProgress() {
  const [progress, setProgress] = useLocalStorage<ProgressData>('dsa-progress', defaultProgress);

  const markAlgorithmViewed = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      algorithmsViewed: prev.algorithmsViewed.includes(id)
        ? prev.algorithmsViewed
        : [...prev.algorithmsViewed, id],
    }));
  };

  const markAlgorithmCompleted = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      algorithmsCompleted: prev.algorithmsCompleted.includes(id)
        ? prev.algorithmsCompleted
        : [...prev.algorithmsCompleted, id],
    }));
  };

  const addQuizScore = (category: string, score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: [
        ...prev.quizScores,
        { category, score, total, date: new Date().toISOString() },
      ],
    }));
  };

  const avgScore =
    progress.quizScores.length > 0
      ? Math.round(
          progress.quizScores.reduce((a, b) => a + (b.score / b.total) * 100, 0) /
            progress.quizScores.length
        )
      : 0;

  return { progress, markAlgorithmViewed, markAlgorithmCompleted, addQuizScore, avgScore };
}
