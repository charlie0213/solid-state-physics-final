import { lectures } from '../data/lectures/index.js';

export const CHAPTERS = [
  { n: 6, name: '自由電子費米氣體', en: 'Free Electron Fermi Gas' },
  { n: 7, name: '能帶理論', en: 'Energy Bands' },
  { n: 8, name: '半導體晶體', en: 'Semiconductors' },
].map((c) => ({ ...c, lectures: lectures.filter((l) => (l.chapter || 6) === c.n) }));

export const questionsOf = (lec) => (lec.sections || []).flatMap((s) => s.quiz || []);

export const ALL_QUESTIONS = lectures.flatMap(questionsOf);

/** 'none' | 'ok' | 'bad' — the state one question's dot is drawn in. */
export function stateOf(q, answers) {
  const sel = answers[q.id];
  if (sel === undefined || sel === null) return 'none';
  return sel === q.answerIndex ? 'ok' : 'bad';
}

export function tally(questions, answers) {
  const t = { total: questions.length, ok: 0, bad: 0, done: 0 };
  questions.forEach((q) => {
    const s = stateOf(q, answers);
    if (s === 'none') return;
    t[s] += 1;
    t.done += 1;
  });
  return t;
}

export function highlightKind(tag = '') {
  if (/必|常考|核心/.test(tag)) return 'must';
  if (/易|陷阱|勘誤|更正/.test(tag)) return 'warn';
  return 'info';
}

/** "50:47" or "1:02:03" → seconds */
export const toSeconds = (ts) =>
  String(ts || '0')
    .split(':')
    .reduce((sum, part) => sum * 60 + (Number(part) || 0), 0);

export const videoAt = (lec, seconds = 0) => `${lec.youtubeUrl}&t=${seconds}s`;

const SECTION_OWNER = new Map(
  lectures.flatMap((l) => (l.sections || []).map((s) => [s.id, l.id]))
);

/** Turns the address hash into the page to show. Unknown hashes go to the overview. */
export function parseHash(hash) {
  const id = decodeURIComponent(String(hash || '').replace(/^#/, ''));
  if (id === 'cram' || id === 'mistakes') return { view: id };
  if (lectures.some((l) => l.id === id)) return { view: 'lecture', lectureId: id };
  if (SECTION_OWNER.has(id)) {
    return { view: 'lecture', lectureId: SECTION_OWNER.get(id), sectionId: id };
  }
  return { view: 'home' };
}

export { lectures };
