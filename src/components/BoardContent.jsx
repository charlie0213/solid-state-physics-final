import React from 'react';
import { PenTool } from 'lucide-react';
import { DisplayMath, MathText } from './MathText.jsx';
import InteractiveWidget from './InteractiveWidgets.jsx';

export default function BoardContent({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="board-wrapper">
      <div className="board-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <PenTool size={15} />
          完整板書重排（KaTeX ＋ 清晰圖解）
        </span>
        <span style={{ fontSize: 11.5, opacity: 0.8 }}>左右可滑動檢視長公式</span>
      </div>

      {items.map((item, idx) => {
        if (item.type === 'equation') {
          return (
            <div className="board-item" key={idx}>
              {item.label && (
                <div className="board-label">
                  <MathText text={item.label} />
                </div>
              )}
              <DisplayMath latex={item.latex} />
              {item.note && (
                <div className="board-note" style={{ marginTop: 6 }}>
                  <MathText text={item.note} />
                </div>
              )}
            </div>
          );
        }

        if (item.type === 'derivation') {
          return (
            <div className="board-item" key={idx}>
              {item.label && (
                <div className="board-label">
                  <MathText text={item.label} />
                </div>
              )}
              <div className="board-steps">
                {(item.steps || []).map((st, sIdx) => (
                  <div className="board-step-row" key={sIdx}>
                    {st.text && (
                      <div className="board-step-text">
                        {sIdx + 1}. <MathText text={st.text} />
                      </div>
                    )}
                    {st.latex && <DisplayMath latex={st.latex} />}
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (item.type === 'note') {
          return (
            <div className="board-item" key={idx}>
              {item.label && (
                <div className="board-label">
                  <MathText text={item.label} />
                </div>
              )}
              <div className="board-note">
                <MathText text={item.text} />
              </div>
            </div>
          );
        }

        if (item.type === 'table') {
          return (
            <div className="board-item" key={idx}>
              {item.label && (
                <div className="board-label">
                  <MathText text={item.label} />
                </div>
              )}
              <div className="board-table-wrap">
                <table className="board-table">
                  <thead>
                    <tr>
                      {(item.headers || []).map((h, hIdx) => (
                        <th key={hIdx}>
                          <MathText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(item.rows || []).map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>
                            <MathText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }

        if (item.type === 'diagram') {
          return (
            <div className="board-item" key={idx}>
              {item.label && (
                <div className="board-label">
                  <MathText text={item.label} />
                </div>
              )}
              <div
                className="diagram-box"
                dangerouslySetInnerHTML={{ __html: item.svg || '' }}
              />
              {item.caption && (
                <div className="diagram-caption">
                  <MathText text={item.caption} />
                </div>
              )}
            </div>
          );
        }

        if (item.type === 'interactive') {
          return (
            <div className="board-item" key={idx}>
              <InteractiveWidget widget={item.widget} />
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
