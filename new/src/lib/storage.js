import { useEffect, useState } from 'react';

function loadJson(key, fallback) {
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

/** useState that survives a reload. Keys are unchanged from v1 so old progress still loads. */
export function useStored(key, fallback) {
  const [value, setValue] = useState(() => loadJson(key, fallback));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage quota or private mode: keep working without saving
    }
  }, [key, value]);
  return [value, setValue];
}
