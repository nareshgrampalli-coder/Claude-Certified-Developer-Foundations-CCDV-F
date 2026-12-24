"use strict";

(() => {
  const modules = [
    ["MSO Foundations", "module-01-mso-foundations.md"],
    ["Production-Grade Prompting, Agents & Tool-use", "module-02-production-prompting-agents-tool-use.md"],
    ["Claude Code, MCP & Integration", "module-03-claude-code-mcp-integration.md"],
    ["Production Engineering, Evals, and Security", "module-04-production-engineering-evals-security.md"],
    ["Accelerators and IP Contribution", "module-05-accelerators-ip-contribution.md"]
  ];
  const examPrep = ["Exam Guide & Revision", "exam-preparation.md"];
  const params = new URLSearchParams(window.location.search);
  const requestedModule = params.get("module");
  const moduleNumber = requestedModule && /^[1-5]$/.test(requestedModule) ? Number(requestedModule) : null;
  const showExamPrep = !moduleNumber && params.get("page") === "exam-prep";
  const title = document.querySelector("#course-title");
  const content = document.querySelector("#course-content");
  const error = document.querySelector("#course-error");
  const navigation = document.querySelector("#course-modules");
  const assessmentLink = document.querySelector("#course-practice-link");
  const modulePages = Object.fromEntries(modules.map((module, index) => [module[1], `course.html?module=${index + 1}`]));
  modulePages["index.md"] = "course.html";
  modulePages[examPrep[1]] = "course.html?page=exam-prep";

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
    const fileName = selected ? selected[1] : showExamPrep ? examPrep[1] : "index.md";
    title.textContent = selected
      ? `Module ${moduleNumber} — ${selected[0]}`
      : showExamPrep ? examPrep[0] : "Claude Developer Course";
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
      content.innerHTML = CourseMarkdown.render(await response.text(), modulePages);
    } catch (loadError) {
      console.error("Could not load course content.", loadError);
      error.textContent = `Could not load course content. ${loadError.message}`;
      error.hidden = false;
    }
  }

  load();
})();
