import React from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { BlockText, MathText } from './MathText.jsx';

const KEYS = ['A', 'B', 'C', 'D', 'E'];

export default function QuizCard({
  question,
  chapter,
  index,
  origin,
  selectedIndex,
  onSelect,
  onReset,
  onMastered,
}) {
  const answered = selectedIndex !== undefined && selectedIndex !== null;
  const isCorrect = answered && selectedIndex === question.answerIndex;

  const optionState = (i) => {
    if (!answered) return undefined;
    if (i === question.answerIndex) return 'ok';
    return i === selectedIndex ? 'bad' : 'rest';
  };

  return (
    <div className="q" id={question.id} data-ch={chapter}>
      {origin && <div className="q-origin">{origin}</div>}
      <div className="q-text">
        {index !== undefined && <span className="q-n">Q{index + 1}</span>}
        <div>
          <MathText text={question.question} />
        </div>
      </div>
      <div className="q-opts">
        {question.options.map((opt, i) => {
          const s = optionState(i);
          return (
            <button key={i} type="button" data-state={s} disabled={answered} onClick={() => onSelect(i)}>
              <span className="q-key">
                {s === 'ok' ? (
                  <Check size={16} strokeWidth={3} aria-label="正確答案" />
                ) : s === 'bad' ? (
                  <X size={16} strokeWidth={3} aria-label="你的答案，錯誤" />
                ) : (
                  KEYS[i] || i + 1
                )}
              </span>
              <span className="q-opt-text">
                <MathText text={opt} />
              </span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="q-feedback" data-state={isCorrect ? 'ok' : 'bad'} role="status">
          <strong>
            {isCorrect
              ? '答對了！觀念很清楚。'
              : `這題再確認一下，正確答案是 ${KEYS[question.answerIndex]}。`}
          </strong>
          <BlockText text={question.explanation} />
          <div className="q-actions">
            <button type="button" className="btn" onClick={onReset}>
              <RotateCcw size={14} aria-hidden="true" /> 重做此題
            </button>
            {onMastered && isCorrect && (
              <button type="button" className="btn btn-main" onClick={onMastered}>
                標記已掌握並移出錯題本
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
