import React, { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import ChapterFilter from './ChapterFilter.jsx';
import Scope from './Scope.jsx';
import QuizCard from './QuizCard.jsx';

export default function MistakeNotebook({ lectures, mistakes, onClearMastered, onClearAll }) {
  const [chapter, setChapter] = useState('all');
  const [retry, setRetry] = useState({});
  const [confirming, setConfirming] = useState(false);

  const items = useMemo(() => {
    const set = new Set(mistakes);
    return lectures
      .filter((l) => chapter === 'all' || String(l.chapter) === chapter)
      .flatMap((lec) =>
        lec.sections.flatMap((sec) =>
          (sec.quiz || [])
            .filter((q) => set.has(q.id))
            .map((question) => ({ question, lec, sec }))
        )
      );
  }, [lectures, mistakes, chapter]);

  const clearRetry = (id) =>
    setRetry((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

  return (
    <>
      <header className="page-head">
        <div>
          <h1>錯題本</h1>
          <p>
            答錯的觀念題自動收錄在這裡，共 {mistakes.length}{' '}
            題待複習。錯題紀錄儲存在你的瀏覽器本機。重新作答答對後，可以一鍵「標記已掌握」把它移出錯題本。
          </p>
        </div>
      </header>

      <div className="page">
        <div className="filters">
          <ChapterFilter value={chapter} onChange={setChapter} allLabel="全部章節" />
          {mistakes.length > 0 &&
            (confirming ? (
              <div className="confirm">
                <span>確定要清空全部錯題紀錄嗎？</span>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => {
                    onClearAll();
                    setConfirming(false);
                  }}
                >
                  清空 {mistakes.length} 題
                </button>
                <button type="button" className="btn" onClick={() => setConfirming(false)}>
                  取消
                </button>
              </div>
            ) : (
              <button type="button" className="btn" onClick={() => setConfirming(true)}>
                <Trash2 size={15} aria-hidden="true" /> 清空全部錯題
              </button>
            ))}
        </div>

        {items.length === 0 ? (
          <div className="empty">
            <h2>{mistakes.length === 0 ? '目前沒有錯題' : '這個章節目前沒有錯題'}</h2>
            <p>
              {mistakes.length === 0
                ? '繼續在各章節讀完小段落並作答，答錯的題目會自動出現在這裡供你考前複習。'
                : `其他章節仍有 ${mistakes.length} 題待複習，可切換上方篩選查看。`}
            </p>
            {mistakes.length === 0 && (
              <a className="btn btn-main" href="#home">
                選一集開始
              </a>
            )}
          </div>
        ) : (
          <div className="quiz-grid">
            {items.map(({ question, lec, sec }) => (
              <Scope key={question.id} lec={lec.id} sec={sec.id}>
                <QuizCard
                  chapter={lec.chapter}
                  question={question}
                  origin={
                    <a href={`#${sec.id}`}>
                      {lec.code}｜{sec.title}
                    </a>
                  }
                  selectedIndex={retry[question.id]}
                  onSelect={(opt) => setRetry((prev) => ({ ...prev, [question.id]: opt }))}
                  onReset={() => clearRetry(question.id)}
                  onMastered={() => {
                    onClearMastered(question.id);
                    clearRetry(question.id);
                  }}
                />
              </Scope>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
