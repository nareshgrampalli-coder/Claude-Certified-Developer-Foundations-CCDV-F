"use strict";

(() => {
  const storageKey = "claude-developer-course-session-v1";
  const modules = [
    "MSO Foundations",
    "Production-Grade Prompting, Agents & Tool-use",
    "Claude Code, MCP & Integration",
    "Production Engineering, Evals, and Security",
    "Accelerators and IP Contribution"
  ];
  const params = new URLSearchParams(window.location.search);
  const requestedModule = params.get("module");
  const selectedModule = requestedModule && /^[1-5]$/.test(requestedModule) ? Number(requestedModule) : null;
  const isMock = !selectedModule && params.get("mode") === "mock";
  const sessionScope = selectedModule ? `module:${selectedModule}` : isMock ? "mock" : "practice";
  const elements = Object.fromEntries([
    ["error", "exam-error"], ["loading", "loading-state"], ["pageTitle", "practice-page-title"],
    ["pageDescription", "practice-page-description"], ["formatNote", "practice-format-note"],
    ["setup", "setup-panel"], ["filterLabel", "module-filter-label"],
    ["count", "question-count-select"], ["limit", "bank-limit"], ["start", "start-button"],
    ["resume", "resume-button"], ["reset", "reset-session-button"],
    ["questionPanel", "question-panel"], ["questionProgress", "question-progress"],
    ["questionModule", "question-module"], ["questionText", "question-text"],
    ["form", "question-form"], ["options", "question-options"],
    ["instruction", "selection-instruction"], ["back", "back-button"],
    ["submit", "answer-submit"], ["forward", "forward-button"],
    ["pause", "pause-button"], ["scorecard", "scorecard-button"], ["feedback", "answer-feedback"],
    ["results", "results-panel"], ["resultsTitle", "results-title"], ["overall", "overall-result"],
    ["moduleResults", "module-results"], ["review", "review-button"],
    ["finish", "finish-button"]
  ].map(([key, id]) => [key, document.getElementById(id)]));

  let bank = [];
  let session = null;
  let reviewMode = false;

  if (selectedModule) {
    elements.pageTitle.textContent = `Module ${selectedModule} practice`;
    elements.pageDescription.textContent = `Practice questions for Module ${selectedModule}: ${modules[selectedModule - 1]}.`;
    document.title = `Module ${selectedModule} practice | Claude Developer Course`;
  } else if (isMock) {
    elements.pageTitle.textContent = "Cumulative course mock exam";
    elements.pageDescription.textContent = "A comprehensive, untimed mock exam with equal representation from all five course modules.";
    document.title = "Cumulative mock exam | Claude Developer Course";
    elements.start.textContent = "Start mock exam";
  } else {
    elements.pageTitle.textContent = "Course-wide practice";
    elements.pageDescription.textContent = "Choose a randomized practice set from across all five course modules.";
    document.title = "Course practice | Claude Developer Course";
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
      console.error("Could not read saved course session.", error);
      setError("Saved practice progress could not be read. You can reset it and start a new session.");
      return null;
    }
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(session));
    } catch (error) {
      console.error("Could not save course session.", error);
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
    const compatible = ExamCore.restoreSession(saved, bank, sessionScope);
    elements.resume.hidden = !compatible;
    elements.reset.hidden = !saved;
  }

  function startNew() {
    const saved = readSaved();
    if (saved && !window.confirm("Starting a new session will replace the saved course practice session. Continue?")) return;
    const count = Number(elements.count.value);
    let selected;
    try {
      selected = ExamCore.chooseQuestions(bank, count, selectedModule);
    } catch (error) {
      setError(error.message);
      return;
    }
    session = ExamCore.createSession(selected, sessionScope);
    reviewMode = false;
    save();
    renderQuestion();
  }

  function resumeSaved() {
    const saved = readSaved();
    const restored = ExamCore.restoreSession(saved, bank, sessionScope);
    if (!restored) {
      setError("No compatible saved course session is available.");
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
      setError("A saved question is missing from the current course bank. Reset the saved session and begin again.");
      return;
    }
    elements.setup.hidden = true;
    elements.results.hidden = true;
    elements.questionPanel.hidden = false;
    elements.questionProgress.textContent = `Question ${session.currentIndex + 1} of ${session.questionIds.length}${reviewMode ? " · Review" : ""}`;
    elements.questionModule.textContent = `Module ${question.module}: ${modules[question.module - 1]}`;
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
      if (submittedCorrectly && savedAnswer.selected.includes(index)) label.classList.add("correct-selection");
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
        `Module: ${modules[question.module - 1]}`,
        `Topic: ${question.topic}`,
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
    const score = ExamCore.scoreSession(questions, answers, modules.length);
    elements.setup.hidden = true;
    elements.questionPanel.hidden = true;
    elements.results.hidden = false;
    const scopeLabel = selectedModule
      ? ` in Module ${selectedModule} practice`
      : isMock ? " in the cumulative mock exam" : " in course-wide practice";
    elements.resultsTitle.textContent = isMock ? "Mock exam feedback" : "Practice feedback";
    elements.overall.textContent = `${score.correct} of ${score.total} correct (${score.percent}%)${scopeLabel}. This is independent study feedback, not an official score.`;
    elements.moduleResults.replaceChildren();
    const moduleHeading = document.createElement("h3");
    moduleHeading.className = "score-section-title";
    moduleHeading.textContent = "Results by module";
    elements.moduleResults.append(moduleHeading);
    score.byModule.forEach((result, index) => {
      if (!result.total) return;
      const line = document.createElement("p");
      line.className = "score-line";
      line.textContent = `Module ${index + 1}: ${modules[index]} — ${result.correct} of ${result.total} correct`;
      elements.moduleResults.append(line);
    });
    const topicHeading = document.createElement("h3");
    topicHeading.className = "score-section-title";
    topicHeading.textContent = "Results by topic";
    elements.moduleResults.append(topicHeading);
    Object.entries(score.byTopic).forEach(([topic, result]) => {
      const line = document.createElement("p");
      line.className = "score-line";
      line.textContent = `${topic} — ${result.correct} of ${result.total} correct (${result.percent}%)`;
      elements.moduleResults.append(line);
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
    if (window.confirm("Permanently clear the saved course practice session from this browser?")) {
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
      if (!response.ok) throw new Error(`Course question bank request failed (${response.status}).`);
      bank = await response.json();
      if (!Array.isArray(bank) || bank.length === 0) throw new Error("Course question bank is empty or invalid.");
      const scopedBank = selectedModule ? bank.filter(question => question.module === selectedModule) : bank;
      if (isMock && modules.some((_, index) => bank.filter(question => question.module === index + 1).length !== bank.length / modules.length)) {
        throw new Error("The cumulative mock exam bank must have equal question counts for all five modules.");
      }
      elements.filterLabel.textContent = selectedModule
        ? `Module ${selectedModule} · ${modules[selectedModule - 1]}`
        : isMock ? "Cumulative mock exam · all five modules" : "Course-wide practice · all five modules";
      const maxCount = Math.floor(scopedBank.length / 5) * 5;
      if (selectedModule) {
        elements.pageDescription.textContent = `${scopedBank.length} original questions are available for Module ${selectedModule}. Choose a five- or ten-question practice session.`;
      } else if (isMock) {
        elements.pageDescription.textContent = `The cumulative mock exam includes all ${bank.length} questions, with equal representation from each module. This practice exam is untimed and is not an official assessment.`;
      } else {
        elements.pageDescription.textContent = `${bank.length} original questions span all five modules. Choose a session in five-question increments, or start the cumulative mock exam.`;
      }
      elements.count.replaceChildren();
      if (maxCount < 5) {
        const option = document.createElement("option");
        option.textContent = "Not enough questions for a five-question session";
        option.value = "";
        elements.count.append(option);
        elements.count.disabled = true;
        elements.start.disabled = true;
        elements.limit.textContent = `This module has ${scopedBank.length} question(s); at least five are required.`;
      } else {
        const firstCount = isMock ? maxCount : 5;
        const lastCount = isMock ? maxCount : maxCount;
        for (let amount = firstCount; amount <= lastCount; amount += 5) {
          const option = document.createElement("option");
          option.value = String(amount);
          option.textContent = String(amount);
          elements.count.append(option);
        }
        elements.count.value = String(maxCount);
        elements.count.disabled = isMock;
        elements.limit.textContent = isMock
          ? `${scopedBank.length} questions; all five modules are equally represented.`
          : `${scopedBank.length} questions available; choose in increments of five.`;
      }
      elements.loading.hidden = true;
      showSetup();
    } catch (error) {
      console.error("Could not initialize course practice.", error);
      elements.loading.hidden = true;
      setError(`Could not load course questions. ${error.message} Serve the project over HTTP instead of opening the file directly.`);
      elements.start.disabled = true;
    }
  }

  initialize();
})();
