import React, { useCallback, useEffect, useState } from 'react';
import { BookX, LayoutGrid, Moon, Search, Sun, Zap } from 'lucide-react';
import { lectures, parseHash } from './lib/course.js';
import { useStored } from './lib/storage.js';
import HomeView from './components/HomeView.jsx';
import LectureView from './components/LectureView.jsx';
import ExamCramView from './components/ExamCramView.jsx';
import MistakeNotebook from './components/MistakeNotebook.jsx';
import SearchModal from './components/SearchModal.jsx';

const NAV = [
  { view: 'home', label: '總覽', Icon: LayoutGrid },
  { view: 'cram', label: '考前速刷', Icon: Zap },
  { view: 'mistakes', label: '錯題本', Icon: BookX },
];

export default function App() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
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
    const target = route.sectionId && document.getElementById(route.sectionId);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [route, setLastLecture]);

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
      <Icon size={18} aria-hidden="true" />
      <span>{label}</span>
      {view === 'mistakes' && mistakes.length > 0 && (
        <span className="nav-count">{mistakes.length}</span>
      )}
    </a>
  ));

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home">
          固態物理（一）期末考
        </a>
        <nav className="topnav" aria-label="主要頁面">
          {navLinks}
        </nav>
        <div className="topbar-tools">
          <button
            type="button"
            className="search-open"
            onClick={() => setSearchOpen(true)}
            aria-label="搜尋"
          >
            <Search size={18} aria-hidden="true" />
            <span>搜尋</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button
            type="button"
            className="tool-btn"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label={theme === 'dark' ? '切換成淺色' : '切換成深色'}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
      </header>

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
        {route.view === 'lecture' && (
          <LectureView
            key={route.lectureId}
            lecture={lectures.find((l) => l.id === route.lectureId)}
            answers={answers}
            readSections={readSections}
            onSelect={selectAnswer}
            onReset={resetAnswer}
            onToggleRead={(id) => setReadSections((prev) => ({ ...prev, [id]: !prev[id] }))}
          />
        )}
      </main>

      <nav className="bottomnav" aria-label="主要頁面">
        {navLinks}
      </nav>

      <SearchModal open={searchOpen} onClose={closeSearch} lectures={lectures} />
    </>
  );
}
