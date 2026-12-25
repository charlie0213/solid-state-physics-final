import React from 'react';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { ALL_QUESTIONS, CHAPTERS, lectures, questionsOf, tally } from '../lib/course.js';
import BandFigure from './BandFigure.jsx';
import SyncPanel from './SyncPanel.jsx';

export default function HomeView({ store }) {
  const { answers, readSections, lastLecture } = store.progress;
  const all = tally(ALL_QUESTIONS, answers);
  const pct = Math.round((all.done / all.total) * 100);
  const resume = lectures.find((l) => l.id === lastLecture);
  const start = resume || lectures[0];

  return (
    <div className="home">
      <header className="home-top">
        <div>
          <h1>固態物理（一）期末考</h1>
          <p>CH6-1 ～ CH8-5，成大黃建龍老師全 18 集</p>
        </div>
        <div className="home-progress">
          <p>
            測驗進度 {all.done}/{all.total} 題（{pct}%）{all.done > 0 && `，答對 ${all.ok} 題`}
          </p>
          <div className="meter">
            <i style={{ width: `${pct}%` }} />
          </div>
        </div>
        <a className="resume" data-ch={start.chapter} href={`#${start.id}`}>
          <span>{resume ? '繼續讀' : '從第一集開始'}</span>
          <strong>
            {start.code}　{start.title}
          </strong>
          <ArrowRight size={22} aria-hidden="true" />
        </a>
      </header>

      <SyncPanel store={store} />

      <div className="chapters">
        {CHAPTERS.map((ch) => (
          <section className="chapter" data-ch={ch.n} key={ch.n}>
            <div className="chapter-cover">
              <h2>
                <small>Chapter {ch.n}</small>
                {ch.name}
              </h2>
              <BandFigure chapter={ch} answers={answers} />
            </div>
            <ul className="lec-list">
              {ch.lectures.map((lec) => {
                const t = tally(questionsOf(lec), answers);
                const read = lec.sections.filter((s) => readSections[s.id]).length;
                return (
                  <li key={lec.id}>
                    <a href={`#${lec.id}`}>
                      <span className="lec-code">
                        {lec.code}
                        {t.done === t.total && <CircleCheck size={17} aria-label="題目全部作答" />}
                      </span>
                      <span className="lec-title">{lec.title}</span>
                      <span className="lec-meta">
                        {lec.duration}　已讀 {read}/{lec.sections.length} 段　作答 {t.done}/{t.total} 題
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
