import { textKey } from './marks.js';

/**
 * Reading progress, kept as records next to the highlights so that both sync the same way.
 * Record: { id, k: kind, ref: what it is about, v: value, u: last changed }.
 */
const KINDS = {
  a: 'answer', // question id → chosen option, or null once reset
  m: 'mistake', // question id → 1 while in the notebook
  r: 'read', // section id → 1 once read
  l: 'last', // the lecture opened last
};

export const progressRecord = (k, ref, v) => ({
  id: `pg${k}${ref.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
  k,
  ref,
  v,
});

export const isProgress = (m) =>
  !!m &&
  typeof m === 'object' &&
  typeof m.id === 'string' &&
  Number.isFinite(m.u) &&
  Object.hasOwn(KINDS, m.k) &&
  typeof m.ref === 'string' &&
  (m.v === null || Number.isInteger(m.v) || (m.k === 'l' && typeof m.v === 'string'));

export function readProgress(all) {
  const out = { answers: {}, mistakes: [], readSections: {}, lastLecture: '' };
  Object.values(all).forEach((m) => {
    if (!isProgress(m) || m.v === null || (m.v === 0 && m.k !== 'a')) return;
    if (m.k === 'a') out.answers[m.ref] = m.v;
    else if (m.k === 'm') out.mistakes.push(m.ref);
    else if (m.k === 'r') out.readSections[m.ref] = true;
    else out.lastLecture = m.v;
  });
  return out;
}

const SEEN = 'ssp_progress_imported_v1';

/**
 * Progress saved by earlier versions of the site, as records older than any other change.
 * Null if there is nothing new. The old entries themselves are left alone.
 */
export function oldProgress() {
  try {
    const keys = [
      'ssp_quiz_answers_v1',
      'ssp_mistakes_v1',
      'ssp_read_sections_v1',
      'ssp_last_lecture_v1',
    ];
    const raw = keys.map((k) => localStorage.getItem(k));
    const seen = textKey(raw.join('|'));
    if (raw.every((r) => !r) || localStorage.getItem(SEEN) === seen) return null;
    const [answers, mistakes, read, last] = raw.map((r) => JSON.parse(r || 'null'));
    const list = [
      ...Object.entries(answers || {})
        .filter(([, v]) => Number.isInteger(v))
        .map(([id, v]) => progressRecord('a', id, v)),
      ...(mistakes || []).map((id) => progressRecord('m', id, 1)),
      ...Object.entries(read || {})
        .filter(([, v]) => v)
        .map(([id]) => progressRecord('r', id, 1)),
      ...(last ? [progressRecord('l', 'lecture', last)] : []),
    ];
    return {
      records: Object.fromEntries(list.map((m) => [m.id, { ...m, u: 1 }])),
      done: () => localStorage.setItem(SEEN, seen),
    };
  } catch {
    return null;
  }
}
