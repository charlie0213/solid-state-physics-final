import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { markText } from '../lib/marks.js';
import { stripMarkup } from '../lib/text.js';
import { MathText } from './MathText.jsx';

const MAX_SHOWN = 40;

export default function SearchModal({ open, onClose, lectures, marks, onOpenMark }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const dialogRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (open && !d.open) {
      d.showModal();
      inputRef.current?.focus();
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) setQuery('');
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits = [];
    marks.forEach((m) => {
      const lec = lectures.find((l) => l.id === m.lec);
      const source = markText(m);
      if (!lec || !`${source} ${stripMarkup(source)}`.toLowerCase().includes(q)) return;
      hits.push({
        markId: m.id,
        lectureId: lec.id,
        sectionId: m.sec || null,
        meta: `${lec.code}｜我的重點`,
        title: source,
        snippet: '',
      });
    });
    lectures.forEach((lec) => {
      const ov = String(lec.overview || '');
      if (`${lec.code} ${lec.title} ${ov}`.toLowerCase().includes(q)) {
        hits.push({
          lectureId: lec.id,
          sectionId: null,
          meta: `${lec.code}｜本集總覽`,
          title: lec.title,
          snippet: stripMarkup(ov).slice(0, 100) + '…',
        });
      }
      (lec.examHighlights || []).forEach((h) => {
        const hay = `${h.title} ${h.detail} ${h.tag}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            lectureId: lec.id,
            sectionId: null,
            meta: `${lec.code}｜考點提醒`,
            title: h.title,
            snippet: stripMarkup(h.detail).slice(0, 110),
          });
        }
      });
      (lec.sections || []).forEach((sec) => {
        const plain = Array.isArray(sec.plainExplanation)
          ? sec.plainExplanation.join(' ')
          : String(sec.plainExplanation || '');
        const tips = (sec.teacherTips || []).join(' ');
        const boardText = (sec.boardContent || [])
          .map((b) => [b.label, b.note, b.text, b.caption].filter(Boolean).join(' '))
          .join(' ');
        const hay = `${sec.title} ${plain} ${tips} ${boardText}`.toLowerCase();
        if (hay.includes(q)) {
          const cleanPlain = stripMarkup(`${plain} ${boardText}`);
          const idx = cleanPlain.toLowerCase().indexOf(q);
          const snippet =
            idx >= 0
              ? cleanPlain.slice(Math.max(0, idx - 24), idx + 82)
              : cleanPlain.slice(0, 96);
          hits.push({
            lectureId: lec.id,
            sectionId: sec.id,
            meta: `${lec.code}｜課程段落`,
            title: sec.title,
            snippet: snippet + '…',
          });
        }
      });
    });
    return hits;
  }, [query, lectures, marks]);

  const q = query.trim();

  return (
    <dialog
      ref={dialogRef}
      className="search"
      aria-label="搜尋"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      <div className="search-in">
        <div className="search-bar">
          <Search size={20} aria-hidden="true" />
          <input
            ref={inputRef}
            aria-label="搜尋全部內容"
            placeholder="搜尋概念、名詞、考點、板書說明"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="tool-btn" onClick={onClose} aria-label="關閉搜尋">
            <X size={20} />
          </button>
        </div>
        <div className="search-results">
          {!q ? (
            <p className="search-msg">輸入關鍵字搜尋全 18 集內容、公式說明與老師考點提醒。</p>
          ) : results.length === 0 ? (
            <p className="search-msg">找不到符合「{query}」的內容。</p>
          ) : (
            <>
              <p className="search-msg">
                找到 {results.length} 筆{results.length > MAX_SHOWN && `，顯示前 ${MAX_SHOWN} 筆`}
              </p>
              {results.slice(0, MAX_SHOWN).map((hit, i) => (
                <a
                  key={i}
                  className="hit"
                  href={`#${hit.sectionId || hit.lectureId}`}
                  onClick={() => {
                    if (hit.markId) onOpenMark(hit.markId);
                    onClose();
                  }}
                >
                  <span className="hit-meta">{hit.meta}</span>
                  <span className="hit-title">
                    <MathText text={hit.title} />
                  </span>
                  <span className="hit-snippet">{hit.snippet}</span>
                </a>
              ))}
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
