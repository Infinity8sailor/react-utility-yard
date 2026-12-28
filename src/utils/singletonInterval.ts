/**
 * HMR-safe global singleton interval registry.
 *
 * Stores active interval handles on `globalThis` keyed by a semantic ID so that
 * hot reloads, React StrictMode double-mounts, or redundant component mounts
 * always replace any prior timer instead of stacking duplicate background intervals.
 */

const REGISTRY_KEY = '__RUY_SINGLETON_INTERVALS__';

function getRegistry(): Map<string, ReturnType<typeof setInterval>> {
  const host = globalThis as unknown as Record<
    string,
    Map<string, ReturnType<typeof setInterval>> | undefined
  >;
  if (!host[REGISTRY_KEY]) {
    host[REGISTRY_KEY] = new Map<string, ReturnType<typeof setInterval>>();
  }
  return host[REGISTRY_KEY]!;
}

/**
 * Registers a named singleton interval. If an interval with the same `key` is
 * already running, it is cleared before starting the new one.
 * Returns a cleanup function that clears the interval only if it is still active.
 */
export function registerSingletonInterval(
  key: string,
  callback: () => void,
  intervalMs: number,
): () => void {
  const registry = getRegistry();
  const existing = registry.get(key);
  if (existing !== undefined) {
    clearInterval(existing);
    registry.delete(key);
  }

  const id = setInterval(callback, intervalMs);
  registry.set(key, id);

  return () => {
    if (registry.get(key) === id) {
      clearInterval(id);
      registry.delete(key);
    }
  };
}

export function clearSingletonInterval(key: string): void {
  const registry = getRegistry();
  const existing = registry.get(key);
  if (existing !== undefined) {
    clearInterval(existing);
    registry.delete(key);
  }
}

export function clearAllSingletonIntervals(): void {
  const registry = getRegistry();
  registry.forEach((id) => clearInterval(id));
  registry.clear();
}

export function getActiveSingletonIntervalKeys(): string[] {
  return Array.from(getRegistry().keys());
}
