"use strict";

(() => {
  const modules = [
    ["MSO Foundations", "module-01-mso-foundations.md"],
    ["Production-Grade Prompting, Agents & Tool-use", "module-02-production-prompting-agents-tool-use.md"],
    ["Claude Code, MCP & Integration", "module-03-claude-code-mcp-integration.md"],
    ["Production Engineering, Evals, and Security", "module-04-production-engineering-evals-security.md"],
    ["Accelerators and IP Contribution", "module-05-accelerators-ip-contribution.md"]
  ];
  const params = new URLSearchParams(window.location.search);
  const requestedModule = params.get("module");
  const moduleNumber = requestedModule && /^[1-5]$/.test(requestedModule) ? Number(requestedModule) : null;
  const title = document.querySelector("#course-title");
  const content = document.querySelector("#course-content");
  const error = document.querySelector("#course-error");
  const navigation = document.querySelector("#course-modules");
  const assessmentLink = document.querySelector("#course-practice-link");
  const modulePages = Object.fromEntries(modules.map((module, index) => [module[1], `course.html?module=${index + 1}`]));
  modulePages["index.md"] = "course.html";

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function inlineMarkdown(text) {
    let safe = escapeHtml(text);
    safe = safe.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
      if (/^https:\/\//i.test(href)) return `<a href="${href}">${label}</a>`;
      const localHref = modulePages[href.split("/").pop()];
      return localHref ? `<a href="${localHref}">${label}</a>` : match;
    });
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
    safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return safe;
  }

  function renderMarkdown(markdown) {
    const result = [];
    let paragraph = [];
    let unordered = [];
    let ordered = [];
    function flushParagraph() {
      if (paragraph.length) result.push(`<p>${paragraph.map(inlineMarkdown).join(" ")}</p>`);
      paragraph = [];
    }
    function flushLists() {
      if (unordered.length) result.push(`<ul>${unordered.map(item => `<li>${inlineMarkdown(item)}</li>`).join("")}</ul>`);
      if (ordered.length) result.push(`<ol>${ordered.map(item => `<li>${inlineMarkdown(item)}</li>`).join("")}</ol>`);
      unordered = [];
      ordered = [];
    }
    const lines = markdown.split(/\r?\n/);
    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];
      if (/^\s*<details>\s*$/i.test(line)) {
        flushParagraph();
        flushLists();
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
          result.push(`<details class="course-answer-key"><summary>${inlineMarkdown(summary)}</summary>${renderMarkdown(detailContent.join("\n"))}</details>`);
          index = end;
        } else {
          paragraph.push(line);
        }
        continue;
      }
      const heading = /^(#{1,3})\s+(.+)$/.exec(line);
      const unorderedItem = /^\s*[-*]\s+(.+)$/.exec(line);
      const orderedItem = /^\s*\d+\.\s+(.+)$/.exec(line);
      if (!line.trim()) {
        flushParagraph();
        flushLists();
      } else if (heading) {
        flushParagraph();
        flushLists();
        const level = Math.min(heading[1].length + 1, 6);
        result.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      } else if (unorderedItem) {
        flushParagraph();
        if (ordered.length) flushLists();
        unordered.push(unorderedItem[1]);
      } else if (orderedItem) {
        flushParagraph();
        if (unordered.length) flushLists();
        ordered.push(orderedItem[1]);
      } else {
        flushLists();
        paragraph.push(line.trim());
      }
    }
    flushParagraph();
    flushLists();
    return result.join("\n");
  }

  async function load() {
    modules.forEach((module, index) => {
      const link = document.createElement("a");
      link.className = "course-module-link";
      link.href = `course.html?module=${index + 1}`;
      link.textContent = `${index + 1}. ${module[0]}`;
      if (moduleNumber === index + 1) link.setAttribute("aria-current", "page");
      navigation.append(link);
    });

    const selected = moduleNumber ? modules[moduleNumber - 1] : null;
    const fileName = selected ? selected[1] : "index.md";
    title.textContent = selected ? `Module ${moduleNumber} — ${selected[0]}` : "Claude Developer Course";
    document.title = `${title.textContent} | Study Lab`;
    assessmentLink.href = selected
      ? `exam.html?module=${moduleNumber}`
      : "exam.html?mode=mock";
    assessmentLink.textContent = selected
      ? `Practice Module ${moduleNumber}`
      : "Take the cumulative mock exam";

    try {
      const response = await fetch(`../content/developer_course/${fileName}`);
      if (!response.ok) throw new Error(`Course content request failed (${response.status}).`);
      content.innerHTML = renderMarkdown(await response.text());
    } catch (loadError) {
      console.error("Could not load course content.", loadError);
      error.textContent = `Could not load course content. ${loadError.message}`;
      error.hidden = false;
    }
  }

  load();
})();
