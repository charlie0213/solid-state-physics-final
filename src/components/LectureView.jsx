import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ListTree, Play, X } from 'lucide-react';
import { CHAPTERS, lectures, questionsOf, tally, toSeconds, videoAt } from '../lib/course.js';
import { MathText } from './MathText.jsx';
import BoardContent from './BoardContent.jsx';
import HighlightList, { TimeLink } from './HighlightList.jsx';
import QuizCard from './QuizCard.jsx';
import StateDots from './StateDots.jsx';

const jumpTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

/** Id of the section currently at the top of the reading area. */
function useCurrentSection(sections) {
  const [current, setCurrent] = useState(null);
  useEffect(() => {
    const seen = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id)));
        setCurrent(sections.find((s) => seen.has(s.id))?.id ?? null);
      },
      { rootMargin: '-25% 0px -70% 0px' }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);
  return current;
}

function Outline({ lecture, current, answers, readSections, onPick }) {
  return (
    <ol className="outline">
      {lecture.sections.map((sec, i) => (
        <li key={sec.id} aria-current={current === sec.id ? 'true' : undefined}>
          <button type="button" className="outline-link" onClick={() => onPick(sec.id)}>
            <span className="outline-n num">
              {readSections[sec.id] ? <Check size={15} strokeWidth={3} aria-label="已讀完" /> : i + 1}
            </span>
            <span>
              <MathText text={sec.title} />
            </span>
          </button>
          <StateDots questions={sec.quiz || []} answers={answers} onPick={onPick} />
        </li>
      ))}
    </ol>
  );
}

export default function LectureView({
  lecture,
  answers,
  readSections,
  onSelect,
  onReset,
  onToggleRead,
}) {
  const sheet = useRef(null);
  const current = useCurrentSection(lecture.sections);
  const at = lectures.indexOf(lecture);
  const prev = lectures[at - 1];
  const next = lectures[at + 1];
  const t = tally(questionsOf(lecture), answers);
  const currentNo = lecture.sections.findIndex((s) => s.id === current) + 1;

  const outline = (onPick) => (
    <Outline
      lecture={lecture}
      current={current}
      answers={answers}
      readSections={readSections}
      onPick={onPick}
    />
  );

  return (
    <article>
      <header className="field lec-hero">
        <div className="wrap">
          <div className="lec-switch">
            <label>
              <span className="sr-only">換一集</span>
              <select
                className="num"
                value={lecture.id}
                onChange={(e) => {
                  window.location.hash = e.target.value;
                }}
              >
                {CHAPTERS.map((ch) => (
                  <optgroup key={ch.n} label={`Chapter ${ch.n}｜${ch.name}`}>
                    {ch.lectures.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.code}｜{l.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            {prev && (
              <a className="btn btn-icon" href={`#${prev.id}`} aria-label={`上一集 ${prev.code}`}>
                <ArrowLeft size={18} />
              </a>
            )}
            {next && (
              <a className="btn btn-icon" href={`#${next.id}`} aria-label={`下一集 ${next.code}`}>
                <ArrowRight size={18} />
              </a>
            )}
          </div>
          <h1>{lecture.title}</h1>
          <div className="lec-facts">
            <a className="btn btn-solid" href={videoAt(lecture)} target="_blank" rel="noreferrer">
              <Play size={14} fill="currentColor" aria-hidden="true" />
              開啟 YouTube 原片
            </a>
            <span>片長 {lecture.duration}</span>
            {lecture.date && <span>{lecture.date}</span>}
            <span>{lecture.sections.length} 個引導段落</span>
            <span>
              本集作答 {t.done}/{t.total} 題
            </span>
          </div>
        </div>
      </header>

      <div className="wrap lec-body">
        <aside className="rail" aria-label="本集段落導覽">
          <button type="button" className="outline-link rail-top" onClick={() => jumpTo('points')}>
            考點與注意事項
          </button>
          {outline(jumpTo)}
        </aside>

        <div className="reading">
          <p className="lead">
            <MathText text={lecture.overview} />
          </p>

          <section id="points" className="points-block">
            <h2>老師這集特別交代：考點、重點與注意事項</h2>
            <HighlightList lecture={lecture} />
          </section>

          {lecture.sections.map((sec, i) => {
            const paras = [].concat(sec.plainExplanation);
            const read = !!readSections[sec.id];
            return (
              <section className="lesson" id={sec.id} key={sec.id}>
                <header>
                  <span className="lesson-n num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h2>
                      <MathText text={sec.title} />
                    </h2>
                    <TimeLink lecture={lecture} seconds={toSeconds(sec.timestampStart)}>
                      {sec.timestampStart || '00:00'} – {sec.timestampEnd || lecture.duration}
                    </TimeLink>
                  </div>
                </header>

                <div className="prose">
                  {paras.map((p, pi) => (
                    <p key={pi}>
                      <MathText text={p} />
                    </p>
                  ))}
                </div>

                <BoardContent items={sec.boardContent} />

                {sec.teacherTips?.length > 0 && (
                  <div className="tips">
                    <h3>老師口頭叮嚀與容易混淆的地方</h3>
                    <ul>
                      {sec.teacherTips.map((tip, ti) => (
                        <li key={ti}>
                          <MathText text={tip} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {sec.quiz?.length > 0 && (
                  <div className="quiz">
                    <h3>讀完馬上檢核觀念（{sec.quiz.length} 題）</h3>
                    {sec.quiz.map((q, qi) => (
                      <QuizCard
                        key={q.id}
                        question={q}
                        index={qi}
                        selectedIndex={answers[q.id]}
                        onSelect={(opt) => onSelect(q, opt)}
                        onReset={() => onReset(q.id)}
                      />
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  className="btn read-btn"
                  aria-pressed={read}
                  onClick={() => onToggleRead(sec.id)}
                >
                  <Check size={16} aria-hidden="true" />
                  {read ? '已讀完' : '標記已讀'}
                </button>
              </section>
            );
          })}

          <nav className="pager" aria-label="前後集">
            {prev && (
              <a href={`#${prev.id}`}>
                <span>上一集</span>
                {prev.code}｜{prev.title}
              </a>
            )}
            {next && (
              <a href={`#${next.id}`} className="pager-next">
                <span>下一集</span>
                {next.code}｜{next.title}
              </a>
            )}
          </nav>
        </div>
      </div>

      <button type="button" className="btn btn-solid sheet-open" onClick={() => sheet.current?.showModal()}>
        <ListTree size={17} aria-hidden="true" />
        段落 {currentNo > 0 ? `${currentNo}/${lecture.sections.length}` : ''}
      </button>
      <dialog
        ref={sheet}
        className="sheet"
        aria-label="本集段落導覽"
        onClick={(e) => e.target === sheet.current && sheet.current.close()}
      >
        <div className="sheet-in">
          <div className="sheet-head">
            <strong>{lecture.code} 段落</strong>
            <button type="button" className="tool-btn" onClick={() => sheet.current.close()} aria-label="關閉">
              <X size={20} />
            </button>
          </div>
          <button
            type="button"
            className="outline-link rail-top"
            onClick={() => {
              sheet.current.close();
              jumpTo('points');
            }}
          >
            考點與注意事項
          </button>
          {outline((id) => {
            sheet.current.close();
            jumpTo(id);
          })}
        </div>
      </dialog>
    </article>
  );
}
