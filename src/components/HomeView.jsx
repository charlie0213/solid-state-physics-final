import React from 'react';
import { ALL_QUESTIONS, CHAPTERS, lectures, questionsOf, tally } from '../lib/course.js';
import LevelDiagram from './LevelDiagram.jsx';
import StateDots from './StateDots.jsx';

export default function HomeView({ answers, readSections, lastLecture }) {
  const all = tally(ALL_QUESTIONS, answers);
  const resume = lectures.find((l) => l.id === lastLecture);

  return (
    <>
      <section className="field home-hero">
        <div className="wrap">
          <div className="home-head">
            <div>
              <h1>固態物理（一）期末考</h1>
              <p>CH6-1 ～ CH8-5，成大黃建龍老師全 18 集</p>
            </div>
            <div className="home-actions">
              <a className="btn btn-solid" href={`#${resume ? resume.id : lectures[0].id}`}>
                {resume ? `繼續讀 ${resume.code}` : `從 ${lectures[0].code} 開始`}
              </a>
              <a className="btn" href="#cram">
                考前速刷
              </a>
            </div>
          </div>
          <LevelDiagram answers={answers} />
          <p className="home-tally">
            測驗進度 {all.done}/{all.total} 題（{Math.round((all.done / all.total) * 100)}%）
            {all.done > 0 && `，答對 ${all.ok} 題`}
          </p>
        </div>
      </section>

      <div className="wrap">
        {CHAPTERS.map((ch) => (
          <section className="chapter" key={ch.n}>
            <header>
              <h2>
                <span className="num">Chapter {ch.n}</span>
                {ch.name}
              </h2>
              <p>{ch.en}</p>
            </header>
            <ul>
              {ch.lectures.map((lec) => {
                const qs = questionsOf(lec);
                const read = lec.sections.filter((s) => readSections[s.id]).length;
                return (
                  <li key={lec.id}>
                    <a className="lec-row" href={`#${lec.id}`}>
                      <span className="num lec-code">{lec.code}</span>
                      <span className="lec-title">{lec.title}</span>
                      <span className="lec-meta">
                        <span>{lec.duration}</span>
                        <span>
                          已讀 {read}/{lec.sections.length} 段
                        </span>
                        <StateDots questions={qs} answers={answers} />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
