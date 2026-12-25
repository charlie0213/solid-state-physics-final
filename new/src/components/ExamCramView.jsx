import React, { useMemo, useState } from 'react';
import ChapterFilter from './ChapterFilter.jsx';
import HighlightList from './HighlightList.jsx';
import { DisplayMath, MathText } from './MathText.jsx';
import Scope from './Scope.jsx';
import { useStick } from '../lib/useStick.js';

const equationsOf = (lec) =>
  (lec.sections || []).flatMap((s) => (s.boardContent || []).filter((b) => b.type === 'equation').map((b) => ({ ...b, sec: s.id })));

function CramLecture({ lecture, show }) {
  const eqs = equationsOf(lecture);
  const points = useStick(76);
  const formulas = useStick(76);
  return (
    <section className="cram" id={`cram-${lecture.id}`} data-ch={lecture.chapter}>
      <header>
        <h2>
          <small>{lecture.code}</small>
          {lecture.title}
        </h2>
        <span className="cram-time">{lecture.duration}</span>
        <a className="btn" href={`#${lecture.id}`}>
          打開完整教學
        </a>
      </header>
      <div className="cram-cols" data-show={show}>
        {show !== 'eqs' && (
          <div className="stick" ref={points}>
            <Scope lec={lecture.id}>
              <HighlightList lecture={lecture} />
            </Scope>
          </div>
        )}
        {show !== 'points' && eqs.length > 0 && (
          <div className="cram-eqs stick" ref={formulas}>
            <h3>本集核心板書公式速覽（{eqs.length} 條）</h3>
            {eqs.map((eq, i) => (
              <div className="cram-eq" key={i}>
                <Scope lec={lecture.id} sec={eq.sec}>
                  {eq.label && (
                    <h4>
                      <MathText text={eq.label} />
                    </h4>
                  )}
                  <DisplayMath latex={eq.latex} />
                </Scope>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function ExamCramView({ lectures }) {
  const [chapter, setChapter] = useState('all');
  const [show, setShow] = useState('both');

  const list = useMemo(
    () => lectures.filter((l) => chapter === 'all' || String(l.chapter) === chapter),
    [lectures, chapter]
  );
  const pointCount = list.reduce((n, l) => n + (l.examHighlights?.length || 0), 0);
  const eqCount = list.reduce((n, l) => n + equationsOf(l).length, 0);

  return (
    <>
      <header className="page-head">
        <div>
          <h1>考前速刷</h1>
          <p>
            老師點名考點、注意事項與核心公式總整理。考前最後衝刺專用，直接把每一集黃建龍老師特別提醒的「會考／易錯／推導重點」和關鍵板書公式集中排好，點擊時間戳可直接跳回
            YouTube 原片秒數確認。
          </p>
        </div>
      </header>

      <div className="page">
        <div className="filters">
          <ChapterFilter value={chapter} onChange={setChapter} allLabel="全部範圍" />
          <div className="segments" role="group" aria-label="顯示內容">
            {[
              ['both', '考點＋公式'],
              ['points', `只看考點（${pointCount}）`],
              ['eqs', `只看公式（${eqCount}）`],
            ].map(([k, label]) => (
              <button key={k} type="button" aria-pressed={show === k} onClick={() => setShow(k)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <nav className="jump" aria-label="跳到某一集">
          {list.map((lec) => (
            <button
              key={lec.id}
              type="button"
              data-ch={lec.chapter}
              onClick={() =>
                document.getElementById(`cram-${lec.id}`)?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              {lec.code.replace(/CH/g, '')}
            </button>
          ))}
        </nav>

        {list.map((lec) => (
          <CramLecture key={lec.id} lecture={lec} show={show} />
        ))}
      </div>
    </>
  );
}
