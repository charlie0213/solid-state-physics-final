import React, { useState, useMemo } from 'react';
import { BookX, Trash2 } from 'lucide-react';
import QuizCard from './QuizCard.jsx';

export default function MistakeNotebook({
  lectures,
  mistakes,
  onClearMastered,
  onClearAll,
}) {
  const [chapterFilter, setChapterFilter] = useState('all');
  const [retryAnswers, setRetryAnswers] = useState({});

  const mistakeItems = useMemo(() => {
    const set = new Set(mistakes);
    const items = [];
    lectures.forEach((lec) => {
      if (chapterFilter !== 'all' && String(lec.chapter) !== chapterFilter) return;
      (lec.sections || []).forEach((sec) => {
        (sec.quiz || []).forEach((q) => {
          if (set.has(q.id)) {
            items.push({
              question: q,
              origin: `${lec.code} · ${sec.title}`,
              lectureId: lec.id,
            });
          }
        });
      });
    });
    return items;
  }, [lectures, mistakes, chapterFilter]);

  return (
    <div>
      <div className="hero-card">
        <div className="hero-pills">
          <span className="pill pill-warning">
            <BookX size={13} /> 錯題本
          </span>
          <span className="pill">共 {mistakes.length} 題待複習</span>
        </div>
        <h1 className="hero-title">答錯的觀念題自動收錄在這裡</h1>
        <p className="hero-overview">
          錯題紀錄儲存在你的瀏覽器本機（localStorage）。重新作答答對後，可以一鍵「標記已掌握」把它移出錯題本。
        </p>
        {mistakes.length > 0 && (
          <div className="hero-footer">
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              目前篩選顯示 {mistakeItems.length} 題
            </span>
            <button type="button" className="btn-outline" onClick={onClearAll}>
              <Trash2 size={14} /> 清空全部錯題
            </button>
          </div>
        )}
      </div>

      <div className="filter-row">
        {[
          { k: 'all', label: '全部章節' },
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

      {mistakeItems.length === 0 ? (
        <div className="empty-state">
          <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>
            {mistakes.length === 0 ? '目前沒有錯題 🎉' : '這個章節目前沒有錯題'}
          </p>
          <p style={{ fontSize: 14, margin: 0 }}>
            {mistakes.length === 0
              ? '繼續在各章節讀完小段落並作答，答錯的題目會自動出現在這裡供你考前複習。'
              : `其他章節仍有 ${mistakes.length} 題待複習，可切換上方篩選查看。`}
          </p>
        </div>
      ) : (
        mistakeItems.map((item) => (
          <QuizCard
            key={item.question.id}
            question={item.question}
            showOrigin={item.origin}
            selectedIndex={retryAnswers[item.question.id]}
            onSelect={(optIdx) =>
              setRetryAnswers((prev) => ({ ...prev, [item.question.id]: optIdx }))
            }
            onReset={() =>
              setRetryAnswers((prev) => {
                const next = { ...prev };
                delete next[item.question.id];
                return next;
              })
            }
            onMastered={() => {
              onClearMastered(item.question.id);
              setRetryAnswers((prev) => {
                const next = { ...prev };
                delete next[item.question.id];
                return next;
              });
            }}
          />
        ))
      )}
    </div>
  );
}
