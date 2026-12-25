import { SYNC_URL } from '../config.js';

export const canSync = SYNC_URL !== '';

/**
 * Name and password become the address of the reader's own store. The address can't be guessed
 * or listed, and neither the name nor the password leaves this device.
 */
export async function accountCode(name, password) {
  const bytes = (s) => new TextEncoder().encode(s.normalize('NFKC'));
  const key = await crypto.subtle.importKey('raw', bytes(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      iterations: 600000,
      salt: bytes(`ssp-highlights|${name.trim().toLowerCase()}`),
    },
    key,
    256
  );
  return Array.from(new Uint8Array(bits).slice(0, 24), (n) => (n % 36).toString(36)).join('');
}

function address(code) {
  const url = new URL(SYNC_URL);
  url.pathname = `/highlights/${code}.json`;
  return url;
}

const decode = (map) => {
  const out = {};
  Object.entries(map || {}).forEach(([id, raw]) => {
    try {
      const m = JSON.parse(raw);
      if (m.id === id) out[id] = m;
    } catch {
      // not one of ours: skip it
    }
  });
  return out;
};

/** True if this account has been used before. */
export async function accountExists(code) {
  const url = address(code);
  url.searchParams.set('shallow', 'true');
  const res = await fetch(url);
  if (!res.ok) throw new Error(`sync ${res.status}`);
  return (await res.json()) !== null;
}

/**
 * Keeps one account's records flowing both ways while the page is visible.
 * onRemote gets records from other devices, onStatus gets 'connecting' | 'ok' | 'offline'.
 */
export function openSync(code, { getLocal, onRemote, onStatus }) {
  let stream = null;
  let known = null; // id → time of the change the server has, null until the first full answer
  let timer = 0;
  let closed = false;

  const push = async () => {
    if (!known || closed) return;
    const changed = Object.values(getLocal()).filter((m) => !(known[m.id] >= m.u));
    if (changed.length) {
      try {
        const res = await fetch(address(code), {
          method: 'PATCH',
          body: JSON.stringify(Object.fromEntries(changed.map((m) => [m.id, JSON.stringify(m)]))),
          keepalive: changed.length < 50,
        });
        if (!res.ok) throw new Error(`sync ${res.status}`);
        changed.forEach((m) => {
          known[m.id] = Math.max(known[m.id] || 0, m.u);
        });
      } catch {
        if (closed) return;
        onStatus('offline');
        clearTimeout(timer);
        timer = setTimeout(push, 8000);
        return;
      }
    }
    if (!closed) onStatus('ok');
  };

  const receive = (e) => {
    const { path, data } = JSON.parse(e.data);
    const full = path === '/' && e.type === 'put';
    const marks = decode(path === '/' ? data : { [path.slice(1)]: data });
    if (full) known = {};
    if (!known) return;
    Object.values(marks).forEach((m) => {
      known[m.id] = m.u;
    });
    onRemote(marks);
    // Let the merge settle first, then send what the server is missing.
    if (full) {
      clearTimeout(timer);
      timer = setTimeout(push, 50);
    }
  };

  const connect = () => {
    if (closed || stream) return;
    onStatus('connecting');
    stream = new EventSource(address(code));
    stream.addEventListener('put', receive);
    stream.addEventListener('patch', receive);
    stream.addEventListener('error', () => {
      onStatus('offline');
      // The browser retries dropped connections itself, but gives up on refused ones.
      if (stream?.readyState === EventSource.CLOSED) {
        disconnect();
        timer = setTimeout(connect, 15000);
      }
    });
  };

  const disconnect = () => {
    stream?.close();
    stream = null;
    known = null;
  };

  const onVisible = () => {
    if (document.visibilityState === 'visible') {
      // A phone may have dropped the connection silently while asleep: start a fresh one.
      disconnect();
      connect();
    }
  };

  document.addEventListener('visibilitychange', onVisible);
  window.addEventListener('online', onVisible);
  connect();

  return {
    changed() {
      clearTimeout(timer);
      timer = setTimeout(push, 400);
    },
    close() {
      closed = true;
      clearTimeout(timer);
      disconnect();
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('online', onVisible);
    },
  };
}
