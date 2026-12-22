import React, { useState, useMemo } from 'react';
import { Flame, ExternalLink } from 'lucide-react';
import { DisplayMath, MathText } from './MathText.jsx';

export default function ExamCramView({ lectures, onJumpToLecture }) {
  const [chapterFilter, setChapterFilter] = useState('all');

  const filtered = useMemo(() => {
    if (chapterFilter === 'all') return lectures;
    return lectures.filter((l) => String(l.chapter) === chapterFilter);
  }, [lectures, chapterFilter]);

  const totalHighlights = useMemo(
    () => filtered.reduce((sum, l) => sum + (l.examHighlights?.length || 0), 0),
    [filtered]
  );

  return (
    <div>
      <div className="hero-card">
        <div className="hero-pills">
          <span className="pill pill-warning">
            <Flame size={13} /> 考前速刷模式
          </span>
          <span className="pill">{filtered.length} 支影片</span>
          <span className="pill">{totalHighlights} 條考點與注意事項</span>
        </div>
        <h1 className="hero-title">老師點名考點、注意事項與核心公式總整理</h1>
        <p className="hero-overview">
          考前最後衝刺專用。直接把每一集黃建龍老師特別提醒的「會考／易錯／推導重點」和關鍵板書公式集中排好，點擊時間戳可直接跳回 YouTube 原片秒數確認。
        </p>
      </div>

      <div className="filter-row">
        {[
          { k: 'all', label: '全部範圍 (CH6–CH8)' },
          { k: '6', label: 'Chapter 6' },
          { k: '7', label: 'Chapter 7' },
          { k: '8', label: 'Chapter 8' },
        ].map((item) => (
          <button
            key={item.k}
            type="button"
            className={`filter-chip ${chapterFilter === item.k ? 'active' : ''}`}
            onClick={() => setChapterFilter(item.k)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {filtered.map((lec) => {
        const keyEquations = [];
        (lec.sections || []).forEach((sec) => {
          (sec.boardContent || []).forEach((b) => {
            if (b.type === 'equation') {
              keyEquations.push({ sectionTitle: sec.title, ...b });
            }
          });
        });

        return (
          <div className="section-card" key={lec.id}>
            <div className="section-header">
              <div>
                <div className="section-step">
                  {lec.code} · {lec.duration}
                </div>
                <h2 className="section-title">{lec.title}</h2>
              </div>
              <button
                type="button"
                className="btn-outline"
                onClick={() => onJumpToLecture(lec.id)}
              >
                打開完整教學
              </button>
            </div>

            {lec.examHighlights && lec.examHighlights.length > 0 && (
              <div className="exam-grid" style={{ marginBottom: 16 }}>
                {lec.examHighlights.map((h, i) => (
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
                          href={`${lec.youtubeUrl}&t=${h.seconds || 0}s`}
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
            )}

            {keyEquations.length > 0 && (
              <div className="board-wrapper" style={{ marginTop: 10 }}>
                <div className="board-header">
                  <span>本集核心板書公式速覽（{keyEquations.length} 條）</span>
                </div>
                {keyEquations.map((eq, idx) => (
                  <div className="board-item" key={idx}>
                    {eq.label && (
                      <div className="board-label">
                        <MathText text={eq.label} />
                      </div>
                    )}
                    <DisplayMath latex={eq.latex} />
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
