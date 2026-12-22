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
    } catch (e) {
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

/**
 * Renders mixed Chinese/English prose containing inline $...$ or display $$...$$ LaTeX.
 * Keeps escaping simple and safe.
 */
export function MathText({ text }) {
  const parts = useMemo(() => {
    if (!text) return [];
    const str = String(text);
    const tokens = [];
    const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
    let last = 0;
    let match;
    while ((match = regex.exec(str)) !== null) {
      if (match.index > last) {
        tokens.push({ type: 'text', value: str.slice(last, match.index) });
      }
      if (match[1] !== undefined) {
        tokens.push({ type: 'display', value: match[1] });
      } else {
        tokens.push({ type: 'inline', value: match[2] });
      }
      last = match.index + match[0].length;
    }
    if (last < str.length) {
      tokens.push({ type: 'text', value: str.slice(last) });
    }
    return tokens;
  }, [text]);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.type === 'text') {
          return <React.Fragment key={idx}>{part.value}</React.Fragment>;
        }
        const displayMode = part.type === 'display';
        let html = '';
        try {
          html = katex.renderToString(part.value, {
            displayMode,
            throwOnError: false,
            strict: false,
          });
        } catch {
          html = part.value;
        }
        if (displayMode) {
          return (
            <div
              key={idx}
              className="math-scroll"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return (
          <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />
        );
      })}
    </>
  );
}
