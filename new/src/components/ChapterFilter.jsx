import React from 'react';

export default function ChapterFilter({ value, onChange, allLabel }) {
  const items = [
    ['all', allLabel],
    ['6', 'Chapter 6'],
    ['7', 'Chapter 7'],
    ['8', 'Chapter 8'],
  ];
  return (
    <div className="segments" role="group" aria-label="篩選章節">
      {items.map(([k, label]) => (
        <button key={k} type="button" aria-pressed={value === k} onClick={() => onChange(k)}>
          {label}
        </button>
      ))}
    </div>
  );
}
