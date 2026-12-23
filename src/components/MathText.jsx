import React, { useMemo } from 'react';
import katex from 'katex';

export function DisplayMath({ latex, className = '' }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex || '', {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return `<span class="math-err">${latex}</span>`;
    }
  }, [latex]);

  return (
    <div
      className={`math-scroll ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

const TOKEN = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$|\*\*((?:\$[^$\n]*\$|[\s\S])+?)\*\*|`([^`\n]+)`|~~([^\n]+?)~~/g;

function tex(src, displayMode, key) {
  let html = '';
  try {
    html = katex.renderToString(src, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    html = src;
  }
  return displayMode ? (
    <div key={key} className="math-scroll" dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    <span key={key} dangerouslySetInnerHTML={{ __html: html }} />
  );
}

function parse(str) {
  const out = [];
  let last = 0;
  for (const m of str.matchAll(TOKEN)) {
    if (m.index > last) out.push(str.slice(last, m.index));
    const k = m.index;
    if (m[1] !== undefined) out.push(tex(m[1], true, k));
    else if (m[2] !== undefined) out.push(tex(m[2], false, k));
    else if (m[3] !== undefined) out.push(<strong key={k}>{parse(m[3])}</strong>);
    else if (m[4] !== undefined) out.push(<code key={k}>{parse(m[4])}</code>);
    else out.push(<del key={k}>{parse(m[5])}</del>);
    last = m.index + m[0].length;
  }
  if (last < str.length) out.push(str.slice(last));
  return out;
}

/**
 * Renders mixed Chinese/English prose containing $$...$$, $...$, **bold**, `code` and ~~strike~~.
 */
export function MathText({ text }) {
  const nodes = useMemo(() => (text ? parse(String(text)) : []), [text]);
  return <>{nodes}</>;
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
