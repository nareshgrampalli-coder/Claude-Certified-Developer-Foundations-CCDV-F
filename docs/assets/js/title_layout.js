"use strict";

(() => {
  const selector = "h1, h2, h3";
  const minFontSize = 9;

  function lineCount(element) {
    const range = document.createRange();
    range.selectNodeContents(element);
    const rows = new Set(
      [...range.getClientRects()]
        .filter(rect => rect.width > 0 && rect.height > 0)
        .map(rect => Math.round(rect.top))
    );
    return rows.size;
  }

  function fitTitle(element) {
    if (element.matches(".question-title") || element.getBoundingClientRect().width === 0) return;
    element.style.removeProperty("font-size");
    const baseSize = Number.parseFloat(getComputedStyle(element).fontSize);
    const initialLines = lineCount(element);
    if (initialLines < 2) return;
    const targetLines = Math.min(2, initialLines - 1);
    let low = minFontSize;
    let high = baseSize;
    let fit = minFontSize;

    for (let attempt = 0; attempt < 14; attempt += 1) {
      const size = (low + high) / 2;
      element.style.fontSize = `${size}px`;
      if (lineCount(element) <= targetLines) {
        fit = size;
        low = size;
      } else {
        high = size;
      }
    }
    element.style.fontSize = `${fit}px`;
  }

  function fitTitles() {
    document.querySelectorAll(selector).forEach(fitTitle);
  }

  let resizeFrame = 0;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(fitTitles);
  });
  new MutationObserver(fitTitles).observe(document.body, { childList: true, subtree: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitles);
  fitTitles();
})();
