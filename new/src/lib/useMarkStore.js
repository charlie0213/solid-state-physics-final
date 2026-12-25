import { useEffect, useMemo, useRef, useState } from 'react';
import { indexMarks, isMark, liveMarks, mergeMarks, newId } from './marks.js';
import { useStored } from './storage.js';
import { canSync, openSync } from './sync.js';

const MAX_SIZE = 18000;

/** All highlights: saved on this device, and kept in step with the account when signed in. */
export function useMarkStore() {
  const [all, setAll] = useStored('ssp_highlights_v1', {});
  const [account, setAccount] = useStored('ssp_sync_account_v1', {});
  const [status, setStatus] = useState('connecting');
  const latest = useRef(all);
  const sync = useRef(null);
  latest.current = all;

  useEffect(() => {
    if (!canSync || !account.code) return undefined;
    const link = openSync(account.code, {
      getLocal: () => latest.current,
      onRemote: (marks) => setAll((prev) => mergeMarks(prev, marks)),
      onStatus: setStatus,
    });
    sync.current = link;
    return () => {
      link.close();
      sync.current = null;
    };
  }, [account.code, setAll]);

  useEffect(() => {
    sync.current?.changed();
  }, [all]);

  // Two tabs of the same browser share storage: take over what the other one saved.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== 'ssp_highlights_v1' || !e.newValue) return;
      try {
        const theirs = JSON.parse(e.newValue);
        setAll((prev) => mergeMarks(prev, theirs));
      } catch {
        // unreadable: keep ours
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [setAll]);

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
    signIn: setAccount,
    signOut: () => setAccount({}),
  };
}
