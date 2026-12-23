import React from 'react';
import { CHAPTERS, questionsOf, stateOf, tally } from '../lib/course.js';

const shortCode = (code) => code.replace(/CH/g, '').replace(/\s*&\s*/, ' ');

/**
 * The course drawn as energy levels: one column per lecture, one level per pair of
 * questions, filled from the bottom up. Two dots per level, as Pauli allows.
 */
export default function LevelDiagram({ answers }) {
  return (
    <div className="levels">
      <div className="levels-plot">
        {CHAPTERS.map((ch) => (
          <div className="levels-ch" key={ch.n} style={{ flexGrow: ch.lectures.length }}>
            <div className="levels-cols">
              {ch.lectures.map((lec) => {
                const qs = questionsOf(lec);
                const t = tally(qs, answers);
                const rows = Math.ceil(qs.length / 2);
                return (
                  <a
                    key={lec.id}
                    className="level-col"
                    href={`#${lec.id}`}
                    title={`${lec.code}｜${lec.title}`}
                    aria-label={`${lec.code} ${lec.title}，答對 ${t.ok} 題，共 ${t.total} 題`}
                  >
                    <span className="level-stack">
                      {qs.map((q, i) => (
                        <i
                          key={q.id}
                          className="dot"
                          data-state={stateOf(q, answers)}
                          style={{ gridRow: rows - Math.floor(i / 2), gridColumn: (i % 2) + 1 }}
                        />
                      ))}
                    </span>
                    <span className="level-code">{shortCode(lec.code)}</span>
                  </a>
                );
              })}
            </div>
            <div className="levels-name">{ch.name}</div>
          </div>
        ))}
      </div>
      <p className="levels-key">
        <span><i className="dot" data-state="ok" />答對</span>
        <span><i className="dot" data-state="bad" />答錯</span>
        <span><i className="dot" data-state="none" />未作答</span>
        <span className="levels-hint">一欄是一集，一點是一題，由下往上填滿</span>
      </p>
    </div>
  );
}
