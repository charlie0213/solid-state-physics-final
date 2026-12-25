import React, { useEffect, useRef, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { COLORS, readSelection } from '../lib/marks.js';

const touch = () => window.matchMedia('(pointer: coarse)').matches;

/** Under the selection for a mouse. On touch screens CSS keeps it at the thumb, clear of the system menu. */
function place(rect) {
  if (touch()) return undefined;
  const below = rect.bottom + 12;
  const top = below + 64 > window.innerHeight ? Math.max(12, rect.top - 68) : below;
  const left = Math.min(Math.max(rect.left + rect.width / 2, 170), window.innerWidth - 170);
  return { top, left, bottom: 'auto' };
}

/** Appears when text is selected, to highlight it, or when a highlight is tapped, to change it. */
export default function MarkBar({ store }) {
  const [target, setTarget] = useState(null); // { selection } | { mark } with rect
  const [message, setMessage] = useState('');
  const bar = useRef(null);
  const list = useRef(store.list);
  list.current = store.list;

  useEffect(() => {
    let timer = 0;
    let mouseDown = false;

    const look = () => {
      const selection = readSelection();
      if (selection) setTarget({ selection, rect: selection.rect });
      else setTarget((prev) => (prev?.selection ? null : prev));
    };
    const onSelect = () => {
      clearTimeout(timer);
      if (!mouseDown) timer = setTimeout(look, 180);
    };
    const onDown = (e) => {
      if (bar.current?.contains(e.target)) return;
      if (e.pointerType === 'mouse') mouseDown = true;
      setTarget((prev) => (prev?.mark ? null : prev));
    };
    const onUp = () => {
      if (!mouseDown) return;
      mouseDown = false;
      onSelect();
    };
    const onClick = (e) => {
      const el = e.target.closest?.('main [data-h]');
      if (!el || el.closest('button, a') || !window.getSelection().isCollapsed) return;
      const mark = list.current.find((m) => m.id === el.dataset.h);
      if (mark) setTarget({ mark, rect: el.getBoundingClientRect() });
    };
    const onKey = (e) => e.key === 'Escape' && setTarget(null);
    const onHash = () => setTarget(null);

    document.addEventListener('selectionchange', onSelect);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('selectionchange', onSelect);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(() => setMessage(''), 4000);
    return () => clearTimeout(timer);
  }, [message]);

  const pick = (c) => {
    if (target.mark) store.recolor(target.mark, c);
    else if (!store.add(target.selection, c)) setMessage('這段太長了，請分成幾次畫。');
    window.getSelection()?.removeAllRanges();
    setTarget(null);
  };

  if (!target) return message ? <p className="markbar markbar-note" role="status">{message}</p> : null;

  return (
    <div
      ref={bar}
      className="markbar"
      role="toolbar"
      aria-label={target.mark ? '修改重點' : '畫重點'}
      style={place(target.rect)}
      onPointerDown={(e) => e.preventDefault()}
      onMouseDown={(e) => e.preventDefault()}
    >
      {COLORS.map((c) => (
        <button
          key={c.id}
          type="button"
          data-c={c.id}
          aria-pressed={target.mark ? target.mark.c === c.id : undefined}
          onClick={() => pick(c.id)}
        >
          <i data-c={c.id} />
          {c.name}
        </button>
      ))}
      {target.mark && (
        <button
          type="button"
          aria-label="刪除這個重點"
          onClick={() => {
            store.remove(target.mark);
            setTarget(null);
          }}
        >
          <Trash2 size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
