import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { indexMarks, isMark, liveMarks, newId } from './marks.js';
import { isProgress, oldProgress, progressRecord, readProgress } from './progress.js';
import { loadJson, useStored } from './storage.js';
import { canSync, openSync } from './sync.js';

const MAX_SIZE = 18000;

const DEVICE = 'ssp_highlights_v1';
const ACCOUNTS = 'ssp_account_highlights_v1';
const ACCOUNT = 'ssp_sync_account_v1';

/** Newest change wins, record by record. Returns the same object when nothing changed. */
function mergeRecords(mine, theirs) {
  let out = mine;
  Object.values(theirs).forEach((m) => {
    if (!isMark(m) && !isProgress(m)) return;
    if (!out[m.id] || out[m.id].u < m.u) {
      if (out === mine) out = { ...mine };
      out[m.id] = m;
    }
  });
  return out;
}

function mergeAccounts(mine, theirs) {
  let out = mine;
  Object.entries(theirs).forEach(([code, records]) => {
    const next = mergeRecords(mine[code] || {}, records);
    if (next !== mine[code]) out = { ...out, [code]: next };
  });
  return out;
}

/**
 * Highlights and progress: saved on this device, kept in step with the account when signed in.
 * Each account has its own copy here, so people who share a device never mix theirs.
 */
export function useReaderStore() {
  const [account, setAccount] = useStored(ACCOUNT, {});
  const [device, setDevice] = useStored(DEVICE, {}, mergeRecords);
  const [accounts, setAccounts] = useStored(ACCOUNTS, {}, mergeAccounts); // account code → its records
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

  // Before the first paint, so that progress from earlier versions never seems to be missing.
  useLayoutEffect(() => {
    const old = oldProgress();
    if (!old) return;
    setAll((prev) => mergeRecords(prev, old.records));
    old.done();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per visit
  }, []);

  const [status, setStatus] = useState('connecting');
  const latest = useRef(all);
  const sync = useRef(null);
  latest.current = all;

  useEffect(() => {
    if (!code) return undefined;
    const link = openSync(code, {
      getLocal: () => latest.current,
      onRemote: (records) => setAll((prev) => mergeRecords(prev, records)),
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
      if (e.key === ACCOUNT) {
        setAccount(loadJson(ACCOUNT, {}));
        setDevice(loadJson(DEVICE, {}));
      } else if (e.key === DEVICE) {
        setDevice((prev) => mergeRecords(prev, loadJson(DEVICE, {})));
      } else if (e.key === ACCOUNTS) {
        setAccounts((prev) => mergeAccounts(prev, loadJson(ACCOUNTS, {})));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [setAccount, setDevice, setAccounts]);

  const put = useCallback(
    (m) =>
      setAll((prev) => ({
        ...prev,
        [m.id]: { ...m, u: Math.max(Date.now(), (prev[m.id]?.u || 0) + 1) },
      })),
    [setAll]
  );

  const valid = useMemo(
    () => Object.fromEntries(Object.entries(all).filter(([, m]) => isMark(m))),
    [all]
  );

  return {
    list: useMemo(() => liveMarks(valid), [valid]),
    index: useMemo(() => indexMarks(valid), [valid]),
    progress: useMemo(() => readProgress(all), [all]),
    setProgress: useCallback((kind, ref, value) => put(progressRecord(kind, ref, value)), [put]),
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
    /** What was marked and read before signing in moves into the account. */
    signIn(next) {
      setAccounts((prev) => ({ ...prev, [next.code]: mergeRecords(prev[next.code] || {}, device) }));
      localStorage.removeItem(DEVICE);
      setDevice({});
      setAccount(next);
    },
    signOut: () => setAccount({}),
  };
}
