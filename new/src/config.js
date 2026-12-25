/**
 * Firebase Realtime Database that keeps highlights in sync. Empty turns syncing off.
 * Another site shares it: only the `highlights` branch belongs to this one.
 */
export const SYNC_URL =
  import.meta.env.VITE_SYNC_URL ??
  'https://japan-d1d62-default-rtdb.asia-southeast1.firebasedatabase.app';
