import React from 'react';
import { Skeleton } from '../Loading/skeleton';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render: (_row: T) => React.ReactNode;
  className?: string;
}

export interface DataTableProps<T> {
  columns: ReadonlyArray<DataTableColumn<T>>;
  rows: ReadonlyArray<T>;
  rowKey: (_row: T, _index: number) => string;
  onRowClick?: (_row: T) => void;
  loading?: boolean;
  emptyState?: React.ReactNode;
  className?: string;
}

/**
 * DataTable primitive for typed glassmorphic tabular views.
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  onRowClick,
  loading = false,
  emptyState,
  className = '',
}: DataTableProps<T>) {
  if (!loading && rows.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div
      className={`w-full max-w-full overflow-x-auto rounded-xl ${className}`}
      style={{
        background: 'var(--ruy-glass-bg)',
        border: '1px solid var(--ruy-glass-border)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <table className="w-full text-left border-collapse">
        <thead>
          <tr style={{ borderBottom: '1px solid var(--ruy-border-color)' }}>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap ${col.className ?? ''}`}
                style={{ color: 'var(--ruy-text-muted)' }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 5 }).map((_, idx) => (
                <tr key={`sk-${idx}`} style={{ borderBottom: '1px solid var(--ruy-border-color)' }}>
                  {columns.map((col) => (
                    <td key={col.key} className="px-3 py-2.5">
                      <Skeleton variant="text" width="70%" height={14} />
                    </td>
                  ))}
                </tr>
              ))
            : rows.map((row, idx) => (
                <tr
                  key={rowKey(row, idx)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={`transition-colors ${onRowClick ? 'cursor-pointer hover:bg-white/5' : ''}`}
                  style={{ borderBottom: '1px solid var(--ruy-border-color)' }}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-3 py-2.5 text-xs ${col.className ?? ''}`}
                      style={{ color: 'var(--ruy-text-primary)' }}
                    >
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
