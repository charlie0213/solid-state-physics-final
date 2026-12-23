import React from 'react';
import { BlockText, DisplayMath, MathText } from './MathText.jsx';
import InteractiveWidget from './InteractiveWidgets.jsx';

function Body({ item }) {
  switch (item.type) {
    case 'equation':
      return <DisplayMath latex={item.latex} />;
    case 'derivation':
      return (
        <ol className="steps">
          {(item.steps || []).map((st, i) => (
            <li key={i}>
              {st.text && (
                <div>
                  <MathText text={st.text} />
                </div>
              )}
              {st.latex && <DisplayMath latex={st.latex} />}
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
      return <div className="figure" dangerouslySetInnerHTML={{ __html: item.svg || '' }} />;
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
