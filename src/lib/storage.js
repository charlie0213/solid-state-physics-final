import { useEffect, useState } from 'react';

export function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const v = JSON.parse(raw);
    const ok =
      v != null && typeof v === typeof fallback && Array.isArray(v) === Array.isArray(fallback);
    return ok ? v : fallback;
  } catch {
    return fallback;
  }
}

/**
 * useState that survives a reload. With merge(mine, saved), what another tab saved meanwhile
 * is combined with this tab's value instead of being overwritten.
 */
export function useStored(key, fallback, merge) {
  const [value, setValue] = useState(() => loadJson(key, fallback));
  useEffect(() => {
    const next = merge ? merge(value, loadJson(key, fallback)) : value;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // storage quota or private mode: keep working without saving
    }
    if (next !== value) setValue(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fallback is a constant literal
  }, [key, value, merge]);
  return [value, setValue];
}
