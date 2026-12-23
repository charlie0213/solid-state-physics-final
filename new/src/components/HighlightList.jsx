import React from 'react';
import { Play } from 'lucide-react';
import { highlightKind, videoAt } from '../lib/course.js';
import { MathText } from './MathText.jsx';

export function TimeLink({ lecture, seconds, children }) {
  return (
    <a
      className="time"
      href={videoAt(lecture, seconds)}
      target="_blank"
      rel="noreferrer"
      title="在 YouTube 從這裡開始看"
    >
      <Play size={11} fill="currentColor" aria-hidden="true" />
      {children}
    </a>
  );
}

export default function HighlightList({ lecture }) {
  if (!lecture.examHighlights?.length) return null;
  return (
    <ul className="points">
      {lecture.examHighlights.map((h, i) => (
        <li key={i} data-kind={highlightKind(h.tag)}>
          <div className="point-side">
            <span className="tag">{h.tag || '重點'}</span>
            {h.timestamp && (
              <TimeLink lecture={lecture} seconds={h.seconds || 0}>
                {h.timestamp}
              </TimeLink>
            )}
          </div>
          <div>
            <h3>
              <MathText text={h.title} />
            </h3>
            <p>
              <MathText text={h.detail} />
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
