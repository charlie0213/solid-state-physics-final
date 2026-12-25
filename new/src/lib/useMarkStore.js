import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { indexMarks, isMark, liveMarks, mergeMarks, newId } from './marks.js';
import { useStored } from './storage.js';
import { canSync, openSync } from './sync.js';

const MAX_SIZE = 18000;

const DEVICE = 'ssp_highlights_v1';
const ACCOUNTS = 'ssp_account_highlights_v1';

/**
 * All highlights: saved on this device, and kept in step with the account when signed in.
 * Each account has its own copy here, so people who share a device never mix theirs.
 */
export function useMarkStore() {
  const [account, setAccount] = useStored('ssp_sync_account_v1', {});
  const [device, setDevice] = useStored(DEVICE, {});
  const [accounts, setAccounts] = useStored(ACCOUNTS, {}); // account code → its highlights
  const code = canSync ? account.code : undefined;
  const all = useMemo(() => (code ? accounts[code] || {} : device), [code, accounts, device]);
  const setAll = useCallback(
    (change) => {
      if (!code) setDevice(change);
      else {
        setAccounts((prev) => {
          const mine = prev[code] || {};
          const next = change(mine);
          return next === mine ? prev : { ...prev, [code]: next };
        });
      }
    },
    [code, setDevice, setAccounts]
  );
  const [status, setStatus] = useState('connecting');
  const latest = useRef(all);
  const sync = useRef(null);
  latest.current = all;

  useEffect(() => {
    if (!code) return undefined;
    const link = openSync(code, {
      getLocal: () => latest.current,
      onRemote: (marks) => setAll((prev) => mergeMarks(prev, marks)),
      onStatus: setStatus,
    });
    sync.current = link;
    return () => {
      link.close();
      sync.current = null;
    };
  }, [code, setAll]);

  useEffect(() => {
    sync.current?.changed();
  }, [all]);

  // Two tabs of the same browser share storage: take over what the other one saved.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== (code ? ACCOUNTS : DEVICE) || !e.newValue) return;
      try {
        const saved = JSON.parse(e.newValue);
        const theirs = code ? saved[code] || {} : saved;
        setAll((prev) => mergeMarks(prev, theirs));
      } catch {
        // unreadable: keep ours
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [code, setAll]);

  const put = (m) =>
    setAll((prev) => ({ ...prev, [m.id]: { ...m, u: Math.max(Date.now(), (prev[m.id]?.u || 0) + 1) } }));

  const valid = useMemo(
    () => Object.fromEntries(Object.entries(all).filter(([, m]) => isMark(m))),
    [all]
  );

  return {
    list: useMemo(() => liveMarks(valid), [valid]),
    index: useMemo(() => indexMarks(valid), [valid]),
    /** Returns false if the selection is too long to keep as one highlight. */
    add({ lec, sec, parts }, c) {
      const m = { id: newId(), c, lec, sec, parts, at: Date.now() };
      if (JSON.stringify(m).length > MAX_SIZE) return false;
      // A new highlight takes the place of older ones that lie wholly inside it.
      liveMarks(valid)
        .filter(
          (old) =>
            old.lec === lec &&
            old.parts.every((o) => parts.some((p) => p.k === o.k && p.s <= o.s && p.e >= o.e))
        )
        .forEach((old) => put({ id: old.id, x: 1 }));
      put(m);
      return true;
    },
    recolor: (m, c) => put({ ...m, c }),
    remove: (m) => put({ id: m.id, x: 1 }),
    restore: (m) => put(m),
    account,
    status,
    /** Highlights made before signing in move into the account. */
    signIn(next) {
      setAccounts((prev) => ({ ...prev, [next.code]: mergeMarks(prev[next.code] || {}, device) }));
      setDevice({});
      setAccount(next);
    },
    signOut: () => setAccount({}),
  };
}
