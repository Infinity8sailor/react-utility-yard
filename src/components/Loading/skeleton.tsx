import React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circle' | 'rect';
  width?: string | number;
  height?: string | number;
  animation?: 'shimmer' | 'pulse' | 'none';
  className?: string;
}

export function Skeleton({
  variant = 'text',
  width,
  height,
  animation = 'shimmer',
  className = '',
  style,
  ...props
}: SkeletonProps) {
  // Determine border radius based on variant
  const borderRadius =
    variant === 'circle' ? '50%' : variant === 'text' ? '0.25rem' : '0.5rem';

  // Determine default dimensions if not provided
  const defaultWidth =
    width || (variant === 'circle' ? '3rem' : variant === 'text' ? '100%' : '100%');
  const defaultHeight =
    height || (variant === 'circle' ? '3rem' : variant === 'text' ? '1.2em' : '6rem');

  return (
    <div
      className={`ruy-skeleton ruy-skeleton-${animation} ${className}`}
      style={{
        width: defaultWidth,
        height: defaultHeight,
        borderRadius,
        backgroundColor: 'var(--ruy-bg-skeleton)',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
      {...props}
    />
  );
}
