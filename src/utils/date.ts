/**
 * Returns local calendar date formatted as YYYY-MM-DD.
 */
export function toIsoDate(input: Date | string | number = new Date()): string {
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Checks whether two dates fall on the same local calendar day.
 */
export function isSameLocalDay(a: Date | string | number, b: Date | string | number): boolean {
  const isoA = toIsoDate(a);
  return Boolean(isoA) && isoA === toIsoDate(b);
}

/**
 * Formats a date relative to a reference date ("Today", "Yesterday", or short date).
 */
export function formatRelativeDay(
  input: Date | string | number,
  now: Date = new Date(),
  locale = 'en-US'
): string {
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) return '';
  if (isSameLocalDay(d, now)) return 'Today';

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (isSameLocalDay(d, yesterday)) return 'Yesterday';

  return d.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
}

/**
 * Returns inclusive whole-day count between two dates (minimum 1 if valid).
 */
export function daysBetween(start: Date | string | number, end: Date | string | number): number {
  const s = new Date(start);
  const e = new Date(end);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return 0;
  const msPerDay = 86_400_000;
  const diff = Math.round((e.getTime() - s.getTime()) / msPerDay);
  return Math.max(0, diff);
}


/**
 * Formats a duration in hours into a compact human string (e.g., "2h 45m" or "32m").
 */
export function formatDuration(elapsedHours: number): string {
  if (!Number.isFinite(elapsedHours) || elapsedHours <= 0) return '0m';
  if (elapsedHours < 1) {
    return `${Math.round(elapsedHours * 60)}m`;
  }
  const hours = Math.floor(elapsedHours);
  const mins = Math.round((elapsedHours % 1) * 60);
  if (mins === 60) return `${hours + 1}h`;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}
