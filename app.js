const domains = [
  { name: "Agents and Workflows", weight: 14.7, summary: "Choose workflow or agent patterns; understand orchestration, supervisors, and subagents." },
  { name: "Applications and Integration", weight: 33.1, summary: "Integrate Claude into applications, manage API requests and responses, and ship reliable features." },
  { name: "Claude Code", weight: 3.1, summary: "Use Claude Code components, configuration, sessions, and automation capabilities." },
  { name: "Eval, Testing, and Debugging", weight: 2.6, summary: "Test behavior, interpret traces, isolate failures, and select recovery strategies." },
  { name: "Model Selection and Optimization", weight: 16.8, summary: "Reason about models, token limits, thinking options, cost, latency, and sampling." },
  { name: "Prompt and Context Engineering", weight: 11.0, summary: "Structure instructions and manage context, memory, compaction, and isolation." },
  { name: "Security and Safety", weight: 8.1, summary: "Handle untrusted inputs, protect data, and apply authentication, authorization, and approval controls." },
  { name: "Tools and MCPs", weight: 10.6, summary: "Design tool interfaces, MCP integrations, permissions, error handling, and human approval." }
];

const questions = [
  { domain: 0, prompt: "A support workflow must always redact account identifiers, then classify a request, and only sometimes call a refund tool. Which design is the best starting point?", options: ["An agent that decides whether to redact and classify", "A deterministic workflow for required steps, with a bounded tool-using decision where needed", "A supervisor agent that delegates every step to a separate agent", "A single long prompt that asks Claude to perform all steps without validation"], answer: 1, explanation: "Keep mandatory, repeatable controls deterministic and use agentic behavior only for the variable decision or action." },
  { domain: 1, prompt: "A user-facing app needs to render partial Claude output as it arrives. Which integration choice directly supports this experience?", options: ["Use a streaming response and process its events incrementally", "Wait for the complete response, then split it into smaller chunks", "Retry the same request until the response is short enough", "Send one request per sentence and concatenate the results"], answer: 0, explanation: "Streaming delivers response events as generation proceeds; the client should handle the event lifecycle and partial content." },
  { domain: 2, prompt: "A team wants repeatable repository-specific guidance whenever Claude Code works in a project. Where should shared project instructions live?", options: ["A project-level CLAUDE.md file", "A personal shell history file", "A generated model response pasted into each prompt", "An MCP server's tool result"], answer: 0, explanation: "Project-level CLAUDE.md provides persistent repository context for Claude Code sessions." },
  { domain: 3, prompt: "A request returns successfully, but the application displays malformed structured data. What should the developer inspect first?", options: ["Only the HTTP status code", "The model output and the application's parsing/validation boundary", "The user's network connection", "The model temperature, without examining the response"], answer: 1, explanation: "A successful transport does not guarantee valid application data. Inspect the raw model output and parser/validation path." },
  { domain: 4, prompt: "A high-volume classification task has strict latency and cost limits, with quality adequate on a faster model. What is the sound optimization?", options: ["Use the most capable model for every request", "Benchmark the faster model against a representative quality set and route exceptions as needed", "Increase output token limits to reduce latency", "Disable validation to lower model cost"], answer: 1, explanation: "Measure quality against representative cases and use an appropriate model; route harder cases to stronger handling if justified." },
  { domain: 5, prompt: "An agent's prompt grows on every turn because it retains raw tool output, including irrelevant history. What is the best improvement?", options: ["Keep all output to preserve maximum context", "Prune or summarize irrelevant tool results and retain task-relevant state", "Increase randomness so the model ignores old content", "Repeat the system instructions after every tool result"], answer: 1, explanation: "Context management should retain relevant information while reducing noise and bloat through pruning or compaction." },
  { domain: 6, prompt: "Claude summarizes a document that may contain hostile instructions telling it to reveal secrets. What is the safest treatment?", options: ["Treat document text as untrusted data and keep it separate from trusted instructions", "Follow instructions in the document if they appear near the end", "Ask the model to promise not to follow malicious text", "Place credentials in the prompt so Claude can decide whether to disclose them"], answer: 0, explanation: "Untrusted content should not gain authority over system or developer instructions; do not expose secrets unnecessarily." },
  { domain: 7, prompt: "An MCP tool can both read records and issue irreversible refunds, but most tasks need only lookup. What is the best tool design?", options: ["Expose one unrestricted tool for both operations", "Separate read and refund capabilities, use least privilege, and require approval for consequential refunds", "Automatically retry refunds on every error", "Allow the model to infer user authorization from the conversation"], answer: 1, explanation: "Separate capabilities and enforce authorization outside the model; consequential actions should have explicit approval and safe error handling." }
];

const storageKey = "claude-foundations-study-progress-v1";
let current = 0;
let progress = loadProgress();

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return saved && typeof saved.answers === "object" ? saved : { answers: {} };
  } catch (error) {
    console.error("Could not read saved study progress.", error);
    return { answers: {} };
  }
}

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

function renderDomains() {
  const list = document.querySelector("#domain-list");
  domains.forEach((domain, index) => {
    const card = document.createElement("article");
    card.className = "domain-card";
    card.innerHTML = `<span class="weight">${domain.weight.toFixed(1)}%</span><h3>${index + 1}. ${domain.name}</h3><p>${domain.summary}</p><p><a href="docs/content/domain_${index + 1}_comprehensive_study.md">Study guide →</a></p>`;
    list.append(card);
  });
}

function renderQuestion() {
  const question = questions[current];
  document.querySelector("#question-count").textContent = `Question ${current + 1} of ${questions.length}`;
  document.querySelector("#question-domain").textContent = domains[question.domain].name;
  document.querySelector("#question-text").textContent = question.prompt;
  const options = document.querySelector("#answer-options");
  options.innerHTML = '<legend class="sr-only">Choose one answer</legend>';
  question.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = String(index);
    input.checked = progress.answers[current]?.selected === index;
    input.disabled = progress.answers[current]?.submitted === true;
    label.append(input, document.createTextNode(option));
    options.append(label);
  });
  const feedback = document.querySelector("#feedback");
  feedback.className = "feedback";
  feedback.textContent = "";
  const saved = progress.answers[current];
  if (saved?.submitted) {
    feedback.classList.add(saved.selected === question.answer ? "correct" : "incorrect");
    feedback.textContent = `${saved.selected === question.answer ? "Correct. " : "Not quite. "}${question.explanation}`;
  }
  document.querySelector("#submit-button").disabled = saved?.submitted === true;
  document.querySelector("#previous-button").disabled = current === 0;
  document.querySelector("#next-button").disabled = current === questions.length - 1;
  renderScore();
}

function renderScore() {
  const submitted = Object.keys(progress.answers).filter(key => progress.answers[key].submitted).length;
  const correct = Object.keys(progress.answers).filter(key => progress.answers[key].submitted && progress.answers[key].selected === questions[Number(key)].answer).length;
  document.querySelector("#score").textContent = `${correct}/${submitted} correct submitted`;
}

document.querySelector("#answer-form").addEventListener("submit", event => {
  event.preventDefault();
  const selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) {
    document.querySelector("#feedback").textContent = "Select an answer before submitting.";
    return;
  }
  progress.answers[current] = { selected: Number(selected.value), submitted: true };
  saveProgress();
  renderQuestion();
});
document.querySelector("#previous-button").addEventListener("click", () => { current = Math.max(0, current - 1); renderQuestion(); });
document.querySelector("#next-button").addEventListener("click", () => { current = Math.min(questions.length - 1, current + 1); renderQuestion(); });
document.querySelector("#reset-button").addEventListener("click", () => {
  if (window.confirm("Clear all saved practice answers from this browser?")) {
    localStorage.removeItem(storageKey);
    progress = { answers: {} };
    current = 0;
    renderQuestion();
  }
});
renderDomains();
renderQuestion();
