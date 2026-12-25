const SMALLEST = 0.78;
const widths = new WeakMap(); // box → the width it was last fitted to
const boxes = new Set();

/**
 * Shrinks formulas that are slightly too wide. Much wider ones keep their size and scroll,
 * with a shade on the side that has more.
 */
function fit(list) {
  list.forEach((box) => {
    box.style.fontSize = '';
  });
  const scales = list.map((box) => {
    const formula = box.firstElementChild;
    if (!formula || formula.offsetWidth <= box.clientWidth) return 1;
    const style = getComputedStyle(formula);
    const pad = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    // One percent spare, because type doesn't scale exactly evenly.
    return ((box.clientWidth - pad) / (formula.offsetWidth - pad)) * 0.99;
  });
  list.forEach((box, i) => {
    if (scales[i] < 1 && scales[i] >= SMALLEST) box.style.fontSize = `${scales[i]}em`;
    box.classList.toggle('more', scales[i] < SMALLEST);
  });
}

const observer = new ResizeObserver((entries) => {
  const changed = entries
    .map((e) => e.target)
    .filter((box) => widths.get(box) !== box.clientWidth);
  changed.forEach((box) => widths.set(box, box.clientWidth));
  if (changed.length) fit(changed);
});

// Formulas are measured again once their own typeface has arrived.
document.fonts?.addEventListener('loadingdone', () => fit([...boxes]));

/** Ref callback for the box around a formula. */
export function fitMath(box) {
  if (!box) {
    boxes.forEach((b) => {
      if (b.isConnected) return;
      boxes.delete(b);
      observer.unobserve(b);
    });
    return;
  }
  boxes.add(box);
  observer.observe(box);
}
