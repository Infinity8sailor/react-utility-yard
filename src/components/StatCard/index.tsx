import React from 'react';

export interface StatCardProps {
  label: string;
  value: React.ReactNode;
  subtitle?: string;
  icon?: React.ReactNode;
  accentColor?: string;
  className?: string;
}

/**
 * StatCard primitive for KPI / telemetry summary rows styled exclusively via `--ruy-*` tokens.
 */
export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  subtitle,
  icon,
  accentColor = 'var(--ruy-accent)',
  className = '',
}) => (
  <div
    className={`relative rounded-xl px-3.5 py-3 flex items-start gap-3 overflow-hidden min-w-0 transition-all ${className}`}
    style={{
      background: 'var(--ruy-glass-bg)',
      border: '1px solid var(--ruy-glass-border)',
      backdropFilter: 'blur(16px)',
    }}
  >
    <span
      aria-hidden="true"
      className="w-1 self-stretch rounded-full shrink-0"
      style={{ background: accentColor }}
    />
    <div className="flex-1 min-w-0">
      <div className="flex items-center justify-between gap-2 min-w-0">
        <span
          className="text-[10px] font-bold uppercase tracking-wider truncate"
          style={{ color: 'var(--ruy-text-muted)' }}
        >
          {label}
        </span>
        {icon && (
          <span className="shrink-0 opacity-80" style={{ color: accentColor }}>
            {icon}
          </span>
        )}
      </div>
      <div
        className="text-xl font-extrabold tracking-tight mt-0.5 truncate"
        style={{ color: 'var(--ruy-text-primary)' }}
      >
        {value}
      </div>
      {subtitle && (
        <div
          className="text-[11px] mt-0.5 truncate"
          style={{ color: 'var(--ruy-text-secondary)' }}
        >
          {subtitle}
        </div>
      )}
    </div>
  </div>
);
