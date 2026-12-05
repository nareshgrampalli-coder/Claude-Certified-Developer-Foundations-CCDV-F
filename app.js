"use strict";

const modules = [
  {
    name: "MSO Foundations",
    summary: "Build a foundation in model behavior, tokens and context, model selection and reasoning, prompting modes, and the technical request/response lifecycle.",
    file: "module-01-mso-foundations.md"
  },
  {
    name: "Production-Grade Prompting, Agents & Tool-use",
    summary: "Develop production prompting, extended-thinking workflows, tool schemas, streaming, context engineering, agent loops and memory, debugging, and multimodal or batch ingestion.",
    file: "module-02-production-prompting-agents-tool-use.md"
  },
  {
    name: "Claude Code, MCP & Integration",
    summary: "Apply permission modes and human gates, maintain durable project context, package workflows, evaluate MCP servers, and plan enterprise integration.",
    file: "module-03-claude-code-mcp-integration.md"
  },
  {
    name: "Production Engineering, Evals, and Security",
    summary: "Define evaluations, test and trace behavior, handle failures, budget cost and orchestration, and enforce application security boundaries.",
    file: "module-04-production-engineering-evals-security.md"
  },
  {
    name: "Accelerators and IP Contribution",
    summary: "Make finished work reusable and maintainable through packaging, contribution practices, lifecycle planning, deployment, versioning, platform comparison, and trust-boundary review.",
    file: "module-05-accelerators-ip-contribution.md"
  }
];

const moduleList = document.querySelector("#module-list");
const errorMessage = document.querySelector("#home-error");
const loadingMessage = document.querySelector("#home-loading");

if (moduleList) {
  modules.forEach((module, index) => {
    const number = index + 1;
    const card = document.createElement("article");
    card.className = "module-card";

    const label = document.createElement("p");
    label.className = "weight";
    label.textContent = `Module ${number}`;
    const heading = document.createElement("h3");
    heading.textContent = module.name;
    const summary = document.createElement("p");
    summary.textContent = module.summary;
    const links = document.createElement("p");
    links.className = "module-links";
    const lesson = document.createElement("a");
    lesson.href = `docs/pages/course.html?module=${number}`;
    lesson.textContent = "Open module";
    const practice = document.createElement("a");
    practice.href = `docs/pages/exam.html?module=${number}`;
    practice.textContent = "Module practice";
    links.append(lesson, document.createTextNode(" · "), practice);
    card.append(label, heading, summary, links);
    moduleList.append(card);
  });
}

if (errorMessage) errorMessage.hidden = true;
if (loadingMessage) loadingMessage.hidden = true;
