/**
 * Sanitizes anchor/navigation URLs to block dangerous protocols
 * such as `javascript:`, `vbscript:`, or `data:text/html`.
 */
export function safeHref(url?: string): string | undefined {
  if (!url) return undefined;
  // Strip ASCII control characters and whitespace before scheme inspection
  // eslint-disable-next-line no-control-regex
  const normalized = url.replace(/[\u0000-\u001f\u007f\s]+/g, '').toLowerCase();
  if (
    // eslint-disable-next-line no-script-url
    normalized.startsWith('javascript:') ||
    normalized.startsWith('vbscript:') ||
    normalized.startsWith('data:text/html')
  ) {
    return undefined;
  }
  return url;
}
