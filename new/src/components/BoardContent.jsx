import React, { useRef } from 'react';
import { Maximize2, X } from 'lucide-react';
import { BlockText, DisplayMath, MathText } from './MathText.jsx';
import InteractiveWidget from './InteractiveWidgets.jsx';

/** The lecture files write a step as a bare formula, or with its words under one of several keys. */
function normalizeStep(step) {
  if (typeof step === 'string') return { latex: step };
  return {
    text: step.text || step.title || step.desc || step.note,
    latex: step.latex,
    after: step.explain,
  };
}

/** Diagrams fit the screen; on phones a button opens them large enough to read the labels. */
function Diagram({ svg, label }) {
  const dialog = useRef(null);
  const html = { __html: svg || '' };
  return (
    <>
      <div className="figure" dangerouslySetInnerHTML={html} />
      <button type="button" className="btn zoom-open" onClick={() => dialog.current.showModal()}>
        <Maximize2 size={16} aria-hidden="true" /> 放大看圖
      </button>
      <dialog
        ref={dialog}
        className="zoom"
        aria-label={label || '放大圖'}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <button type="button" className="btn" onClick={() => dialog.current.close()}>
          <X size={18} aria-hidden="true" /> 關閉
        </button>
        <div className="figure" dangerouslySetInnerHTML={html} />
      </dialog>
    </>
  );
}

function Body({ item }) {
  switch (item.type) {
    case 'equation':
      return <DisplayMath latex={item.latex} />;
    case 'derivation':
      return (
        <ol className="steps">
          {(item.steps || []).map(normalizeStep).map((st, i) => (
            <li key={i}>
              {st.text && (
                <div className={/^Step/.test(st.text) ? undefined : 'step-count'}>
                  <MathText text={st.text} />
                </div>
              )}
              {st.latex && <DisplayMath latex={st.latex} />}
              {st.after && (
                <div className="board-note">
                  <MathText text={st.after} />
                </div>
              )}
            </li>
          ))}
        </ol>
      );
    case 'note':
      return <BlockText className="board-text" text={item.text} />;
    case 'table':
      return (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {(item.headers || []).map((h, i) => (
                  <th key={i}>
                    <MathText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(item.rows || []).map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'diagram':
      return <Diagram svg={item.svg} label={item.label} />;
    case 'interactive':
      return <InteractiveWidget widget={item.widget} />;
    default:
      return null;
  }
}

export default function BoardContent({ items }) {
  if (!items?.length) return null;
  return (
    <div className="board">
      <h3>完整板書重排</h3>
      {items.map((item, i) => {
        const label = item.label || item.title;
        const note = item.note || item.caption;
        return (
          <div className="board-item" data-type={item.type} key={i}>
            {label && (
              <h4>
                <MathText text={label} />
              </h4>
            )}
            <Body item={item} />
            {note && <BlockText className="board-note" text={note} />}
          </div>
        );
      })}
    </div>
  );
}
