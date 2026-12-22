import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchModal({ open, onClose, lectures, onJump }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits = [];
    lectures.forEach((lec) => {
      (lec.examHighlights || []).forEach((h) => {
        const hay = `${h.title} ${h.detail} ${h.tag}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            lectureId: lec.id,
            sectionId: null,
            meta: `${lec.code} · 考點提醒`,
            title: h.title,
            snippet: h.detail,
          });
        }
      });
      (lec.sections || []).forEach((sec) => {
        const plain = Array.isArray(sec.plainExplanation)
          ? sec.plainExplanation.join(' ')
          : String(sec.plainExplanation || '');
        const tips = (sec.teacherTips || []).join(' ');
        const hay = `${sec.title} ${plain} ${tips}`.toLowerCase();
        if (hay.includes(q)) {
          const idx = plain.toLowerCase().indexOf(q);
          const snippet =
            idx >= 0
              ? plain.slice(Math.max(0, idx - 24), idx + 80)
              : plain.slice(0, 90);
          hits.push({
            lectureId: lec.id,
            sectionId: sec.id,
            meta: `${lec.code} · 課程段落`,
            title: sec.title,
            snippet: snippet + '…',
          });
        }
      });
    });
    return hits.slice(0, 30);
  }, [query, lectures]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-wrap">
          <Search size={18} color="var(--text-soft)" />
          <input
            ref={inputRef}
            className="search-input"
            placeholder="搜尋概念、名詞、考點（例：Fermi、Bloch、effective mass、布里淵區）..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="icon-btn"
            style={{ padding: '4px 7px', border: 'none' }}
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>
        <div className="search-results">
          {!query.trim() ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-soft)', fontSize: 13.5 }}>
              輸入關鍵字搜尋全 18 集內容、公式說明與老師考點提醒。
            </div>
          ) : results.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-soft)', fontSize: 13.5 }}>
              找不到符合「{query}」的內容。
            </div>
          ) : (
            results.map((hit, idx) => (
              <button
                key={idx}
                type="button"
                className="search-hit"
                onClick={() => {
                  onJump(hit.lectureId, hit.sectionId);
                  onClose();
                }}
              >
                <div className="search-hit-meta">{hit.meta}</div>
                <div className="search-hit-title">{hit.title}</div>
                <div className="search-hit-snippet">{hit.snippet}</div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
