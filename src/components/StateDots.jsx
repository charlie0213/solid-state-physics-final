import React from 'react';
import { stateOf } from '../lib/course.js';

const LABEL = { none: '未作答', ok: '答對', bad: '答錯' };

/** One dot per question. With onPick each dot is a button that jumps to its question. */
export default function StateDots({ questions, answers, onPick }) {
  return (
    <span className="dots">
      {questions.map((q, i) => {
        const s = stateOf(q, answers);
        return onPick ? (
          <button
            key={q.id}
            type="button"
            className="dot-btn"
            onClick={() => onPick(q.id)}
            aria-label={`第 ${i + 1} 題，${LABEL[s]}`}
          >
            <i className="dot" data-state={s} />
          </button>
        ) : (
          <i key={q.id} className="dot" data-state={s} />
        );
      })}
    </span>
  );
}
