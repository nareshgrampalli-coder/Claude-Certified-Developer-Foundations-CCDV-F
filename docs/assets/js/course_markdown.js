(function (root) {
  "use strict";

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function inlineMarkdown(text, pages) {
    // Code spans are set aside first so that * or [] inside them are not treated as Markdown.
    const codeSpans = [];
    let safe = escapeHtml(text).replace(/`([^`]+)`/g, (match, code) => {
      codeSpans.push(code);
      return `\u0000${codeSpans.length - 1}\u0000`;
    });
    safe = safe.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
      if (/^https:\/\//i.test(href)) return `<a href="${href}">${label}</a>`;
      const localHref = pages[href.split("/").pop()];
      return localHref ? `<a href="${localHref}">${label}</a>` : match;
    });
    safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return safe.replace(/\u0000(\d+)\u0000/g, (match, index) => `<code>${codeSpans[Number(index)]}</code>`);
  }

  function tableCells(line) {
    return line.trim().replace(/^\|/, "").replace(/\|$/, "")
      .split(/(?<!\\)\|/)
      .map(cell => cell.replace(/\\\|/g, "|").trim());
  }

  function isTableSeparator(line) {
    return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(line || "");
  }

  function render(markdown, pages = {}) {
    const inline = text => inlineMarkdown(text, pages);
    const result = [];
    let paragraph = [];
    let unordered = [];
    let ordered = [];
    let orderedStart = 1;
    function flushParagraph() {
      if (paragraph.length) result.push(`<p>${paragraph.map(inline).join(" ")}</p>`);
      paragraph = [];
    }
    function flushLists() {
      if (unordered.length) result.push(`<ul>${unordered.map(item => `<li>${inline(item)}</li>`).join("")}</ul>`);
      if (ordered.length) {
        const start = orderedStart === 1 ? "" : ` start="${orderedStart}"`;
        result.push(`<ol${start}>${ordered.map(item => `<li>${inline(item)}</li>`).join("")}</ol>`);
      }
      unordered = [];
      ordered = [];
    }
    function flush() {
      flushParagraph();
      flushLists();
    }

    const lines = markdown.split(/\r?\n/);
    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];

      const fence = /^\s*```\s*([\w+-]*)\s*$/.exec(line);
      if (fence) {
        flush();
        const code = [];
        let end = index + 1;
        while (end < lines.length && !/^\s*```\s*$/.test(lines[end])) code.push(lines[end++]);
        const codeText = escapeHtml(code.join("\n"));
        if (fence[1].toLowerCase() === "mermaid") {
          result.push(`<figure class="course-diagram"><pre class="mermaid" role="img" aria-label="Mermaid diagram; source is available below.">${codeText}</pre><details class="course-diagram-source"><summary>View diagram source</summary><pre><code class="language-mermaid">${codeText}</code></pre></details></figure>`);
        } else {
          const language = fence[1] ? ` class="language-${fence[1]}"` : "";
          result.push(`<pre><code${language}>${codeText}</code></pre>`);
        }
        index = end;
        continue;
      }

      if (/^\s*<details>\s*$/i.test(line)) {
        flush();
        const detailContent = [];
        let summary = null;
        let end = index + 1;
        while (end < lines.length && !/^\s*<\/details>\s*$/i.test(lines[end])) {
          const summaryMatch = /^\s*<summary>(.*?)<\/summary>\s*$/i.exec(lines[end]);
          if (summaryMatch && summary === null) summary = summaryMatch[1];
          else detailContent.push(lines[end]);
          end += 1;
        }
        if (end < lines.length && summary !== null) {
          result.push(`<details class="course-answer-key"><summary>${inline(summary)}</summary>${render(detailContent.join("\n"), pages)}</details>`);
          index = end;
        } else {
          paragraph.push(line);
        }
        continue;
      }

      if (/^\s*>/.test(line)) {
        flush();
        const quoted = [];
        let end = index;
        while (end < lines.length && /^\s*>/.test(lines[end])) quoted.push(lines[end++].replace(/^\s*>\s?/, ""));
        result.push(`<blockquote>${render(quoted.join("\n"), pages)}</blockquote>`);
        index = end - 1;
        continue;
      }

      if (/^\s*\|/.test(line) && isTableSeparator(lines[index + 1])) {
        flush();
        const header = tableCells(line).map(cell => `<th scope="col">${inline(cell)}</th>`).join("");
        const rows = [];
        let end = index + 2;
        while (end < lines.length && /^\s*\|/.test(lines[end])) {
          rows.push(`<tr>${tableCells(lines[end++]).map(cell => `<td>${inline(cell)}</td>`).join("")}</tr>`);
        }
        result.push(`<table><thead><tr>${header}</tr></thead><tbody>${rows.join("")}</tbody></table>`);
        index = end - 1;
        continue;
      }

      const heading = /^(#{1,4})\s+(.+)$/.exec(line);
      const unorderedItem = /^\s*[-*]\s+(.+)$/.exec(line);
      const orderedItem = /^\s*(\d+)\.\s+(.+)$/.exec(line);
      if (!line.trim()) {
        flush();
      } else if (heading) {
        flush();
        const level = Math.min(heading[1].length + 1, 6);
        result.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      } else if (unorderedItem) {
        flushParagraph();
        if (ordered.length) flushLists();
        unordered.push(unorderedItem[1]);
      } else if (orderedItem) {
        flushParagraph();
        if (unordered.length) flushLists();
        if (!ordered.length) orderedStart = Number(orderedItem[1]);
        ordered.push(orderedItem[2]);
      } else {
        flushLists();
        paragraph.push(line.trim());
      }
    }
    flush();
    return result.join("\n");
  }

  const api = { render };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.CourseMarkdown = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
