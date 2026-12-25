import React from 'react';
import { ArrowLeft, ArrowRight, Check, Play } from 'lucide-react';
import { CHAPTERS, lectures, questionsOf, tally, toSeconds, videoAt } from '../lib/course.js';
import { MathText } from './MathText.jsx';
import BoardContent from './BoardContent.jsx';
import HighlightList, { TimeLink } from './HighlightList.jsx';
import Scope from './Scope.jsx';
import QuizCard from './QuizCard.jsx';
import { useStick } from '../lib/useStick.js';

function Steps({ lecture, sectionId, answers, readSections }) {
  return (
    <nav className="steps-nav" aria-label="本集段落">
      <a href={`#${lecture.id}`} aria-current={sectionId ? undefined : 'step'}>
        <span className="step-n">考點</span>
        <span className="step-title">總覽與注意事項</span>
      </a>
      {lecture.sections.map((sec, i) => {
        const t = tally(sec.quiz || [], answers);
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-current={sectionId === sec.id ? 'step' : undefined}
            aria-label={`第 ${i + 1} 段 ${sec.title}，已作答 ${t.done}/${t.total} 題`}
          >
            <span className="step-n">
              {i + 1}
              {readSections[sec.id] && <Check size={14} strokeWidth={3.5} aria-label="已讀完" />}
            </span>
            <span className="step-title">
              <MathText text={sec.title} />
            </span>
            <span className="step-bar">
              <i style={{ width: `${t.total ? (t.done / t.total) * 100 : 0}%` }} />
            </span>
          </a>
        );
      })}
    </nav>
  );
}

function Overview({ lecture }) {
  const first = lecture.sections[0];
  const lead = useStick(92);
  return (
    <div className="overview">
      <div className="overview-lead stick" ref={lead}>
        <h2>這一集在講什麼</h2>
        <p>
          <MathText text={lecture.overview} />
        </p>
        <a className="btn btn-main" href={`#${first.id}`}>
          開始讀第 1 段 <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
      <div>
        <h2>老師這集特別交代：考點、重點與注意事項</h2>
        <HighlightList lecture={lecture} />
      </div>
    </div>
  );
}

function Section({ lecture, index, answers, onSelect, onReset }) {
  const sec = lecture.sections[index];
  const explain = useStick(92);
  const board = useStick(92);
  return (
    <>
      <header className="sec-head">
        <h2>
          <MathText text={sec.title} />
        </h2>
        <p>
          第 {index + 1} 段，共 {lecture.sections.length} 段
          <TimeLink lecture={lecture} seconds={toSeconds(sec.timestampStart)}>
            {sec.timestampStart || '00:00'} – {sec.timestampEnd || lecture.duration}
          </TimeLink>
        </p>
      </header>

      <div className="sec-cols">
        <div className="explain stick" ref={explain}>
          {[].concat(sec.plainExplanation).map((p, i) => (
            <p key={i}>
              <MathText text={p} />
            </p>
          ))}
          {sec.teacherTips?.length > 0 && (
            <div className="tips">
              <h3>老師口頭叮嚀與容易混淆的地方</h3>
              <ul>
                {sec.teacherTips.map((tip, i) => (
                  <li key={i}>
                    <MathText text={tip} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="stick" ref={board}>
          <BoardContent items={sec.boardContent} />
        </div>
      </div>

      {sec.quiz?.length > 0 && (
        <div className="quiz">
          <h3>讀完馬上檢核觀念（{sec.quiz.length} 題）</h3>
          <div className="quiz-grid">
            {sec.quiz.map((q, i) => (
              <QuizCard
                key={q.id}
                question={q}
                index={i}
                selectedIndex={answers[q.id]}
                onSelect={(opt) => onSelect(q, opt)}
                onReset={() => onReset(q.id)}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default function LectureView({
  lecture,
  sectionId,
  answers,
  readSections,
  onSelect,
  onReset,
  onToggleRead,
}) {
  const at = lectures.indexOf(lecture);
  const prevLec = lectures[at - 1];
  const nextLec = lectures[at + 1];
  const t = tally(questionsOf(lecture), answers);
  const index = lecture.sections.findIndex((s) => s.id === sectionId);
  const nextSec = lecture.sections[index + 1];
  const backId = index > 0 ? lecture.sections[index - 1].id : lecture.id;
  const read = !!readSections[sectionId];
  const markRead = () => !read && onToggleRead(sectionId);

  return (
    <article className="lecture" data-ch={lecture.chapter}>
      <header className="lec-cover">
        <div className="lec-switch">
          {prevLec && (
            <a className="round" href={`#${prevLec.id}`} aria-label={`上一集 ${prevLec.code}`}>
              <ArrowLeft size={18} />
            </a>
          )}
          <select
            aria-label="換一集"
            value={lecture.id}
            onChange={(e) => {
              window.location.hash = e.target.value;
            }}
          >
            {CHAPTERS.map((ch) => (
              <optgroup key={ch.n} label={`Chapter ${ch.n}｜${ch.name}`}>
                {ch.lectures.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.code}　{l.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {nextLec && (
            <a className="round" href={`#${nextLec.id}`} aria-label={`下一集 ${nextLec.code}`}>
              <ArrowRight size={18} />
            </a>
          )}
        </div>
        <h1>{lecture.title}</h1>
        <div className="lec-facts">
          <a className="btn" href={videoAt(lecture)} target="_blank" rel="noreferrer">
            <Play size={15} fill="currentColor" aria-hidden="true" /> 開啟 YouTube 原片
          </a>
          <span>片長 {lecture.duration}</span>
          {lecture.date && <span>{lecture.date}</span>}
          <span>{lecture.sections.length} 個引導段落</span>
          <span>
            本集作答 {t.done}/{t.total} 題
          </span>
        </div>
      </header>

      <div id="stage" />
      <Steps
        lecture={lecture}
        sectionId={sectionId}
        answers={answers}
        readSections={readSections}
      />

      <div className="stage" key={sectionId || 'overview'}>
        {index < 0 ? (
          <Scope lec={lecture.id}>
            <Overview lecture={lecture} />
          </Scope>
        ) : (
          <>
            <Scope lec={lecture.id} sec={sectionId}>
              <Section
                lecture={lecture}
                index={index}
                answers={answers}
                onSelect={onSelect}
                onReset={onReset}
              />
            </Scope>
            <footer className="sec-foot">
              <a className="btn" href={`#${backId}`}>
                <ArrowLeft size={18} aria-hidden="true" /> {index > 0 ? '上一段' : '考點'}
              </a>
              <button
                type="button"
                className="btn read-btn"
                aria-pressed={read}
                onClick={() => onToggleRead(sectionId)}
              >
                <Check size={18} aria-hidden="true" /> {read ? '已讀完' : '標記已讀'}
              </button>
              {(nextSec || nextLec) && (
                <a className="btn btn-main" href={`#${(nextSec || nextLec).id}`} onClick={markRead}>
                  <span>
                    {nextSec ? '讀完，下一段' : `讀完，下一集 ${nextLec.code}`}
                  </span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              )}
            </footer>
          </>
        )}
      </div>
    </article>
  );
}
