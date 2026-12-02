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
  const params = new URLSearchParams(window.location.search);
  const domainNumber = Number(params.get("domain"));
  const title = document.querySelector("#domain-title");
  const weights = document.querySelector("#domain-weights");
  const content = document.querySelector("#domain-content");
  const error = document.querySelector("#domain-error");

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function inlineMarkdown(text) {
    let safe = escapeHtml(text);
    safe = safe.replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>');
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
    safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return safe;
  }

  function renderMarkdown(markdown) {
    const result = [];
    let paragraph = [];
    let listItems = [];
    function flushParagraph() {
      if (paragraph.length) result.push(`<p>${paragraph.map(inlineMarkdown).join(" ")}</p>`);
      paragraph = [];
    }
    function flushList() {
      if (listItems.length) result.push(`<ul>${listItems.map(item => `<li>${inlineMarkdown(item)}</li>`).join("")}</ul>`);
      listItems = [];
    }
    markdown.split(/\r?\n/).forEach(line => {
      const heading = /^(#{1,3})\s+(.+)$/.exec(line);
      const listItem = /^\s*[-*]\s+(.+)$/.exec(line);
      if (!line.trim()) {
        flushParagraph();
        flushList();
      } else if (heading) {
        flushParagraph();
        flushList();
        const level = Math.min(heading[1].length + 1, 6);
        result.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      } else if (listItem) {
        flushParagraph();
        listItems.push(listItem[1]);
      } else {
        flushList();
        paragraph.push(line.trim());
      }
    });
    flushParagraph();
    flushList();
    return result.join("\n");
  }

  async function load() {
    if (!Number.isInteger(domainNumber) || domainNumber < 1 || domainNumber > domains.length) {
      error.textContent = "Choose a domain using one of the home-page domain links.";
      error.hidden = false;
      title.textContent = "Domain not found";
      weights.hidden = true;
      return;
    }
    const [name, oldWeight, newWeight] = domains[domainNumber - 1];
    title.textContent = `${domainNumber}. ${name}`;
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
