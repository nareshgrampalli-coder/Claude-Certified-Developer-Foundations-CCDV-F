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
  const domains = {
    D1: "Agents and Workflows",
    D2: "Applications and Integration",
    D3: "Claude Code",
    D4: "Eval, Testing, and Debugging",
    D5: "Model Selection and Optimization",
    D6: "Prompt and Context Engineering",
    D7: "Security and Safety",
    D8: "Tools and MCP"
  };
  // 70 items in proportion to the exam guide v1.1 domain weights (17/20/8/10/12/15/8/10%).
  const mockBlueprint = { D1: 12, D2: 14, D3: 6, D4: 7, D5: 8, D6: 10, D7: 6, D8: 7 };
  const mockSize = Object.values(mockBlueprint).reduce((sum, count) => sum + count, 0);
  const params = new URLSearchParams(window.location.search);
  const requestedModule = params.get("module");
  const selectedModule = requestedModule && /^[1-5]$/.test(requestedModule) ? Number(requestedModule) : null;
  const requestedDomain = `D${params.get("domain")}`;
  const selectedDomain = !selectedModule && domains[requestedDomain] ? requestedDomain : null;
  const isMock = !selectedModule && !selectedDomain && params.get("mode") === "mock";
  const sessionScope = selectedModule ? `module:${selectedModule}`
    : selectedDomain ? `domain:${selectedDomain}` : isMock ? "mock" : "practice";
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
  // False until the bank has enough domain-tagged questions; the mock then uses the whole bank.
  let weighted = false;

  if (selectedModule) {
    elements.pageTitle.textContent = `Module ${selectedModule} practice`;
    elements.pageDescription.textContent = `Practice questions for Module ${selectedModule}: ${modules[selectedModule - 1]}.`;
    document.title = `Module ${selectedModule} practice | Claude Developer Course`;
  } else if (selectedDomain) {
    elements.pageTitle.textContent = `${domains[selectedDomain]} practice`;
    document.title = `${domains[selectedDomain]} practice | Claude Developer Course`;
  } else if (isMock) {
    elements.pageTitle.textContent = "Cumulative course mock exam";
    elements.pageDescription.textContent = "An untimed mock exam covering the whole course.";
    document.title = "Cumulative mock exam | Claude Developer Course";
    elements.start.textContent = "Start mock exam";
  } else {
    elements.pageTitle.textContent = "Course-wide practice";
    elements.pageDescription.textContent = "Choose a randomized practice set from across all five course modules.";
    document.title = "Course practice | Claude Developer Course";
  }

  function scopedBank() {
    if (selectedModule) return bank.filter(question => question.module === selectedModule);
    if (selectedDomain) return bank.filter(question => ExamCore.domainOf(question) === selectedDomain);
    return bank;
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
      if (weighted) selected = ExamCore.chooseByDomain(bank, mockBlueprint);
      else if (isMock) {
        selected = ExamCore.shuffle(modules.flatMap((_, index) => ExamCore.chooseQuestions(bank, 10, index + 1)));
      } else selected = ExamCore.chooseQuestions(scopedBank(), count, selectedModule);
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
      const domain = ExamCore.domainOf(question);
      const feedbackLines = [
        `${correct ? "Correct." : "Incorrect."} Correct answer: ${correctOptions}`,
        `Module: ${modules[question.module - 1]}`,
        `Topic: ${question.topic}`,
        ...(domain ? [`Exam domain: ${domains[domain]} (skill ${question.skill})`] : [])
      ];
      const context = document.createElement("p");
      context.className = "feedback-context";
      context.append(...feedbackLines.flatMap((line, index) =>
        index ? [document.createElement("br"), document.createTextNode(line)] : [document.createTextNode(line)]
      ));
      const explanation = document.createElement("p");
      explanation.className = "feedback-explanation";
      const explanationLabel = document.createElement("strong");
      explanationLabel.textContent = "Explanation: ";
      explanation.append(explanationLabel, document.createTextNode(question.explanation));
      const distractorHeading = document.createElement("p");
      distractorHeading.className = "feedback-heading";
      distractorHeading.textContent = "Why the other options are incorrect:";
      const distractorList = document.createElement("ul");
      distractorList.className = "feedback-rationales";
      question.distractorExplanations.forEach(({ optionIndex, whyIncorrect }) => {
        const item = document.createElement("li");
        const option = document.createElement("strong");
        option.textContent = `${String.fromCharCode(65 + optionIndex)}. ${question.options[optionIndex]} `;
        item.append(option, document.createTextNode(whyIncorrect));
        distractorList.append(item);
      });
      elements.feedback.replaceChildren(context, explanation, distractorHeading, distractorList);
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
      : selectedDomain ? ` in ${domains[selectedDomain]} practice`
      : isMock ? " in the cumulative mock exam" : " in course-wide practice";
    elements.resultsTitle.textContent = isMock ? "Mock exam feedback" : "Practice feedback";
    elements.overall.textContent = `${score.correct} of ${score.total} correct (${score.percent}%)${scopeLabel}. This is independent study feedback, not an official score.`;
    elements.moduleResults.replaceChildren();
    const addHeading = text => {
      const heading = document.createElement("h3");
      heading.className = "score-section-title";
      heading.textContent = text;
      elements.moduleResults.append(heading);
    };
    const addLine = text => {
      const line = document.createElement("p");
      line.className = "score-line";
      line.textContent = text;
      elements.moduleResults.append(line);
    };
    addHeading("Results by exam domain");
    Object.keys(domains).forEach(domain => {
      const result = score.byDomain[domain];
      if (result) addLine(`${domains[domain]} — ${result.correct} of ${result.total} correct (${result.percent}%)`);
    });
    addHeading("Results by module");
    score.byModule.forEach((result, index) => {
      if (result.total) addLine(`Module ${index + 1}: ${modules[index]} — ${result.correct} of ${result.total} correct`);
    });
    addHeading("Results by topic");
    Object.entries(score.byTopic).forEach(([topic, result]) => {
      addLine(`${topic} — ${result.correct} of ${result.total} correct (${result.percent}%)`);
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
      const pool = scopedBank();
      weighted = isMock && Object.entries(mockBlueprint).every(([domain, needed]) =>
        bank.filter(question => ExamCore.domainOf(question) === domain).length >= needed);
      elements.filterLabel.textContent = selectedModule
        ? `Module ${selectedModule} · ${modules[selectedModule - 1]}`
        : selectedDomain ? `Exam domain · ${domains[selectedDomain]}`
          : isMock ? "Cumulative mock exam · all five modules" : "Course-wide practice · all five modules";
      const mockCount = weighted ? mockSize : modules.length * 10;
      const maxCount = isMock ? mockCount : Math.floor(pool.length / 5) * 5;
      if (selectedModule) {
        elements.pageDescription.textContent = `${pool.length} original questions are available for Module ${selectedModule}. Choose a session in five-question increments.`;
      } else if (selectedDomain) {
        elements.pageDescription.textContent = `${pool.length} original questions cover ${domains[selectedDomain]}. Choose a session in five-question increments.`;
      } else if (isMock && !weighted) {
        elements.pageDescription.textContent = `The cumulative mock exam draws ${mockCount} questions, ten from each module. This practice exam is untimed and is not an official assessment.`;
      } else if (isMock) {
        elements.pageDescription.textContent = `The mock exam draws ${mockSize} questions from the bank in proportion to the official domain weights. The real exam allows 120 minutes; this practice exam is untimed and is not an official assessment.`;
      } else {
        elements.pageDescription.textContent = `${bank.length} original questions span all five modules. Choose a session in five-question increments, or start the exam-length mock.`;
      }
      elements.count.replaceChildren();
      if (maxCount < 5) {
        const option = document.createElement("option");
        option.textContent = "Not enough questions for a five-question session";
        option.value = "";
        elements.count.append(option);
        elements.count.disabled = true;
        elements.start.disabled = true;
        elements.limit.textContent = `${pool.length} question(s) available; at least five are required.`;
      } else {
        const firstCount = isMock ? maxCount : 5;
        for (let amount = firstCount; amount <= maxCount; amount += 5) {
          const option = document.createElement("option");
          option.value = String(amount);
          option.textContent = String(amount);
          elements.count.append(option);
        }
        elements.count.value = String(maxCount);
        elements.count.disabled = isMock;
        elements.limit.textContent = !isMock
          ? `${pool.length} questions available; choose in increments of five.`
          : weighted
            ? `${mockSize} questions per attempt, drawn from ${bank.length}; each attempt follows the domain weights.`
            : `${mockCount} questions per attempt, drawn from ${bank.length}.`;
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
