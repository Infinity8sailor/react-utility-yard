import React, { forwardRef } from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  variant?: 'default' | 'glass';
  containerClassName?: string;
}

/**
 * Textarea primitive matching Input API and styled exclusively via `--ruy-*` tokens.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    label,
    helperText,
    error,
    variant = 'glass',
    containerClassName = '',
    className = '',
    style,
    rows = 3,
    ...props
  },
  ref
) {
  const isGlass = variant === 'glass';
  return (
    <div className={`flex flex-col gap-1.5 w-full ${containerClassName}`}>
      {label && (
        <label
          className="text-[11px] font-bold uppercase tracking-wider"
          style={{ color: 'var(--ruy-text-muted)' }}
        >
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        rows={rows}
        className={`w-full rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all resize-none ${className}`}
        style={{
          background: isGlass ? 'var(--ruy-bg-surface)' : 'var(--ruy-bg-elevated)',
          border: `1px solid ${error ? 'var(--ruy-danger)' : 'var(--ruy-border-color)'}`,
          color: 'var(--ruy-text-primary)',
          ...style,
        }}
        {...props}
      />
      {error ? (
        <span className="text-xs" style={{ color: 'var(--ruy-danger)' }}>
          {error}
        </span>
      ) : helperText ? (
        <span className="text-xs" style={{ color: 'var(--ruy-text-muted)' }}>
          {helperText}
        </span>
      ) : null}
    </div>
  );
});
