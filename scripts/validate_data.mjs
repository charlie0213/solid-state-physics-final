import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import katex from 'katex';

const LECTURES_DIR = path.resolve('src/data/lectures');

function checkLatex(latex, ctx, errors) {
  try {
    katex.renderToString(latex, { displayMode: true, throwOnError: true, strict: false });
  } catch (e) {
    errors.push(`[KaTeX] ${ctx}: ${e.message}\n  latex = ${latex}`);
  }
}

function checkInlineMath(text, ctx, errors) {
  if (!text || typeof text !== 'string') return;
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let m;
  while ((m = regex.exec(text)) !== null) {
    const isDisplay = m[1] !== undefined;
    const expr = isDisplay ? m[1] : m[2];
    try {
      katex.renderToString(expr, { displayMode: isDisplay, throwOnError: true, strict: false });
    } catch (e) {
      errors.push(`[Inline KaTeX] ${ctx}: ${e.message}\n  expr = ${expr}`);
    }
  }
}

async function main() {
  const files = fs
    .readdirSync(LECTURES_DIR)
    .filter((f) => f.startsWith('ch') && f.endsWith('.js'))
    .sort();

  const errors = [];
  const seenQuizIds = new Set();
  let totalSections = 0;
  let totalQuiz = 0;
  let totalEquations = 0;

  for (const file of files) {
    const full = path.join(LECTURES_DIR, file);
    const mod = await import(pathToFileURL(full).href);
    const lec = mod.default;
    if (!lec || !lec.id || !lec.code || !lec.title) {
      errors.push(`[Schema] ${file}: missing required id/code/title`);
      continue;
    }

    (lec.examHighlights || []).forEach((h, i) => {
      checkInlineMath(h.title, `${file} highlight[${i}].title`, errors);
      checkInlineMath(h.detail, `${file} highlight[${i}].detail`, errors);
    });

    (lec.sections || []).forEach((sec, sIdx) => {
      totalSections += 1;
      const sCtx = `${file} sec[${sIdx}](${sec.id})`;
      const paras = Array.isArray(sec.plainExplanation)
        ? sec.plainExplanation
        : [sec.plainExplanation];
      paras.forEach((p, pIdx) => checkInlineMath(p, `${sCtx}.plain[${pIdx}]`, errors));
      (sec.teacherTips || []).forEach((t, tIdx) => checkInlineMath(t, `${sCtx}.tip[${tIdx}]`, errors));

      (sec.boardContent || []).forEach((b, bIdx) => {
        const bCtx = `${sCtx}.board[${bIdx}]`;
        if (b.label) checkInlineMath(b.label, `${bCtx}.label`, errors);
        if (b.type === 'equation') {
          totalEquations += 1;
          checkLatex(b.latex, bCtx, errors);
          if (b.note) checkInlineMath(b.note, `${bCtx}.note`, errors);
        } else if (b.type === 'derivation') {
          (b.steps || []).forEach((st, stIdx) => {
            if (st.text) checkInlineMath(st.text, `${bCtx}.step[${stIdx}].text`, errors);
            if (st.latex) {
              totalEquations += 1;
              checkLatex(st.latex, `${bCtx}.step[${stIdx}].latex`, errors);
            }
          });
        } else if (b.type === 'note') {
          checkInlineMath(b.text, `${bCtx}.text`, errors);
        } else if (b.type === 'table') {
          (b.headers || []).forEach((h, i) => checkInlineMath(h, `${bCtx}.th[${i}]`, errors));
          (b.rows || []).forEach((r, ri) =>
            r.forEach((c, ci) => checkInlineMath(c, `${bCtx}.td[${ri}][${ci}]`, errors))
          );
        } else if (b.type === 'diagram') {
          if (!b.svg || !b.svg.includes('<svg')) {
            errors.push(`[SVG] ${bCtx}: missing <svg> markup`);
          }
          if (b.caption) checkInlineMath(b.caption, `${bCtx}.caption`, errors);
        } else if (b.type === 'interactive') {
          const allowed = new Set(['fermi-dirac', 'dos-dimensions', 'band-gap', 'semiconductor-doping']);
          if (!allowed.has(b.widget)) {
            errors.push(`[Interactive] ${bCtx}: unknown widget "${b.widget}"`);
          }
        }
      });

      (sec.quiz || []).forEach((q, qIdx) => {
        totalQuiz += 1;
        const qCtx = `${sCtx}.quiz[${qIdx}](${q.id})`;
        if (!q.id || seenQuizIds.has(q.id)) {
          errors.push(`[Quiz ID] ${qCtx}: missing or duplicate id`);
        } else {
          seenQuizIds.add(q.id);
        }
        if (!Array.isArray(q.options) || q.options.length < 2) {
          errors.push(`[Quiz Options] ${qCtx}: invalid options array`);
        } else if (
          typeof q.answerIndex !== 'number' ||
          q.answerIndex < 0 ||
          q.answerIndex >= q.options.length
        ) {
          errors.push(`[Quiz Answer] ${qCtx}: answerIndex out of range`);
        }
        checkInlineMath(q.question, `${qCtx}.question`, errors);
        (q.options || []).forEach((o, oi) => checkInlineMath(o, `${qCtx}.opt[${oi}]`, errors));
        checkInlineMath(q.explanation, `${qCtx}.explanation`, errors);
      });
    });
  }

  console.log(
    `Validated ${files.length} lecture files | ${totalSections} sections | ${totalEquations} display equations | ${totalQuiz} quiz questions`
  );

  if (errors.length > 0) {
    console.error(`\nFOUND ${errors.length} ERROR(S):`);
    for (const err of errors.slice(0, 50)) {
      console.error(' - ' + err);
    }
    process.exit(1);
  }
  console.log('ALL CHECKS PASSED.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
