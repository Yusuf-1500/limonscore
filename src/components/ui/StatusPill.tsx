'use client';

import React from 'react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import {
  getStatusLabel,
  isFinishedStatus,
  isLiveStatus,
  isPostponedStatus,
} from '@/lib/formatters';

interface StatusPillProps {
  status?: string | null;
  minute?: number | string | null;
  kickoffTime?: string | null;
  langOverride?: LangCode;
  className?: string;
}

export function StatusPill({
  status,
  minute,
  kickoffTime,
  langOverride,
  className = '',
}: StatusPillProps) {
  const { lang } = useLanguage();
  const activeLang = langOverride || lang || 'tr';

  if (isLiveStatus(status)) {
    const label = minute ? `${minute}'` : getStatusLabel(status, activeLang);
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/15 px-2 py-0.5 text-[11px] font-bold text-rose-400 tabular-nums-strict ${className}`}
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-500" />
        </span>
        {label}
      </span>
    );
  }

  if (isFinishedStatus(status)) {
    return (
      <span
        className={`inline-flex items-center rounded-full border border-slate-700/80 bg-slate-800/60 px-2 py-0.5 text-[10px] font-semibold text-slate-300 tabular-nums-strict ${className}`}
      >
        {getStatusLabel(status, activeLang)}
      </span>
    );
  }

  if (isPostponedStatus(status)) {
    return (
      <span
        className={`inline-flex items-center rounded-full border border-amber-500/35 bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-400 ${className}`}
      >
        {getStatusLabel(status, activeLang)}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border border-slate-800 bg-slate-950 px-2 py-0.5 text-[11px] font-medium text-slate-300 tabular-nums-strict ${className}`}
    >
      {kickoffTime || getStatusLabel(status, activeLang)}
    </span>
  );
}