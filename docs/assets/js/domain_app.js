"use strict";

(() => {
  const domains = [
    ["Agents and Workflows", "14.7%", "17%"],
    ["Applications and Integration", "33.1%", "20%"],
    ["Claude Code", "3.1%", "8%"],
    ["Eval, Testing, and Debugging", "2.6%", "10%"],
    ["Model Selection and Optimization", "16.8%", "12%"],
    ["Prompt and Context Engineering", "11.0%", "15%"],
    ["Security and Safety", "8.1%", "8%"],
    ["Tools and MCPs", "10.6%", "10%"]
  ];
  const guides = {
    quick_start: ["Quick start guide", "quick_start.md"],
    ccdv_f_study_guide: ["CCDV-F study guide", "ccdv_f_study_guide.md"],
    exam_strategy_and_study_tracker: ["Exam strategy and study tracker", "exam_strategy_and_study_tracker.md"]
  };
  const domainPages = Object.fromEntries(domains.map((_, index) => [
    `domain_${index + 1}_comprehensive_study.md`,
    `domain=${index + 1}`
  ]));
  const guidePages = Object.fromEntries(Object.keys(guides).map(key => [
    guides[key][1],
    `guide=${key}`
  ]));
  const params = new URLSearchParams(window.location.search);
  const domainNumber = Number(params.get("domain"));
  const guideKey = params.get("guide");
  const title = document.querySelector("#domain-title");
  const weights = document.querySelector("#domain-weights");
  const content = document.querySelector("#domain-content");
  const error = document.querySelector("#domain-error");

  function localPageHref(path) {
    const page = domainPages[path] || guidePages[path];
    return page ? `domain.html?${page}` : null;
  }

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function inlineMarkdown(text) {
    let safe = escapeHtml(text);
    safe = safe.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
      if (/^https:\/\//i.test(href)) return `<a href="${href}">${label}</a>`;
      const localHref = localPageHref(href.split("/").pop());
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
    let listItems = [];
    let orderedItems = [];
    let tableRows = [];
    function flushParagraph() {
      if (paragraph.length) result.push(`<p>${paragraph.map(inlineMarkdown).join(" ")}</p>`);
      paragraph = [];
    }
    function flushList() {
      if (listItems.length) result.push(`<ul>${listItems.map(item => `<li>${inlineMarkdown(item)}</li>`).join("")}</ul>`);
      listItems = [];
    }
    function flushOrderedList() {
      if (orderedItems.length) result.push(`<ol>${orderedItems.map(item => `<li>${inlineMarkdown(item)}</li>`).join("")}</ol>`);
      orderedItems = [];
    }
    function flushTable() {
      if (!tableRows.length) return;
      const rows = tableRows.filter(row => !/^\s*\|?[\s:|-]+\|?\s*$/.test(row));
      if (rows.length) {
        const cells = row => row.trim().replace(/^\||\|$/g, "").split("|").map(cell => cell.trim());
        const [header, ...body] = rows;
        result.push(`<table><thead><tr>${cells(header).map(cell => `<th scope="col">${inlineMarkdown(cell)}</th>`).join("")}</tr></thead><tbody>${body.map(row => `<tr>${cells(row).map(cell => `<td>${inlineMarkdown(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
      }
      tableRows = [];
    }
    markdown.split(/\r?\n/).forEach(line => {
      const heading = /^(#{1,3})\s+(.+)$/.exec(line);
      const listItem = /^\s*[-*]\s+(.+)$/.exec(line);
      const orderedItem = /^\s*\d+\.\s+(.+)$/.exec(line);
      const tableRow = /^\s*\|.*\|\s*$/.test(line);
      if (!line.trim()) {
        flushParagraph();
        flushList();
        flushOrderedList();
        flushTable();
      } else if (heading) {
        flushParagraph();
        flushList();
        flushOrderedList();
        flushTable();
        const level = Math.min(heading[1].length + 1, 6);
        result.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      } else if (listItem) {
        flushParagraph();
        flushOrderedList();
        flushTable();
        listItems.push(listItem[1]);
      } else if (orderedItem) {
        flushParagraph();
        flushList();
        flushTable();
        orderedItems.push(orderedItem[1]);
      } else if (tableRow) {
        flushParagraph();
        flushList();
        flushOrderedList();
        tableRows.push(line);
      } else {
        flushList();
        flushOrderedList();
        flushTable();
        paragraph.push(line.trim());
      }
    });
    flushParagraph();
    flushList();
    flushOrderedList();
    flushTable();
    return result.join("\n");
  }

  async function load() {
    if (guideKey) {
      const guide = guides[guideKey];
      if (!guide) {
        error.textContent = "Choose a study guide using one of the home-page links.";
        error.hidden = false;
        title.textContent = "Study guide not found";
        weights.hidden = true;
        document.querySelector(".eyebrow").textContent = "CCDV-F study guide";
        document.querySelector("#domain-practice").hidden = true;
        return;
      }
      title.textContent = guide[0];
      document.title = `${guide[0]} | CCDV-F Study Lab`;
      weights.hidden = true;
      document.querySelector(".eyebrow").textContent = "CCDV-F study guide";
      document.querySelector("#domain-practice").hidden = true;
      try {
        const response = await fetch(`../content/${guide[1]}`);
        if (!response.ok) throw new Error(`Study guide request failed (${response.status}).`);
        content.innerHTML = renderMarkdown(await response.text());
      } catch (loadError) {
        console.error("Could not load study guide.", loadError);
        error.textContent = `Could not load this study guide. ${loadError.message}`;
        error.hidden = false;
      }
      return;
    }
    if (!Number.isInteger(domainNumber) || domainNumber < 1 || domainNumber > domains.length) {
      error.textContent = "Choose a domain using one of the home-page domain links.";
      error.hidden = false;
      title.textContent = "Domain not found";
      weights.hidden = true;
      return;
    }
    const [name, oldWeight, newWeight] = domains[domainNumber - 1];
    title.textContent = `${domainNumber}. ${name}`;
    document.title = `${domainNumber}. ${name} | CCDV-F Study Lab`;
    weights.textContent = `Version 1.0: ${oldWeight} · Version 1.1 from December 7, 2026: ${newWeight}`;
    document.querySelector("#domain-practice").href = `exam.html?domain=${domainNumber}`;
    try {
      const response = await fetch(`../content/domain_${domainNumber}_comprehensive_study.md`);
      if (!response.ok) throw new Error(`Study guide request failed (${response.status}).`);
      content.innerHTML = renderMarkdown(await response.text());
    } catch (loadError) {
      console.error("Could not load domain study guide.", loadError);
      error.textContent = `Could not load this study guide. ${loadError.message}`;
      error.hidden = false;
    }
  }
  load();
})();
