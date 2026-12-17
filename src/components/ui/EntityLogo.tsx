'use client';

import React, { useEffect, useState } from 'react';
import { getInitials } from '@/lib/formatters';

export type EntityLogoSize =
  | 'xs'
  | 'sm'
  | 'md'
  | 'avatar'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'
  | 'full';

const SIZE_CLASSES: Record<EntityLogoSize, string> = {
  xs: 'w-4 h-4 text-[8px]',
  sm: 'w-5 h-5 text-[9px]',
  md: 'w-7 h-7 text-[10px]',
  avatar: 'w-10 h-10 text-xs',
  lg: 'w-12 h-12 text-sm',
  xl: 'w-16 h-16 text-lg',
  '2xl': 'w-20 h-20 text-xl',
  '3xl': 'w-24 h-24 text-2xl',
  full: 'w-full h-full text-xl',
};

interface EntityLogoProps {
  src?: string | null;
  alt: string;
  size?: EntityLogoSize;
  shape?: 'rounded' | 'circle';
  priority?: boolean;
  fallback?: React.ReactNode;
  className?: string;
}

export function EntityLogo({
  src,
  alt,
  size = 'md',
  shape = 'rounded',
  priority = false,
  fallback,
  className = '',
}: EntityLogoProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);
  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-lg';
  const sizeClass = SIZE_CLASSES[size];

  if (!src || failed) {
    if (fallback !== undefined) {
      return <>{fallback}</>;
    }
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
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`shrink-0 ${
        shape === 'circle' ? 'object-cover' : 'object-contain'
      } ${sizeClass} ${shapeClass} ${className}`}
    />
  );
}