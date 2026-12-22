import React, { useState, useEffect, useMemo } from 'react';
import {
  Menu,
  X,
  Search,
  Moon,
  Sun,
  Flame,
  BookX,
  PlayCircle,
  Lightbulb,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  AlertTriangle,
  Atom,
  CheckCircle2,
} from 'lucide-react';
import { lectures } from './data/lectures/index.js';
import { MathText } from './components/MathText.jsx';
import BoardContent from './components/BoardContent.jsx';
import QuizCard from './components/QuizCard.jsx';
import ExamCramView from './components/ExamCramView.jsx';
import MistakeNotebook from './components/MistakeNotebook.jsx';
import SearchModal from './components/SearchModal.jsx';

const STORAGE_ANSWERS = 'ssp_quiz_answers_v1';
const STORAGE_MISTAKES = 'ssp_mistakes_v1';
const STORAGE_THEME = 'ssp_theme_v1';
const STORAGE_READ = 'ssp_read_sections_v1';

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const v = JSON.parse(raw);
    const ok =
      v != null &&
      typeof v === typeof fallback &&
      Array.isArray(v) === Array.isArray(fallback);
    return ok ? v : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, v) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

function getInitialLectureId() {
  const hash = (window.location.hash || '').replace(/^#/, '');
  if (hash && lectures.some((l) => l.id === hash)) return hash;
  return lectures[0]?.id || null;
}

export default function App() {
  const [view, setView] = useState('lecture'); // 'lecture' | 'cram' | 'mistakes'
  const [activeId, setActiveId] = useState(getInitialLectureId);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState(() => loadJson(STORAGE_THEME, 'light'));
  const [answers, setAnswers] = useState(() => loadJson(STORAGE_ANSWERS, {}));
  const [mistakes, setMistakes] = useState(() => loadJson(STORAGE_MISTAKES, []));
  const [readSections, setReadSections] = useState(() => loadJson(STORAGE_READ, {}));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveJson(STORAGE_THEME, theme);
  }, [theme]);

  useEffect(() => {
    saveJson(STORAGE_ANSWERS, answers);
  }, [answers]);

  useEffect(() => {
    saveJson(STORAGE_MISTAKES, mistakes);
  }, [mistakes]);

  useEffect(() => {
    saveJson(STORAGE_READ, readSections);
  }, [readSections]);

  useEffect(() => {
    if (!activeId && lectures.length > 0) setActiveId(lectures[0].id);
    if (activeId && view === 'lecture' && window.location.hash !== `#${activeId}`) {
      window.history.replaceState(null, '', `#${activeId}`);
    }
  }, [activeId, view]);

  useEffect(() => {
    const onHashChange = () => {
      const id = (window.location.hash || '').replace(/^#/, '');
      if (id && lectures.some((l) => l.id === id)) {
        setView('lecture');
        setActiveId(id);
      }
    };
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const activeIdx = useMemo(
    () => lectures.findIndex((l) => l.id === activeId),
    [activeId]
  );
  const activeLecture = activeIdx >= 0 ? lectures[activeIdx] : lectures[0];
  const prevLecture = activeIdx > 0 ? lectures[activeIdx - 1] : null;
  const nextLecture =
    activeIdx >= 0 && activeIdx < lectures.length - 1 ? lectures[activeIdx + 1] : null;

  const grouped = useMemo(() => {
    const groups = { 6: [], 7: [], 8: [] };
    lectures.forEach((l) => {
      const ch = l.chapter || 6;
      if (!groups[ch]) groups[ch] = [];
      groups[ch].push(l);
    });
    return groups;
  }, []);

  const overallStats = useMemo(() => {
    let totalQ = 0;
    let answeredQ = 0;
    let correctQ = 0;
    lectures.forEach((lec) => {
      (lec.sections || []).forEach((sec) => {
        (sec.quiz || []).forEach((q) => {
          totalQ += 1;
          const sel = answers[q.id];
          if (sel !== undefined && sel !== null) {
            answeredQ += 1;
            if (sel === q.answerIndex) correctQ += 1;
          }
        });
      });
    });
    const pct = totalQ > 0 ? Math.round((answeredQ / totalQ) * 100) : 0;
    return { totalQ, answeredQ, correctQ, pct };
  }, [answers]);

  const getLectureProgress = (lec) => {
    let total = 0;
    let done = 0;
    (lec.sections || []).forEach((sec) => {
      (sec.quiz || []).forEach((q) => {
        total += 1;
        if (answers[q.id] !== undefined && answers[q.id] !== null) done += 1;
      });
    });
    return { total, done, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
  };

  const handleSelectAnswer = (question, optIdx) => {
    setAnswers((prev) => ({ ...prev, [question.id]: optIdx }));
    if (optIdx !== question.answerIndex) {
      setMistakes((prev) => (prev.includes(question.id) ? prev : [...prev, question.id]));
    }
  };

  const handleResetQuestion = (questionId) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleJump = (lectureId, sectionId = null) => {
    setView('lecture');
    setActiveId(lectureId);
    setSidebarOpen(false);
    setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const toggleRead = (secId) => {
    setReadSections((prev) => ({ ...prev, [secId]: !prev[secId] }));
  };

  const chapterNames = {
    6: 'Chapter 6｜自由電子費米氣體',
    7: 'Chapter 7｜能帶理論 Energy Bands',
    8: 'Chapter 8｜半導體晶體 Semiconductors',
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="brand-title">
              <Atom size={20} color="var(--primary)" />
              固態物理（一）期末考
            </div>
            <button
              type="button"
              className="icon-btn menu-toggle"
              style={{ padding: 5, border: 'none' }}
              onClick={() => setSidebarOpen(false)}
              aria-label="關閉選單"
            >
              <X size={18} />
            </button>
          </div>
          <div className="brand-sub">CH6-1 ～ CH8-5 · 成大黃建龍老師全 18 集</div>

          <div className="overall-progress">
            <div className="progress-row">
              <span>測驗進度</span>
              <span>
                {overallStats.answeredQ}/{overallStats.totalQ} 題（{overallStats.pct}%）
              </span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${overallStats.pct}%` }} />
            </div>
          </div>
        </div>

        <div className="mode-nav">
          <button
            type="button"
            className={`mode-btn ${view === 'cram' ? 'active' : ''}`}
            onClick={() => {
              setView('cram');
              setSidebarOpen(false);
              window.scrollTo({ top: 0 });
            }}
          >
            <Flame size={14} /> 考前速刷
          </button>
          <button
            type="button"
            className={`mode-btn ${view === 'mistakes' ? 'active' : ''}`}
            onClick={() => {
              setView('mistakes');
              setSidebarOpen(false);
              window.scrollTo({ top: 0 });
            }}
          >
            <BookX size={14} /> 錯題本
            {mistakes.length > 0 && <span className="badge-count">{mistakes.length}</span>}
          </button>
        </div>

        <div className="sidebar-scroll">
          {[6, 7, 8].map((ch) => {
            const list = grouped[ch] || [];
            if (list.length === 0) return null;
            return (
              <div className="chapter-group" key={ch}>
                <div className="chapter-label">{chapterNames[ch]}</div>
                {list.map((lec) => {
                  const prog = getLectureProgress(lec);
                  const isActive = view === 'lecture' && activeLecture?.id === lec.id;
                  return (
                    <button
                      key={lec.id}
                      type="button"
                      className={`lecture-item ${isActive ? 'active' : ''}`}
                      onClick={() => handleJump(lec.id)}
                    >
                      <div className="lecture-item-top">
                        <span className="lecture-code">{lec.code}</span>
                        <span className="lecture-meta">{lec.duration}</span>
                      </div>
                      <div className="lecture-item-title">{lec.title}</div>
                      <div className="mini-progress">
                        <div className="mini-bar">
                          <div className="mini-bar-fill" style={{ width: `${prog.pct}%` }} />
                        </div>
                        <span className="mini-pct">{prog.pct}%</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </aside>

      <div className="main-wrap">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="打開章節目錄"
            >
              <Menu size={18} />
            </button>
            <div className="topbar-title">
              {view === 'cram'
                ? '考前速刷模式 · 全範圍考點與核心公式'
                : view === 'mistakes'
                ? '錯題本 · 自動收錄答錯觀念題'
                : activeLecture
                ? `${activeLecture.code}｜${activeLecture.title}`
                : '載入中...'}
            </div>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="搜尋"
            >
              <Search size={15} />
              <span className="hide-mobile">搜尋</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="切換深淺色主題"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </header>

        <main className="content-container">
          {view === 'cram' && (
            <ExamCramView
              lectures={lectures}
              onJumpToLecture={(id) => handleJump(id)}
            />
          )}

          {view === 'mistakes' && (
            <MistakeNotebook
              lectures={lectures}
              mistakes={mistakes}
              onClearMastered={(qId) =>
                setMistakes((prev) => prev.filter((id) => id !== qId))
              }
              onClearAll={() => {
                if (window.confirm('確定要清空全部錯題紀錄嗎？')) {
                  setMistakes([]);
                }
              }}
            />
          )}

          {view === 'lecture' && activeLecture && (
            <article>
              <section className="hero-card">
                <div className="hero-pills">
                  <span className="pill pill-primary">{activeLecture.code}</span>
                  <span className="pill">片長 {activeLecture.duration}</span>
                  {activeLecture.date && <span className="pill">{activeLecture.date}</span>}
                  <span className="pill pill-accent">
                    {activeLecture.sections?.length || 0} 個引導段落
                  </span>
                </div>
                <h1 className="hero-title">{activeLecture.title}</h1>
                <p className="hero-overview">
                  <MathText text={activeLecture.overview} />
                </p>
                <div className="hero-footer">
                  <a
                    className="ts-link"
                    href={activeLecture.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <PlayCircle size={15} /> 開啟 YouTube 原片（從 00:00 觀看）
                    <ExternalLink size={12} />
                  </a>
                  <span style={{ fontSize: 12.5, color: 'var(--text-soft)' }}>
                    本集作答：{getLectureProgress(activeLecture).done} /{' '}
                    {getLectureProgress(activeLecture).total} 題
                  </span>
                </div>
              </section>

              {activeLecture.sections && activeLecture.sections.length > 0 && (
                <nav className="section-toc" aria-label="本集段落導覽">
                  {activeLecture.sections.map((sec, idx) => (
                    <button
                      key={sec.id}
                      type="button"
                      className="toc-chip"
                      onClick={() => {
                        const el = document.getElementById(sec.id);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      {readSections[sec.id] && (
                        <CheckCircle2 size={13} color="var(--success)" />
                      )}
                      <span>
                        {idx + 1}. <MathText text={sec.title} />
                      </span>
                    </button>
                  ))}
                </nav>
              )}

              {activeLecture.examHighlights && activeLecture.examHighlights.length > 0 && (
                <section className="exam-radar">
                  <h2 className="exam-radar-title">
                    <AlertTriangle size={18} /> 老師這集特別交代：考點、重點與注意事項
                  </h2>
                  <div className="exam-grid">
                    {activeLecture.examHighlights.map((h, i) => (
                      <div
                        className="exam-item"
                        key={i}
                        data-kind={/必|常考|核心/.test(h.tag || '') ? 'must' : /易|陷阱|勘誤|更正/.test(h.tag || '') ? 'warn' : 'info'}
                      >
                        <div className="exam-item-head">
                          <span style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <span className="exam-tag">{h.tag || '重點'}</span>
                            <span className="exam-item-title">
                              <MathText text={h.title} />
                            </span>
                          </span>
                          {h.timestamp && (
                            <a
                              className="ts-link"
                              href={`${activeLecture.youtubeUrl}&t=${h.seconds || 0}s`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {h.timestamp} <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                        <p className="exam-item-detail">
                          <MathText text={h.detail} />
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {(activeLecture.sections || []).map((sec, sIdx) => (
                <section className="section-card" id={sec.id} key={sec.id}>
                  <div className="section-header">
                    <div>
                      <div className="section-step">
                        STEP {sIdx + 1} · {sec.timestampStart || '00:00'} –{' '}
                        {sec.timestampEnd || activeLecture.duration}
                      </div>
                      <h2 className="section-title">
                        <MathText text={sec.title} />
                      </h2>
                    </div>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => toggleRead(sec.id)}
                      style={
                        readSections[sec.id]
                          ? { borderColor: 'var(--success)', color: 'var(--success)' }
                          : undefined
                      }
                    >
                      <CheckCircle2 size={14} />
                      {readSections[sec.id] ? '已讀完' : '標記已讀'}
                    </button>
                  </div>

                  <div className="plain-block">
                    {(Array.isArray(sec.plainExplanation)
                      ? sec.plainExplanation
                      : [sec.plainExplanation]
                    ).map((para, pIdx) => (
                      <p key={pIdx}>
                        <MathText text={para} />
                      </p>
                    ))}
                  </div>

                  <BoardContent items={sec.boardContent} />

                  {sec.teacherTips && sec.teacherTips.length > 0 && (
                    <div className="tips-box">
                      <div className="tips-title">
                        <Lightbulb size={16} /> 老師口頭叮嚀與容易混淆的地方
                      </div>
                      <ul className="tips-list">
                        {sec.teacherTips.map((tip, tIdx) => (
                          <li key={tIdx}>
                            <MathText text={tip} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {sec.quiz && sec.quiz.length > 0 && (
                    <div className="quiz-zone">
                      <div className="quiz-zone-head">
                        <div className="quiz-zone-title">
                          <HelpCircle size={17} /> 讀完馬上檢核觀念（{sec.quiz.length} 題）
                        </div>
                      </div>
                      {sec.quiz.map((q, qIdx) => (
                        <QuizCard
                          key={q.id}
                          question={q}
                          index={qIdx}
                          selectedIndex={answers[q.id]}
                          onSelect={(optIdx) => handleSelectAnswer(q, optIdx)}
                          onReset={() => handleResetQuestion(q.id)}
                        />
                      ))}
                    </div>
                  )}
                </section>
              ))}

              <div className="lecture-pager">
                {prevLecture ? (
                  <button
                    type="button"
                    className="pager-btn"
                    onClick={() => handleJump(prevLecture.id)}
                  >
                    <div className="pager-label">
                      <ChevronLeft size={13} style={{ verticalAlign: 'middle' }} /> 上一集
                    </div>
                    <div className="pager-title">
                      {prevLecture.code}｜{prevLecture.title}
                    </div>
                  </button>
                ) : (
                  <div />
                )}
                {nextLecture ? (
                  <button
                    type="button"
                    className="pager-btn next"
                    onClick={() => handleJump(nextLecture.id)}
                  >
                    <div className="pager-label">
                      下一集 <ChevronRight size={13} style={{ verticalAlign: 'middle' }} />
                    </div>
                    <div className="pager-title">
                      {nextLecture.code}｜{nextLecture.title}
                    </div>
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </article>
          )}
        </main>
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        lectures={lectures}
        onJump={handleJump}
      />
    </div>
  );
}
