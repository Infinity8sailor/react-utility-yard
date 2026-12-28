import React from 'react';

export interface SegmentedOption<T extends string = string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

export interface SegmentedControlProps<T extends string = string> {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (_value: T) => void;
  label?: string;
  size?: 'sm' | 'md';
  fullWidth?: boolean;
  className?: string;
}

/**
 * SegmentedControl / PillGroup primitive styled exclusively via `--ruy-*` tokens.
 */
export function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  label,
  size = 'md',
  fullWidth = true,
  className = '',
}: SegmentedControlProps<T>) {
  const paddingClass = size === 'sm' ? 'py-1.5 px-2.5 text-xs' : 'py-2 px-3 text-xs';
  return (
    <div className={`flex flex-col gap-1.5 ${fullWidth ? 'w-full' : ''} ${className}`}>
      {label && (
        <span
          className="text-[11px] font-bold uppercase tracking-wider"
          style={{ color: 'var(--ruy-text-muted)' }}
        >
          {label}
        </span>
      )}
      <div
        role="radiogroup"
        className={`inline-flex gap-1 p-1 rounded-xl ${fullWidth ? 'w-full' : ''}`}
        style={{
          background: 'var(--ruy-glass-bg)',
          border: '1px solid var(--ruy-glass-border)',
          backdropFilter: 'blur(16px)',
        }}
      >
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(opt.value)}
              className={`${fullWidth ? 'flex-1' : ''} inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold transition-all cursor-pointer ${paddingClass}`}
              style={
                active
                  ? {
                      background: 'var(--ruy-accent)',
                      color: '#ffffff',
                      boxShadow: 'var(--ruy-accent-glow)',
                    }
                  : {
                      background: 'transparent',
                      color: 'var(--ruy-text-secondary)',
                    }
              }
            >
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
