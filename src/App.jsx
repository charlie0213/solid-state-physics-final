import React, { useCallback, useEffect, useState } from 'react';
import { BookX, Highlighter, House, Moon, Search, Sun, Zap } from 'lucide-react';
import { lectures, parseHash } from './lib/course.js';
import { MarksContext } from './lib/marks.js';
import { useMarkStore } from './lib/useMarkStore.js';
import { useStored } from './lib/storage.js';
import HomeView from './components/HomeView.jsx';
import LectureView from './components/LectureView.jsx';
import ExamCramView from './components/ExamCramView.jsx';
import MistakeNotebook from './components/MistakeNotebook.jsx';
import MarkBar from './components/MarkBar.jsx';
import MarksView from './components/MarksView.jsx';
import SearchModal from './components/SearchModal.jsx';

const NAV = [
  { view: 'home', label: '總覽', Icon: House },
  { view: 'cram', label: '考前速刷', Icon: Zap },
  { view: 'mistakes', label: '錯題本', Icon: BookX },
  { view: 'marks', label: '重點', Icon: Highlighter },
];

export default function App() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
  const marks = useMarkStore();
  const [focusMark, setFocusMark] = useState(null); // { id }: a highlight to scroll to
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useStored('ssp_theme_v1', 'light');
  const [answers, setAnswers] = useStored('ssp_quiz_answers_v1', {});
  const [mistakes, setMistakes] = useStored('ssp_mistakes_v1', []);
  const [readSections, setReadSections] = useStored('ssp_read_sections_v1', {});
  const [lastLecture, setLastLecture] = useStored('ssp_last_lecture_v1', '');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (route.lectureId) setLastLecture(route.lectureId);
    // A section opens right under the lecture's cover, everything else opens at the top.
    const stage = route.sectionId && document.getElementById('stage');
    window.scrollTo(0, stage ? stage.getBoundingClientRect().top + window.scrollY : 0);
  }, [route, setLastLecture]);

  // Runs after the scroll above, so that the highlight wins over the top of its section.
  useEffect(() => {
    if (!focusMark || route.view !== 'lecture') return;
    const el = document.querySelector(`main [data-h="${focusMark.id}"]`);
    setFocusMark(null);
    if (!el) return;
    el.scrollIntoView({ block: 'center' });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll(`main [data-h="${focusMark.id}"]`).forEach((m) =>
      m.animate?.([{ opacity: 0.25 }, { opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }], 900)
    );
  }, [route, focusMark]);

  const openMark = useCallback((id) => setFocusMark({ id }), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const selectAnswer = (question, optIdx) => {
    setAnswers((prev) => ({ ...prev, [question.id]: optIdx }));
    if (optIdx !== question.answerIndex) {
      setMistakes((prev) => (prev.includes(question.id) ? prev : [...prev, question.id]));
    }
  };

  const resetAnswer = (id) =>
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

  const navLinks = NAV.map(({ view, label, Icon }) => (
    <a
      key={view}
      href={`#${view}`}
      className="nav-link"
      aria-current={route.view === view ? 'page' : undefined}
    >
      <Icon size={22} aria-hidden="true" />
      <span>{label}</span>
      {view === 'mistakes' && mistakes.length > 0 && (
        <span className="nav-count">{mistakes.length}</span>
      )}
    </a>
  ));

  return (
    <MarksContext.Provider value={marks.index}>
    <div className="shell">
      <nav className="mainnav" aria-label="主要頁面">
        {navLinks}
        <button type="button" className="nav-link" onClick={() => setSearchOpen(true)} title="Ctrl K">
          <Search size={22} aria-hidden="true" />
          <span>搜尋</span>
        </button>
        <button
          type="button"
          className="nav-link"
          onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        >
          {theme === 'dark' ? <Sun size={22} aria-hidden="true" /> : <Moon size={22} aria-hidden="true" />}
          <span>{theme === 'dark' ? '淺色' : '深色'}</span>
        </button>
      </nav>

      <main>
        {route.view === 'home' && (
          <HomeView answers={answers} readSections={readSections} lastLecture={lastLecture} />
        )}
        {route.view === 'cram' && <ExamCramView lectures={lectures} />}
        {route.view === 'mistakes' && (
          <MistakeNotebook
            lectures={lectures}
            mistakes={mistakes}
            onClearMastered={(id) => setMistakes((prev) => prev.filter((m) => m !== id))}
            onClearAll={() => setMistakes([])}
          />
        )}
        {route.view === 'marks' && (
          <MarksView lectures={lectures} store={marks} onOpen={openMark} />
        )}
        {route.view === 'lecture' && (
          <LectureView
            key={route.lectureId}
            lecture={lectures.find((l) => l.id === route.lectureId)}
            sectionId={route.sectionId}
            answers={answers}
            readSections={readSections}
            onSelect={selectAnswer}
            onReset={resetAnswer}
            onToggleRead={(id) => setReadSections((prev) => ({ ...prev, [id]: !prev[id] }))}
          />
        )}
      </main>

      <SearchModal
        open={searchOpen}
        onClose={closeSearch}
        lectures={lectures}
        marks={marks.list}
        onOpenMark={openMark}
      />
      <MarkBar store={marks} />
    </div>
    </MarksContext.Provider>
  );
}
