import React, { useContext, useMemo } from 'react';
import katex from 'katex';
import { fitMath } from '../lib/fitMath.js';
import { MarksContext, ScopeContext, rememberSource, textKey, tokenize } from '../lib/marks.js';

const cache = new Map();

/** Formula markup, drawn once per formula however often its text is shown again. */
function tex(src, displayMode) {
  const key = (displayMode ? 'D' : 'I') + src;
  if (!cache.has(key)) {
    let html;
    try {
      html = katex.renderToString(src, { displayMode, throwOnError: false, strict: false });
    } catch {
      html = src.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    }
    cache.set(key, { __html: html });
  }
  return cache.get(key);
}

/** The reader's marks on one text, plus the attributes that let a selection find it. */
function useMarks(source, tokens) {
  const scope = useContext(ScopeContext);
  const marks = useContext(MarksContext);
  return useMemo(() => {
    if (!scope || !source) return { ranges: [], attrs: null };
    const key = textKey(source);
    rememberSource(key, tokens);
    return {
      ranges: marks.get(`${scope.lec}|${key}`) || [],
      attrs: { 'data-mk': key, 'data-lec': scope.lec, 'data-sec': scope.sec },
    };
  }, [scope, marks, source, tokens]);
}

const markAt = (ranges, pos) => ranges.findLast?.((r) => r.s <= pos && pos < r.e)
  ?? [...ranges].reverse().find((r) => r.s <= pos && pos < r.e);

const Mark = ({ mark, children }) => (
  <mark data-c={mark.c} data-h={mark.id}>
    {children}
  </mark>
);

function renderText(text, from, ranges, key) {
  const cuts = new Set([0, text.length]);
  ranges.forEach((r) =>
    [r.s - from, r.e - from].forEach((p) => p > 0 && p < text.length && cuts.add(p))
  );
  const at = [...cuts].sort((a, b) => a - b);
  return at.slice(0, -1).map((p, i) => {
    const piece = text.slice(p, at[i + 1]);
    const mark = markAt(ranges, from + p);
    return mark ? (
      <Mark key={`${key}-${p}`} mark={mark}>
        {piece}
      </Mark>
    ) : (
      piece
    );
  });
}

function render(tokens, ranges, cursor) {
  return tokens.map((t, i) => {
    if (t.kids) {
      const Tag = t.type;
      return <Tag key={i}>{render(t.kids, ranges, cursor)}</Tag>;
    }
    const from = cursor.pos;
    if (t.type === 'text') {
      cursor.pos += t.text.length;
      return ranges.length ? renderText(t.text, from, ranges, i) : t.text;
    }
    cursor.pos += 1;
    const mark = markAt(ranges, from);
    const formula =
      t.type === 'display' ? (
        <div
          key={i}
          ref={fitMath}
          data-m=""
          className="math-scroll"
          dangerouslySetInnerHTML={tex(t.src, true)}
        />
      ) : (
        <span key={i} data-m="" dangerouslySetInnerHTML={tex(t.src, false)} />
      );
    return mark ? (
      <Mark key={i} mark={mark}>
        {formula}
      </Mark>
    ) : (
      formula
    );
  });
}

/** A formula on its own line. It is marked whole. */
export function DisplayMath({ latex }) {
  const source = `$$${latex || ''}$$`;
  const tokens = useMemo(() => [{ type: 'display', src: latex || '' }], [latex]);
  const { ranges, attrs } = useMarks(source, tokens);
  const mark = markAt(ranges, 0);
  return (
    <div className="math-line" {...attrs}>
      <div
        ref={fitMath}
        className="math-scroll"
        data-m=""
        data-c={mark?.c}
        data-h={mark?.id}
        dangerouslySetInnerHTML={tex(latex || '', true)}
      />
    </div>
  );
}

/**
 * Renders mixed Chinese/English prose containing $$...$$, $...$, **bold**, `code` and ~~strike~~,
 * with the reader's marks on it.
 */
export function MathText({ text }) {
  const source = text ? String(text) : '';
  const tokens = useMemo(() => tokenize(source), [source]);
  const { ranges, attrs } = useMarks(source, tokens);
  const nodes = useMemo(() => render(tokens, ranges, { pos: 0 }), [tokens, ranges]);
  return attrs ? <span {...attrs}>{nodes}</span> : <>{nodes}</>;
}

/** Like MathText, but lines that start with "- " become a real list. */
export function BlockText({ text, className }) {
  const blocks = useMemo(() => {
    const src = String(text || '');
    if (!/^- /m.test(src) || src.includes('$$')) return [{ text: src }];
    const out = [];
    src.split('\n').forEach((line) => {
      const prev = out[out.length - 1];
      if (line.startsWith('- ')) {
        if (prev?.list) prev.list.push(line.slice(2));
        else out.push({ list: [line.slice(2)] });
      } else if (line.trim()) {
        out.push({ text: line });
      }
    });
    return out;
  }, [text]);

  return (
    <div className={className}>
      {blocks.map((b, i) =>
        b.list ? (
          <ul key={i}>
            {b.list.map((li, j) => (
              <li key={j}>
                <MathText text={li} />
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            <MathText text={b.text} />
          </p>
        )
      )}
    </div>
  );
}
