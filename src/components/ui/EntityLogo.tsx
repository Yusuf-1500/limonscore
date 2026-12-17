'use client';

import React, { useState } from 'react';
import { getInitials } from '@/lib/formatters';

export type EntityLogoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const SIZE_CLASSES: Record<EntityLogoSize, string> = {
  xs: 'w-4 h-4 text-[8px]',
  sm: 'w-5 h-5 text-[9px]',
  md: 'w-7 h-7 text-[10px]',
  lg: 'w-12 h-12 text-sm',
  xl: 'w-16 h-16 text-lg',
};

interface EntityLogoProps {
  src?: string | null;
  alt: string;
  size?: EntityLogoSize;
  shape?: 'rounded' | 'circle';
  className?: string;
}

export function EntityLogo({
  src,
  alt,
  size = 'md',
  shape = 'rounded',
  className = '',
}: EntityLogoProps) {
  const [failed, setFailed] = useState(false);
  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-lg';
  const sizeClass = SIZE_CLASSES[size];

  if (!src || failed) {
    return (
      <span
        aria-label={alt}
        className={`inline-flex shrink-0 items-center justify-center border border-slate-700/80 bg-slate-800/80 font-bold text-slate-300 select-none ${sizeClass} ${shapeClass} ${className}`}
      >
        {getInitials(alt)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`shrink-0 ${
        shape === 'circle' ? 'object-cover' : 'object-contain'
      } ${sizeClass} ${shapeClass} ${className}`}
    />
  );
}