import React from 'react';

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-slate-800/80 ${className}`}
    />
  );
}

export function MatchRowSkeleton() {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/60 bg-slate-900/60 px-4 py-3">
      <Skeleton className="h-5 w-14 rounded-full" />
      <div className="flex-1 flex items-center justify-center gap-3">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-5 w-10" />
        <Skeleton className="h-4 w-28" />
      </div>
      <Skeleton className="h-5 w-5 rounded-full" />
    </div>
  );
}

export function CardSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-5 space-y-3">
      <Skeleton className="h-5 w-1/3" />
      {Array.from({ length: lines }).map((_, idx) => (
        <Skeleton
          key={idx}
          className={`h-3.5 ${idx === lines - 1 ? 'w-2/3' : 'w-full'}`}
        />
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-4 space-y-2.5">
      <Skeleton className="h-7 w-full" />
      {Array.from({ length: rows }).map((_, idx) => (
        <Skeleton key={idx} className="h-9 w-full" />
      ))}
    </div>
  );
}