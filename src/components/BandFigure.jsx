import React from 'react';
import { questionsOf, tally } from '../lib/course.js';

const R = 17;
const RING = 2 * Math.PI * (R - 2);

const line = (f, from, to) => {
  const pts = [];
  for (let i = 0; i <= 60; i += 1) {
    const x = from + ((to - from) * i) / 60;
    pts.push(`${i ? 'L' : 'M'}${x.toFixed(1)},${f(x).toFixed(1)}`);
  }
  return pts.join(' ');
};

/* Curves share one 400 × 230 frame, k across and energy up. */
const free = (x) => 200 - 150 * ((x - 200) / 172) ** 2;
const lower = (x) => 178 - 46 * Math.sin((Math.PI * Math.abs(x - 200)) / 340) ** 2;
const upper = (x) => 34 + 46 * Math.sin((Math.PI * Math.abs(x - 200)) / 340) ** 2;
const valence = (x) => 158 + 46 * ((x - 200) / 160) ** 2;
const conduction = (x) => 82 - 46 * ((x - 200) / 160) ** 2;

const FIGURES = {
  6: {
    desc: '自由電子的能量拋物線',
    curves: [line(free, 20, 380)],
    fill: `${line(free, 58, 342)} Z`,
    at: [40, 76, 114, 156, 200, 244, 286, 324, 360].map((x) => [x, free(x)]),
  },
  7: {
    desc: '週期位能打開的兩條能帶',
    curves: [line(lower, 30, 370), line(upper, 30, 370)],
    fill: `${line(lower, 30, 370)} Z`,
    at: [
      [110, lower(110)],
      [290, lower(290)],
      [110, upper(110)],
      [290, upper(290)],
    ],
  },
  8: {
    desc: '半導體的價帶與導帶',
    curves: [line(valence, 40, 360), line(conduction, 40, 360)],
    fill: `${line(valence, 40, 360)} Z`,
    at: [
      [90, valence(90)],
      [200, valence(200)],
      [310, valence(310)],
      [130, conduction(130)],
      [270, conduction(270)],
    ],
  },
};

/** The chapter's own E–k picture. Its lectures sit on the curve as electrons and fill up. */
export default function BandFigure({ chapter, answers }) {
  const fig = FIGURES[chapter.n];
  return (
    <svg className="band" viewBox="0 0 400 230" role="group" aria-label={fig.desc}>
      <path className="band-fill" d={fig.fill} />
      {fig.curves.map((d) => (
        <path key={d} className="band-line" d={d} />
      ))}
      {chapter.lectures.map((lec, i) => {
        const [x, y] = fig.at[i];
        const t = tally(questionsOf(lec), answers);
        const full = t.done === t.total;
        return (
          <a
            key={lec.id}
            href={`#${lec.id}`}
            className="electron"
            data-full={full || undefined}
            aria-label={`${lec.code} ${lec.title}，已作答 ${t.done}/${t.total} 題`}
          >
            <title>{`${lec.code}｜${lec.title}`}</title>
            <circle className="electron-hit" cx={x} cy={y} r={R + 5} />
            <circle className="electron-body" cx={x} cy={y} r={R} />
            {t.done > 0 && !full && (
              <circle
                className="electron-ring"
                cx={x}
                cy={y}
                r={R - 2}
                strokeDasharray={`${(t.done / t.total) * RING} ${RING}`}
                transform={`rotate(-90 ${x} ${y})`}
              />
            )}
            <text x={x} y={y + 4.5}>
              {lec.code.match(/\d-\d/)[0]}
            </text>
          </a>
        );
      })}
    </svg>
  );
}
