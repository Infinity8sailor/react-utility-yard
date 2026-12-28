import { useState, useCallback } from 'react';
import { safeStorage } from '../utils/storage';

/**
 * Persists React state in localStorage via `safeStorage` with SSR and private-mode fallbacks.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() =>
    safeStorage.getJson<T>(key, initialValue),
  );

  const setValue = useCallback(
    (value: T | ((_prev: T) => T)) => {
      setStoredValue((prev) => {
        const nextValue = value instanceof Function ? value(prev) : value;
        safeStorage.setJson<T>(key, nextValue);
        return nextValue;
      });
    },
    [key],
  );

  return [storedValue, setValue] as const;
}
