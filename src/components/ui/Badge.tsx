import React from 'react';

export type BadgeVariant =
  | 'neutral'
  | 'accent'
  | 'live'
  | 'success'
  | 'warning'
  | 'danger'
  | 'muted';

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'border-slate-700 bg-slate-800/80 text-slate-200',
  accent: 'border-lime-400/30 bg-lime-400/10 text-lime-400',
  live: 'border-rose-500/40 bg-rose-500/15 text-rose-400',
  success: 'border-emerald-500/35 bg-emerald-500/15 text-emerald-400',
  warning: 'border-amber-500/35 bg-amber-500/15 text-amber-400',
  danger: 'border-rose-500/35 bg-rose-500/10 text-rose-400',
  muted: 'border-slate-800 bg-slate-950 text-slate-400',
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-tight ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}