import React from 'react';
import { CardSkeleton, MatchRowSkeleton, Skeleton } from '@/components/ui/Skeleton';

export default function GlobalLoading() {
  return (
    <div
      className="min-h-screen bg-slate-950 text-slate-100"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="h-8 w-44" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-20 rounded-xl" />
            <Skeleton className="h-8 w-20 rounded-xl" />
          </div>
        </div>
        <CardSkeleton lines={2} />
        <div className="space-y-2.5">
          <MatchRowSkeleton />
          <MatchRowSkeleton />
          <MatchRowSkeleton />
          <MatchRowSkeleton />
          <MatchRowSkeleton />
        </div>
      </div>
    </div>
  );
}