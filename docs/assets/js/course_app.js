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
  // Add a domain guide here when it is released.
  const domainGuides = {
    1: ["Agents and Workflows", "domain-01-agents-workflows.md"],
    2: ["Applications and Integration", "domain-02-applications-integration.md"],
    3: ["Claude Code", "domain-03-claude-code.md"],
    4: ["Eval, Testing, and Debugging", "domain-04-eval-testing-debugging.md"],
    5: ["Model Selection and Optimization", "domain-05-model-selection-optimization.md"],
    6: ["Prompt and Context Engineering", "domain-06-prompt-context-engineering.md"],
    7: ["Security and Safety", "domain-07-security-safety.md"],
    8: ["Tools and MCP", "domain-08-tools-mcp.md"]
  };
  const params = new URLSearchParams(window.location.search);
  const requestedModule = params.get("module");
  const moduleNumber = requestedModule && /^[1-5]$/.test(requestedModule) ? Number(requestedModule) : null;
  const domainNumber = !moduleNumber && domainGuides[params.get("domain")] ? Number(params.get("domain")) : null;
  const showExamPrep = !moduleNumber && !domainNumber && params.get("page") === "exam-prep";
  const title = document.querySelector("#course-title");
  const content = document.querySelector("#course-content");
  const error = document.querySelector("#course-error");
  const moduleNavigation = document.querySelector("#course-module-links");
  const domainNavigation = document.querySelector("#course-domain-links");
  const prepNavigation = document.querySelector("#course-prep-links");
  const assessmentLink = document.querySelector("#course-practice-link");
  const courseLayout = document.querySelector(".course-layout");
  const courseNavigation = document.querySelector("#course-modules");
  const navigationToggle = document.querySelector("#course-nav-toggle");
  navigationToggle.addEventListener("click", () => {
    courseNavigation.hidden = !courseNavigation.hidden;
    courseLayout.classList.toggle("course-layout--full", courseNavigation.hidden);
    navigationToggle.setAttribute("aria-expanded", String(!courseNavigation.hidden));
    navigationToggle.textContent = courseNavigation.hidden ? "Show course navigation" : "Hide course navigation";
  });
  const modulePages = Object.fromEntries(modules.map((module, index) => [module[1], `course.html?module=${index + 1}`]));
  modulePages["index.md"] = "course.html";
  modulePages[examPrep[1]] = "course.html?page=exam-prep";
  modulePages["domain-06-fallback.js"] = "../content/developer_course/domain-06-fallback.js";
  Object.entries(domainGuides).forEach(([number, guide]) => { modulePages[guide[1]] = `course.html?domain=${number}`; });

  function addLink(container, text, href, current) {
    const link = document.createElement("a");
    link.className = "course-module-link";
    link.href = href;
    link.textContent = text;
    if (current) link.setAttribute("aria-current", "page");
    container.append(link);
  }

  async function renderDiagrams() {
    const diagrams = content.querySelectorAll("pre.mermaid");
    if (!diagrams.length) return;
    if (!window.mermaid) {
      console.warn("Mermaid is unavailable; displaying diagram source instead.");
      return;
    }

    window.mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "neutral" });
    for (const diagram of diagrams) {
      try {
        await window.mermaid.run({ nodes: [diagram] });
      } catch (renderError) {
        console.error("Could not render a course diagram.", renderError);
        const source = diagram.parentElement.querySelector("details.course-diagram-source");
        if (source) source.open = true;
      }
    }
  }

  async function load() {
    modules.forEach((module, index) => {
      addLink(moduleNavigation, `${index + 1}. ${module[0]}`, `course.html?module=${index + 1}`, moduleNumber === index + 1);
    });
    Object.entries(domainGuides).forEach(([number, guide]) => {
      addLink(domainNavigation, `Exam domain ${number}: ${guide[0]}`, modulePages[guide[1]], domainNumber === Number(number));
    });
    addLink(prepNavigation, examPrep[0], modulePages[examPrep[1]], showExamPrep);

    const selected = moduleNumber ? modules[moduleNumber - 1] : null;
    const domain = domainNumber ? domainGuides[domainNumber] : null;
    const page = selected || domain || (showExamPrep ? examPrep : ["Claude Developer Course", "index.md"]);
    const fileName = page[1];
    title.textContent = selected
      ? `Module ${moduleNumber} — ${selected[0]}`
      : domain ? `Domain ${domainNumber} — ${domain[0]}` : page[0];
    document.title = `${title.textContent} | Study Lab`;
    assessmentLink.href = selected
      ? `exam.html?module=${moduleNumber}`
      : domain ? `exam.html?domain=${domainNumber}` : "exam.html?mode=mock";
    assessmentLink.textContent = selected
      ? `Practice Module ${moduleNumber}`
      : domain ? `Practice Domain ${domainNumber}` : "Take the cumulative mock exam";

    try {
      const response = await fetch(`../content/developer_course/${fileName}`);
      if (!response.ok) throw new Error(`Course content request failed (${response.status}).`);
      content.innerHTML = CourseMarkdown.render(await response.text(), modulePages);
      await renderDiagrams();
    } catch (loadError) {
      console.error("Could not load course content.", loadError);
      error.textContent = `Could not load course content. ${loadError.message}`;
      error.hidden = false;
    }
  }

  load();
})();
