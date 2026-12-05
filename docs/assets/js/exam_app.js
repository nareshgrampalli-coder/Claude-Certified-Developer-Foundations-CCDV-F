"use strict";

(() => {
  const storageKey = "ccdv-f-exam-session-v1";
  const domains = [
    "Agents and Workflows",
    "Applications and Integration",
    "Claude Code",
    "Eval, Testing, and Debugging",
    "Model Selection and Optimization",
    "Prompt and Context Engineering",
    "Security and Safety",
    "Tools and MCPs"
  ];
  const domainTopics = [
    "Workflow orchestration and state management",
    "Application integration and reliability",
    "Claude Code development workflows",
    "Evaluation and debugging practices",
    "Model selection and optimization",
    "Prompt and context design",
    "Security and safety controls",
    "Tool use and MCP integration"
  ];
  const topicGroups = [
    [
      ["Workflow orchestration and state management", "q001 q002 q004 q005 q012 q014 q016"],
      ["Choosing between workflows, agents, and deterministic code", "q011 q013"],
      ["Subagent and supervisor coordination", "q004 q014"],
      ["Reliability limits, tool permissions, and stop conditions", "q003 q006 q007 q008 q009 q010 q015 q017"]
    ],
    [
      ["API and SDK request-response lifecycle", "q022 q028 q031 q032 q036"],
      ["Authentication, input validation, and trust boundaries", "q020 q027 q029 q030 q037"],
      ["Streaming and tool-use handoffs", "q018 q019 q028 q032"],
      ["Error handling, timeouts, retries, and idempotency", "q021 q026 q034 q036"],
      ["Integration testing and production observability", "q023 q024 q025 q033 q035"]
    ],
    [
      ["Claude Code capabilities and configuration", "q042 q043"],
      ["Project guidance, settings, commands, skills, and agents", "q038 q043"],
      ["Repository inspection and scoped implementation workflows", "q039 q042 q045"],
      ["Permissions, command approval, and safe operation", "q041 q044"],
      ["Testing, change review, and reporting validation", "q039 q040 q044 q045"]
    ],
    [
      ["Representative evaluation datasets and measurable outcomes", "q046 q047 q048 q051"],
      ["Automated checks, human review, and failure-mode coverage", "q046 q048 q052 q053"],
      ["Systematic debugging across application boundaries", "q049 q054"],
      ["Regression testing and controlled iteration", "q049 q050 q054"],
      ["Quality, latency, token use, and error-rate metrics", "q050 q051 q055"]
    ],
    [
      ["Model selection against workload requirements", "q056 q060 q064"],
      ["Token and context budgeting", "q059 q061 q066"],
      ["Reasoning and sampling controls", "q065"],
      ["Quality, latency, and cost measurement", "q056 q060 q064 q067"],
      ["Model routing and optimization", "q057 q058 q062 q063"]
    ],
    [
      ["Prompt structure, constraints, and output formats", "q069 q070 q071 q072 q076 q079 q080"],
      ["Context selection, provenance, and memory management", "q074 q077 q081"],
      ["Goal, stop-condition, and instruction-drift management", "q073 q075 q082"],
      ["Untrusted input and retrieved-content handling", "q068 q078"],
      ["Structured-output validation", "q069 q075 q076 q079"]
    ],
    [
      ["Trust boundaries and prompt injection", "q084"],
      ["Authentication, authorization, and least privilege", "q083 q085 q090"],
      ["Tool argument validation and consequential actions", "q083 q088 q089"],
      ["Privacy, data minimization, and logging", "q086 q087"],
      ["Abuse handling, human approval, and recovery", "q084 q085 q089 q090"]
    ],
    [
      ["Tool descriptions, schemas, and argument validation", "q091 q097"],
      ["MCP roles, capabilities, and protocol concepts", "q094 q099 q100"],
      ["Server identity, transport, configuration, and permissions", "q093 q095 q096"],
      ["Robust execution, timeouts, and idempotency", "q092 q098"],
      ["Safe handling of tool results and side effects", "q092 q096 q098 q100"]
    ]
  ];
  const topicByQuestionId = new Map();
  topicGroups.forEach(groups => groups.forEach(([topic, ids]) => {
    ids.split(" ").forEach(id => topicByQuestionId.set(id, topic));
  }));
  const elements = Object.fromEntries([
    "error", "loading", "pageTitle", "pageDescription", "formatNote", "setup", "filterLabel", "count", "limit", "start", "resume", "reset",
    "questionPanel", "questionProgress", "questionDomain", "questionText", "form",
    "options", "instruction", "back", "submit", "forward", "pause", "scorecard", "feedback",
    "results", "resultsTitle", "overall", "domainResults", "review", "finish"
  ].map(key => [key, document.getElementById({
    error: "exam-error", loading: "loading-state", pageTitle: "practice-page-title",
    pageDescription: "practice-page-description", formatNote: "practice-format-note",
    setup: "setup-panel", filterLabel: "domain-filter-label",
    count: "question-count-select", limit: "bank-limit", start: "start-button",
    resume: "resume-button", reset: "reset-session-button",
    questionPanel: "question-panel", questionProgress: "question-progress",
    questionDomain: "question-domain", questionText: "question-text",
    form: "question-form", options: "question-options",
    instruction: "selection-instruction", back: "back-button",
    submit: "answer-submit", forward: "forward-button",
    pause: "pause-button", scorecard: "scorecard-button", feedback: "answer-feedback",
    results: "results-panel", resultsTitle: "results-title", overall: "overall-result",
    domainResults: "domain-results", review: "review-button",
    finish: "finish-button"
  }[key])]));
  const requestedDomain = new URLSearchParams(window.location.search).get("domain");
  const domainFilter = requestedDomain && /^[1-8]$/.test(requestedDomain) ? Number(requestedDomain) : null;
  let bank = [];
  let session = null;
  let reviewMode = false;

  if (domainFilter) {
    const domainName = domains[domainFilter - 1];
    elements.pageTitle.textContent = `${domainName} practice`;
    elements.pageDescription.textContent = `Loading original questions from ${domainName} only. This untimed practice is not an official exam or score predictor.`;
    document.title = `${domainName} practice | CCDV-F Study Lab`;
    elements.filterLabel.textContent = `Questions from ${domainName} only`;
  }

  function setError(message) {
    elements.error.textContent = message;
    elements.error.hidden = false;
  }

  function readSaved() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (!saved || !Array.isArray(saved.questionIds) || !saved.answers || typeof saved.answers !== "object") return null;
      return saved;
    } catch (error) {
      console.error("Could not read saved practice session.", error);
      setError("Saved practice progress could not be read. You can reset it and start a new session.");
      return null;
    }
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(session));
    } catch (error) {
      console.error("Could not save practice session.", error);
      setError("Progress could not be saved in this browser. Check storage availability before continuing.");
    }
  }

  function getQuestions() {
    const byId = new Map(bank.map(question => [question.id, question]));
    return session.questionIds.map(id => byId.get(id)).filter(Boolean);
  }

  function currentQuestion() {
    return bank.find(question => question.id === session.questionIds[session.currentIndex]);
  }

  function completed() {
    return ExamCore.isComplete(session);
  }

  function showSetup() {
    elements.setup.hidden = false;
    elements.questionPanel.hidden = true;
    elements.results.hidden = true;
    const saved = readSaved();
    const compatible = ExamCore.restoreSession(saved, bank, domainFilter || "all");
    elements.resume.hidden = !compatible;
    elements.reset.hidden = !saved;
  }

  function startNew() {
    const saved = readSaved();
    if (saved && !window.confirm("Starting a new session will replace the saved practice session. Continue?")) return;
    const count = Number(elements.count.value);
    let selected;
    try {
      selected = ExamCore.chooseQuestions(bank, count, domainFilter || null);
    } catch (error) {
      setError(error.message);
      return;
    }
    session = ExamCore.createSession(selected, domainFilter || "all");
    reviewMode = false;
    save();
    renderQuestion();
  }

  function resumeSaved() {
    const saved = readSaved();
    const restored = ExamCore.restoreSession(saved, bank, domainFilter || "all");
    if (!restored) {
      setError("No compatible saved session is available.");
      return;
    }
    session = restored;
    reviewMode = completed();
    if (completed()) renderResults();
    else renderQuestion();
  }

  function setSelectedDraft() {
    if (!session || reviewMode) return;
    const selected = [...elements.options.querySelectorAll("input:checked")].map(input => Number(input.value));
    const question = currentQuestion();
    if (selected.length) session.drafts[question.id] = selected;
    else delete session.drafts[question.id];
    save();
  }

  function renderQuestion() {
    if (!session) return;
    const question = currentQuestion();
    if (!question) {
      setError("A saved question is missing from the current question bank. Reset the saved session and begin again.");
      return;
    }
    elements.setup.hidden = true;
    elements.results.hidden = true;
    elements.questionPanel.hidden = false;
    elements.questionProgress.textContent = `Question ${session.currentIndex + 1} of ${session.questionIds.length}${reviewMode ? " · Review" : ""}`;
    elements.questionDomain.textContent = domains[question.domain - 1];
    question.topic = topicByQuestionId.get(question.id) || domainTopics[question.domain - 1];
    elements.questionText.textContent = question.prompt;
    elements.instruction.textContent = question.type === "multiple"
      ? `Select ${question.answer.length} answers.`
      : "Select one answer.";
    elements.options.querySelectorAll(".option").forEach(option => option.remove());
    const savedAnswer = session.answers[question.id];
    const submittedCorrectly = savedAnswer?.submitted && ExamCore.isCorrect(question, savedAnswer.selected);
    const checkedValues = savedAnswer?.selected || session.drafts[question.id] || [];
    question.options.forEach((text, index) => {
      const label = document.createElement("label");
      label.className = "option";
      if (submittedCorrectly && savedAnswer.selected.includes(index)) {
        label.classList.add("correct-selection");
      }
      const input = document.createElement("input");
      input.type = question.type === "multiple" ? "checkbox" : "radio";
      input.name = "response";
      input.value = String(index);
      input.checked = checkedValues.includes(index);
      input.disabled = reviewMode || Boolean(savedAnswer?.submitted);
      label.append(input, document.createTextNode(`${String.fromCharCode(65 + index)}. ${text}`));
      elements.options.append(label);
    });
    elements.feedback.className = "feedback";
    elements.feedback.textContent = "";
    if (savedAnswer?.submitted) {
      const correct = ExamCore.isCorrect(question, savedAnswer.selected);
      elements.feedback.classList.add(correct ? "correct" : "incorrect");
      const correctOptions = question.answer.map(index =>
        `${String.fromCharCode(65 + index)}. ${question.options[index]}`
      ).join("; ");
      const feedbackLines = [
        `${correct ? "Correct." : "Incorrect."} Correct answer: ${correctOptions}`,
        `Domain: ${domains[question.domain - 1]}`,
        `Topic: ${domainTopics[question.domain - 1]}`,
        `Explanation: ${question.explanation}`
      ];
      elements.feedback.replaceChildren(...feedbackLines.flatMap((line, index) =>
        index ? [document.createElement("br"), document.createTextNode(line)] : [document.createTextNode(line)]
      ));
    }
    elements.back.disabled = session.currentIndex === 0;
    elements.forward.disabled = session.currentIndex === session.questionIds.length - 1;
    elements.submit.hidden = reviewMode || Boolean(savedAnswer?.submitted);
    elements.pause.hidden = reviewMode;
    elements.scorecard.hidden = !reviewMode && !completed();
    elements.scorecard.textContent = reviewMode ? "Return to scorecard" : "View scorecard";
    elements.back.textContent = reviewMode ? "Previous answer" : "Previous";
    elements.forward.textContent = reviewMode ? "Next answer" : "Next";
  }

  function renderResults() {
    if (!completed()) return;
    const questions = getQuestions();
    const answers = questions.map(question => ({ selected: session.answers[question.id].selected }));
    const score = ExamCore.scoreSession(questions, answers, domains.length);
    elements.setup.hidden = true;
    elements.questionPanel.hidden = true;
    elements.results.hidden = false;
    const scopeLabel = domainFilter ? ` in ${domains[domainFilter - 1]} practice` : "";
    elements.resultsTitle.textContent = domainFilter
      ? `${domains[domainFilter - 1]} practice feedback`
      : "Practice feedback";
    elements.overall.textContent = `${score.correct} of ${score.total} correct (${score.percent}%)${scopeLabel}. Practice feedback only; this is not an official exam score.`;
    elements.domainResults.replaceChildren();
    score.byDomain.forEach((result, index) => {
      if (domainFilter && index !== domainFilter - 1) return;
      const item = document.createElement("article");
      item.className = "result-item";
      const heading = document.createElement("h3");
      heading.textContent = domains[index];
      const detail = document.createElement("p");
      detail.textContent = `${result.correct} of ${result.total} correct`;
      item.append(heading, detail);
      elements.domainResults.append(item);
    });
    const topicHeading = document.createElement("h3");
    topicHeading.textContent = "Topic-wise results";
    elements.domainResults.append(topicHeading);
    Object.entries(score.byTopic).forEach(([topic, result]) => {
      const item = document.createElement("article");
      item.className = "result-item";
      const heading = document.createElement("h4");
      heading.textContent = topic;
      const detail = document.createElement("p");
      detail.textContent = `${result.correct} of ${result.total} correct (${result.percent}%)`;
      item.append(heading, detail);
      elements.domainResults.append(item);
    });
  }

  elements.form.addEventListener("change", setSelectedDraft);
  elements.form.addEventListener("submit", event => {
    event.preventDefault();
    if (!session || reviewMode) return;
    const question = currentQuestion();
    const selected = [...elements.options.querySelectorAll("input:checked")].map(input => Number(input.value));
    if (selected.length !== question.answer.length) {
      elements.feedback.className = "feedback incorrect";
      elements.feedback.textContent = question.type === "multiple"
        ? `Select exactly ${question.answer.length} answers before submitting.`
        : "Select an answer before submitting.";
      return;
    }
    session.answers[question.id] = { selected, submitted: true };
    delete session.drafts[question.id];
    save();
    renderQuestion();
  });
  elements.back.addEventListener("click", () => {
    session.currentIndex = Math.max(0, session.currentIndex - 1);
    save();
    renderQuestion();
  });
  elements.forward.addEventListener("click", () => {
    session.currentIndex = Math.min(session.questionIds.length - 1, session.currentIndex + 1);
    save();
    renderQuestion();
  });
  elements.pause.addEventListener("click", () => {
    save();
    showSetup();
  });
  elements.start.addEventListener("click", startNew);
  elements.resume.addEventListener("click", resumeSaved);
  elements.reset.addEventListener("click", () => {
    if (window.confirm("Permanently clear the saved practice session from this browser?")) {
      localStorage.removeItem(storageKey);
      session = null;
      showSetup();
    }
  });
  elements.review.addEventListener("click", () => {
    reviewMode = true;
    session.currentIndex = 0;
    renderQuestion();
  });
  elements.scorecard.addEventListener("click", () => {
    if (completed()) renderResults();
  });
  elements.finish.addEventListener("click", () => {
    session = null;
    showSetup();
  });

  async function initialize() {
    try {
      const response = await fetch("../content/question_bank.json");
      if (!response.ok) throw new Error(`Question bank request failed (${response.status}).`);
      bank = await response.json();
      if (!Array.isArray(bank) || bank.length === 0) throw new Error("Question bank is empty or invalid.");
      bank.forEach(question => {
        question.topic = topicByQuestionId.get(question.id) || domainTopics[question.domain - 1];
      });
      const scopedBank = domainFilter ? bank.filter(question => question.domain === domainFilter) : bank;
      elements.filterLabel.textContent = domainFilter
        ? `Questions from ${domains[domainFilter - 1]} only`
        : "Full bank · all eight domains";
      if (!domainFilter) {
        elements.pageDescription.textContent = `${scopedBank.length} original questions across eight domains. Choose a session in five-question increments. This untimed practice is not an official exam or score predictor.`;
      }
      if (domainFilter) {
        const domainName = domains[domainFilter - 1];
        elements.pageTitle.textContent = `${domainName} practice`;
        document.title = `${domainName} practice | CCDV-F Study Lab`;
      }
      const maxCount = Math.floor(scopedBank.length / 5) * 5;
      if (domainFilter) {
        elements.pageDescription.textContent = maxCount >= 5
          ? `${scopedBank.length} original questions are available for ${domains[domainFilter - 1]}. Choose up to ${maxCount} questions per session, in increments of five. This untimed practice is not an official exam or score predictor.`
          : `Only ${scopedBank.length} original question(s) are available for this domain; at least five are required to start a session. This is untimed practice, not an official exam or score predictor.`;
      }
      elements.count.replaceChildren();
      if (maxCount < 5) {
        const option = document.createElement("option");
        option.textContent = "Not enough questions for a five-question session";
        option.value = "";
        elements.count.append(option);
        elements.count.disabled = true;
        elements.start.disabled = true;
        elements.limit.textContent = `This bank has ${scopedBank.length} available question(s); at least five are required.`;
      } else {
        for (let amount = 5; amount <= maxCount; amount += 5) {
          const option = document.createElement("option");
          option.value = String(amount);
          option.textContent = String(amount);
          elements.count.append(option);
        }
        elements.count.value = String(maxCount);
        elements.limit.textContent = `${scopedBank.length} available; choose in increments of five.`;
      }
      elements.loading.hidden = true;
      showSetup();
    } catch (error) {
      console.error("Could not initialize practice exam.", error);
      elements.loading.hidden = true;
      setError(`Could not load practice questions. ${error.message} Serve the project over HTTP instead of opening the file directly.`);
      elements.start.disabled = true;
    }
  }

  initialize();
})();
