import React from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { MathText } from './MathText.jsx';

const KEYS = ['A', 'B', 'C', 'D', 'E'];

export default function QuizCard({
  question,
  index,
  selectedIndex,
  onSelect,
  onReset,
  showOrigin,
  onMastered,
}) {
  const answered = selectedIndex !== undefined && selectedIndex !== null;
  const isCorrect = answered && selectedIndex === question.answerIndex;

  return (
    <div className="quiz-card">
      {showOrigin && (
        <div
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            color: 'var(--primary)',
            marginBottom: 6,
          }}
        >
          {showOrigin}
        </div>
      )}
      <div className="quiz-q">
        {index !== undefined ? `Q${index + 1}. ` : ''}
        <MathText text={question.question} />
      </div>
      <div className="quiz-options">
        {question.options.map((opt, optIdx) => {
          let cls = 'quiz-opt';
          if (answered) {
            if (optIdx === question.answerIndex) cls += ' correct';
            else if (optIdx === selectedIndex) cls += ' wrong';
          }
          return (
            <button
              key={optIdx}
              type="button"
              className={cls}
              disabled={answered}
              onClick={() => onSelect(optIdx)}
            >
              <span className="opt-key">{KEYS[optIdx] || optIdx + 1}.</span>
              <span style={{ flex: 1 }}>
                <MathText text={opt} />
              </span>
              {answered && optIdx === question.answerIndex && (
                <CheckCircle2 size={18} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} />
              )}
              {answered && optIdx === selectedIndex && optIdx !== question.answerIndex && (
                <XCircle size={18} color="var(--danger)" style={{ flexShrink: 0, marginTop: 2 }} />
              )}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className={`quiz-feedback ${isCorrect ? 'ok' : 'bad'}`}>
          <div className="quiz-feedback-head">
            {isCorrect ? '答對了！觀念很清楚。' : `這題再確認一下，正確答案是 ${KEYS[question.answerIndex]}。`}
          </div>
          <div>
            <MathText text={question.explanation} />
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            {onReset && (
              <button type="button" className="btn-outline" onClick={onReset}>
                <RotateCcw size={13} /> 重做此題
              </button>
            )}
            {onMastered && isCorrect && (
              <button type="button" className="btn-primary" onClick={onMastered}>
                <CheckCircle2 size={14} /> 標記已掌握並移出錯題本
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
