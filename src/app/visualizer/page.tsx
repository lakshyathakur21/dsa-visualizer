'use client';
import { Suspense } from 'react';
import { VisualizerWorkspace } from '@/components/visualizer/VisualizerWorkspace';

export default function VisualizerPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-96 text-muted-foreground">Loading visualizer...</div>}>
      <VisualizerWorkspace />
    </Suspense>
  );
}
