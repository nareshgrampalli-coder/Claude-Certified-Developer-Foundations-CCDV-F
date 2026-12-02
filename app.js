"use strict";

const domains = [
  { name: "Agents and Workflows", v10: 14.7, v11: 17, summary: "Choose workflow or agent patterns; understand orchestration, supervisors, and subagents." },
  { name: "Applications and Integration", v10: 33.1, v11: 20, summary: "Integrate Claude into applications, manage API requests and responses, and ship reliable features." },
  { name: "Claude Code", v10: 3.1, v11: 8, summary: "Use Claude Code components, configuration, sessions, and automation capabilities." },
  { name: "Eval, Testing, and Debugging", v10: 2.6, v11: 10, summary: "Test behavior, interpret traces, isolate failures, and select recovery strategies." },
  { name: "Model Selection and Optimization", v10: 16.8, v11: 12, summary: "Reason about models, token limits, thinking options, cost, latency, and sampling." },
  { name: "Prompt and Context Engineering", v10: 11, v11: 15, summary: "Structure instructions and manage context, memory, compaction, and isolation." },
  { name: "Security and Safety", v10: 8.1, v11: 8, summary: "Handle untrusted inputs, protect data, and apply authentication, authorization, and approval controls." },
  { name: "Tools and MCPs", v10: 10.6, v11: 10, summary: "Design tool interfaces, MCP integrations, permissions, error handling, and human approval." }
];

const domainList = document.querySelector("#domain-list");
const errorMessage = document.querySelector("#home-error");
const loadingMessage = document.querySelector("#home-loading");

if (domainList) {
  domains.forEach((domain, index) => {
    const number = index + 1;
    const card = document.createElement("article");
    card.className = "domain-card";

    const weights = document.createElement("p");
    weights.className = "weight";
    weights.textContent = `v1.0 ${domain.v10}% · v1.1 ${domain.v11}%`;
    const heading = document.createElement("h3");
    heading.textContent = `${number}. ${domain.name}`;
    const summary = document.createElement("p");
    summary.textContent = domain.summary;
    const links = document.createElement("p");
    links.className = "domain-links";
    const study = document.createElement("a");
    study.href = `docs/pages/domain.html?domain=${number}`;
    study.textContent = "Study guide";
    const practice = document.createElement("a");
    practice.href = `docs/pages/exam.html?domain=${number}`;
    practice.textContent = "Domain practice";
    links.append(study, document.createTextNode(" · "), practice);
    card.append(weights, heading, summary, links);
    domainList.append(card);
  });
}

if (errorMessage) errorMessage.hidden = true;
if (loadingMessage) loadingMessage.hidden = true;
