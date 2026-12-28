import React, { useState } from 'react';

export type AvatarStatus = 'success' | 'warning' | 'danger' | 'neutral';

export interface AvatarBadgeProps {
  src?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: AvatarStatus;
  statusTitle?: string;
  className?: string;
}

const SIZE_MAP: Record<'sm' | 'md' | 'lg', { box: string; text: string; dot: string }> = {
  sm: { box: 'w-9 h-9', text: 'text-xs', dot: 'w-2.5 h-2.5' },
  md: { box: 'w-12 h-12', text: 'text-sm', dot: 'w-3 h-3' },
  lg: { box: 'w-16 h-16', text: 'text-lg', dot: 'w-3.5 h-3.5' },
};

const STATUS_COLOR_MAP: Record<AvatarStatus, string> = {
  success: 'var(--ruy-success)',
  warning: 'var(--ruy-warning)',
  danger: 'var(--ruy-danger)',
  neutral: 'var(--ruy-slate)',
};

function getInitials(name?: string): string {
  if (!name || !name.trim()) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * AvatarBadge primitive with automatic initials fallback and optional status dot.
 */
export const AvatarBadge: React.FC<AvatarBadgeProps> = ({
  src,
  name,
  size = 'md',
  status,
  statusTitle,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const dims = SIZE_MAP[size];
  const showImage = Boolean(src) && !imgFailed;

  return (
    <div className={`relative inline-flex shrink-0 ${dims.box} ${className}`}>
      {showImage ? (
        <img
          src={src}
          alt={name || 'Avatar'}
          onError={() => setImgFailed(true)}
          className="w-full h-full rounded-full object-cover"
          style={{ border: '1px solid var(--ruy-border-color)' }}
        />
      ) : (
        <div
          className={`w-full h-full rounded-full flex items-center justify-center font-bold ${dims.text}`}
          style={{
            background: 'var(--ruy-accent-muted)',
            color: 'var(--ruy-accent-hover)',
            border: '1px solid var(--ruy-border-color)',
          }}
        >
          {getInitials(name)}
        </div>
      )}
      {status && (
        <span
          title={statusTitle}
          className={`absolute bottom-0 right-0 rounded-full ${dims.dot}`}
          style={{
            background: STATUS_COLOR_MAP[status],
            border: '2px solid var(--ruy-bg-base)',
          }}
        />
      )}
    </div>
  );
};
