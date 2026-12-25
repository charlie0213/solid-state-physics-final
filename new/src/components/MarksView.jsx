import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, Trash2 } from 'lucide-react';
import { COLORS, markText } from '../lib/marks.js';
import { stripMarkup } from '../lib/text.js';
import ChapterFilter from './ChapterFilter.jsx';
import { MathText } from './MathText.jsx';
import SyncPanel from './SyncPanel.jsx';

const sectionOf = (lec, id) => lec.sections.find((s) => s.id === id);

export default function MarksView({ lectures, store, onOpen }) {
  const [query, setQuery] = useState('');
  const [chapter, setChapter] = useState('all');
  const [color, setColor] = useState('all');
  const [removed, setRemoved] = useState(null);
  const { list } = store;

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lectures
      .filter((l) => chapter === 'all' || String(l.chapter) === chapter)
      .map((lec) => ({
        lec,
        marks: list
          .filter((m) => {
            if (m.lec !== lec.id || (color !== 'all' && m.c !== color)) return false;
            const source = markText(m);
            const where = `${lec.code} ${lec.title} ${sectionOf(lec, m.sec)?.title || ''}`;
            return `${source} ${stripMarkup(source)} ${where}`.toLowerCase().includes(q);
          })
          .sort((a, b) => a.sec.localeCompare(b.sec) || a.at - b.at),
      }))
      .filter((g) => g.marks.length > 0);
  }, [lectures, list, query, chapter, color]);

  const shown = groups.reduce((n, g) => n + g.marks.length, 0);

  return (
    <>
      <header className="page-head">
        <h1>我的重點</h1>
        <p>
          {list.length > 0
            ? `共 ${list.length} 個重點。點一下重點就會回到原文。`
            : '在課程裡選取文字，再選一種顏色，畫過的內容就會收在這裡。'}
        </p>
      </header>

      <div className="page">
        <SyncPanel store={store} />

        {list.length === 0 ? (
          <div className="empty">
            <h2>還沒有畫重點</h2>
            <ol className="howto">
              <li>打開一集課程，用滑鼠拖曳選取文字。手機和平板是長按文字，再拉兩端調整範圍。</li>
              <li>選好後會出現三種顏色：重點、必背、不懂。按一下就畫好了，公式也可以畫。</li>
              <li>想改顏色或刪除，點一下畫過的地方。</li>
            </ol>
            <a className="btn btn-main" href="#home">
              選一集開始
            </a>
          </div>
        ) : (
          <>
            <label className="mark-search">
              <Search size={20} aria-hidden="true" />
              <input
                id="mark-query"
                type="search"
                aria-label="搜尋我的重點"
                placeholder="搜尋我的重點"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className="filters">
              <ChapterFilter value={chapter} onChange={setChapter} allLabel="全章節" />
              <div className="segments" role="group" aria-label="篩選顏色">
                {[{ id: 'all', name: '全部' }, ...COLORS].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={color === c.id}
                    onClick={() => setColor(c.id)}
                  >
                    {c.id !== 'all' && <i data-c={c.id} />}
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {shown === 0 && (
              <div className="empty">
                <h2>找不到符合的重點</h2>
                <p>換個關鍵字，或把章節和顏色改回全部。</p>
              </div>
            )}

            {groups.map(({ lec, marks }) => (
              <section className="mark-group" data-ch={lec.chapter} key={lec.id}>
                <h2>
                  <small>{lec.code}</small>
                  {lec.title}
                </h2>
                <ul>
                  {marks.map((m) => (
                    <li key={m.id}>
                      <a href={`#${m.sec || lec.id}`} onClick={() => onOpen(m.id)}>
                        <span className="mark-text">
                          {m.parts.map((p, i) => (
                            <span key={i}>
                              <mark data-c={m.c}>
                                <MathText text={p.t.trim()} />
                              </mark>
                            </span>
                          ))}
                        </span>
                        <span className="mark-where">
                          <MathText text={sectionOf(lec, m.sec)?.title || '考點與總覽'} />
                          <ArrowRight size={16} aria-hidden="true" />
                        </span>
                      </a>
                      <button
                        type="button"
                        className="tool-btn"
                        aria-label="刪除這個重點"
                        onClick={() => {
                          store.remove(m);
                          setRemoved(m);
                        }}
                      >
                        <Trash2 size={18} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        )}

        {removed && (
          <div className="markbar" role="status">
            <span>已刪除重點</span>
            <button
              type="button"
              onClick={() => {
                store.restore(removed);
                setRemoved(null);
              }}
            >
              復原
            </button>
            <button type="button" onClick={() => setRemoved(null)}>
              關閉
            </button>
          </div>
        )}
      </div>
    </>
  );
}
