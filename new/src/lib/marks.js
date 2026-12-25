import { createContext } from 'react';

/**
 * A mark is one stretch the reader highlighted. It may run over several texts, so it holds
 * one part per text: { k: text key, s: start, e: end, t: the marked source }.
 * Positions count characters, and a formula counts as one.
 *
 * Record: { id, c: colour, lec, sec, parts, at: created, u: last changed, x: 1 once deleted }.
 * Deleted marks stay behind as { id, u, x } so that other devices learn of the deletion.
 */
export const COLORS = [
  { id: 'y', name: '重點' },
  { id: 'p', name: '必背' },
  { id: 'b', name: '不懂' },
];

/** Marks on the page being read, as a Map from "lecture|text key" to its ranges. */
export const MarksContext = createContext(new Map());
/** Which lecture and section the texts below belong to. Without one, text can't be marked. */
export const ScopeContext = createContext(null);

const TOKEN = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$|\*\*((?:\$[^$\n]*\$|[\s\S])+?)\*\*|`([^`\n]+)`|~~([^\n]+?)~~/g;

/** Splits lecture prose into a tree of { type, text | src | kids }. */
export function tokenize(str) {
  const out = [];
  let last = 0;
  for (const m of str.matchAll(TOKEN)) {
    if (m.index > last) out.push({ type: 'text', text: str.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ type: 'display', src: m[1] });
    else if (m[2] !== undefined) out.push({ type: 'math', src: m[2] });
    else if (m[3] !== undefined) out.push({ type: 'strong', kids: tokenize(m[3]) });
    else if (m[4] !== undefined) out.push({ type: 'code', kids: tokenize(m[4]) });
    else out.push({ type: 'del', kids: tokenize(m[5]) });
    last = m.index + m[0].length;
  }
  if (last < str.length) out.push({ type: 'text', text: str.slice(last) });
  return out;
}

/** The source between two positions, formulas kept as $…$ so that it can be drawn again. */
export function sliceSource(tokens, start, end) {
  let pos = 0;
  let out = '';
  const walk = (list) =>
    list.forEach((t) => {
      if (t.kids) {
        walk(t.kids);
      } else if (t.type === 'text') {
        out += t.text.slice(Math.max(0, start - pos), Math.max(0, end - pos));
        pos += t.text.length;
      } else {
        const d = t.type === 'display' ? '$$' : '$';
        if (pos >= start && pos < end) out += d + t.src + d;
        pos += 1;
      }
    });
  walk(tokens);
  return out;
}

/** Short, stable name for a text. The same words keep their marks wherever they are shown. */
export function textKey(str) {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str.charCodeAt(i);
    a = Math.imul(a ^ ch, 2654435761);
    b = Math.imul(b ^ ch, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}

export const newId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => (n % 36).toString(36)).join('');

export const liveMarks = (all) =>
  Object.values(all)
    .filter((m) => !m.x)
    .sort((a, b) => b.at - a.at);

export function indexMarks(all) {
  const map = new Map();
  liveMarks(all)
    .reverse()
    .forEach((m) =>
      m.parts.forEach((p) => {
        const key = `${m.lec}|${p.k}`;
        if (!map.has(key)) map.set(key, []);
        map.get(key).push({ s: p.s, e: p.e, id: m.id, c: m.c });
      })
    );
  return map;
}

export const markText = (m) => m.parts.map((p) => p.t.trim()).join('\n');

/** Accepts only well-formed records, since synced data comes from outside the page. */
export function isMark(m) {
  if (!m || typeof m !== 'object' || typeof m.id !== 'string' || !Number.isFinite(m.u)) return false;
  if (m.x) return true;
  return (
    COLORS.some((c) => c.id === m.c) &&
    typeof m.lec === 'string' &&
    Number.isFinite(m.at) &&
    Array.isArray(m.parts) &&
    m.parts.length > 0 &&
    m.parts.every(
      (p) => p && typeof p.k === 'string' && typeof p.t === 'string' && Number.isInteger(p.s) && Number.isInteger(p.e)
    )
  );
}

/** Newest change wins, mark by mark. Returns the same object when nothing changed. */
export function mergeMarks(mine, theirs) {
  let out = mine;
  Object.values(theirs).forEach((m) => {
    if (!isMark(m)) return;
    if (!out[m.id] || out[m.id].u < m.u) {
      if (out === mine) out = { ...mine };
      out[m.id] = m;
    }
  });
  return out;
}

/* Reading a browser selection */

/** Position of a DOM point inside one marked-up text. */
function positionIn(root, node, offset, isEnd) {
  let pos = 0;
  let found = null;
  const walk = (el) => {
    const kids = [...el.childNodes];
    for (let i = 0; i <= kids.length; i += 1) {
      if (found !== null) return;
      if (el === node && i === offset) {
        found = pos;
        return;
      }
      const kid = kids[i];
      if (!kid) return;
      if (kid.nodeType === Node.TEXT_NODE) {
        if (kid === node) found = pos + offset;
        else pos += kid.length;
      } else if (kid.dataset?.m !== undefined) {
        if (kid.contains(node)) found = isEnd ? pos + 1 : pos;
        else pos += 1;
      } else {
        walk(kid);
      }
    }
  };
  walk(root);
  return found ?? pos;
}

const sources = new Map();
/** Remembers the tokens behind each key on screen, to turn a selection back into source. */
export const rememberSource = (key, tokens) => sources.set(key, tokens);

/** Turns the current selection into mark parts, or null if it holds nothing markable. */
export function readSelection() {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
  const range = sel.getRangeAt(0);
  const main = document.querySelector('main');
  if (!main || !range.intersectsNode(main)) return null;
  const parts = [];
  let scope = null;
  main.querySelectorAll('[data-mk]').forEach((el) => {
    if (!range.intersectsNode(el) || el.closest('button, a, dialog')) return;
    if (scope && el.dataset.lec !== scope.lec) return;
    const inside = range.cloneRange();
    if (!el.contains(range.startContainer)) inside.setStartBefore(el);
    if (!el.contains(range.endContainer)) inside.setEndAfter(el);
    if (!inside.toString().trim()) return;
    const tokens = sources.get(el.dataset.mk);
    if (!tokens) return;
    const s = el.contains(range.startContainer)
      ? positionIn(el, range.startContainer, range.startOffset, false)
      : 0;
    const e = el.contains(range.endContainer)
      ? positionIn(el, range.endContainer, range.endOffset, true)
      : positionIn(el, null, 0, true);
    const t = sliceSource(tokens, s, e);
    if (!t.trim()) return;
    scope ||= { lec: el.dataset.lec, sec: el.dataset.sec || '' };
    if (!parts.some((p) => p.k === el.dataset.mk)) parts.push({ k: el.dataset.mk, s, e, t });
  });
  if (!parts.length) return null;
  return { ...scope, parts, rect: range.getBoundingClientRect() };
}
