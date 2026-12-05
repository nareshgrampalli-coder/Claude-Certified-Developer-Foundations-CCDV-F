(function (root) {
  "use strict";

  function shuffle(items, random) {
    const result = items.slice();
    const pick = random || Math.random;
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(pick() * (index + 1));
      [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
    }
    return result;
  }

  function chooseQuestions(bank, count, module, random) {
    const candidates = module === undefined || module === null
      ? bank
      : bank.filter(question => question.module === Number(module));
    if (!Number.isInteger(count) || count < 5 || count % 5 !== 0 || count > candidates.length) {
      throw new RangeError("Choose a question count in multiples of five, up to the available module bank.");
    }
    return shuffle(candidates, random).slice(0, count);
  }

  function createSession(questions, scope) {
    return {
      scope,
      questionIds: questions.map(question => question.id),
      answers: {},
      drafts: {},
      currentIndex: 0
    };
  }

  function restoreSession(saved, bank, scope) {
    if (!saved || saved.scope !== scope || !Array.isArray(saved.questionIds) ||
        !saved.questionIds.length || new Set(saved.questionIds).size !== saved.questionIds.length ||
        saved.questionIds.some(id => !bank.some(question => question.id === id)) ||
        !saved.answers || typeof saved.answers !== "object") return null;
    return {
      scope: saved.scope,
      questionIds: saved.questionIds.slice(),
      answers: { ...saved.answers },
      drafts: saved.drafts && typeof saved.drafts === "object" ? { ...saved.drafts } : {},
      currentIndex: Number.isInteger(saved.currentIndex)
        ? Math.max(0, Math.min(saved.currentIndex, saved.questionIds.length - 1))
        : 0
    };
  }

  function isComplete(saved) {
    return Boolean(saved && saved.questionIds.length &&
      saved.questionIds.every(id => saved.answers[id]?.submitted === true));
  }

  function isCorrect(question, selected) {
    if (!Array.isArray(selected) || selected.some(index => !Number.isInteger(index) || index < 0 || index >= question.options.length)) {
      return false;
    }
    const actual = [...new Set(selected)].sort((a, b) => a - b);
    const expected = [...question.answer].sort((a, b) => a - b);
    return actual.length === selected.length &&
      actual.length === expected.length &&
      actual.every((value, index) => value === expected[index]);
  }

  function scoreSession(questions, answers, moduleCount) {
    const summary = {
      correct: 0,
      total: questions.length,
      byModule: Array.from({ length: moduleCount }, () => ({ correct: 0, total: 0 })),
      byTopic: {}
    };
    questions.forEach((question, index) => {
      const moduleScore = summary.byModule[question.module - 1];
      if (!moduleScore) throw new RangeError("Question module is outside the configured module list.");
      moduleScore.total += 1;
      if (question.topic) {
        if (!summary.byTopic[question.topic]) summary.byTopic[question.topic] = { correct: 0, total: 0 };
        summary.byTopic[question.topic].total += 1;
      }
      if (answers[index] && isCorrect(question, answers[index].selected)) {
        moduleScore.correct += 1;
        summary.correct += 1;
        if (question.topic) summary.byTopic[question.topic].correct += 1;
      }
    });
    summary.percent = summary.total ? Math.round((summary.correct / summary.total) * 100) : 0;
    Object.values(summary.byTopic).forEach(topicScore => {
      topicScore.percent = Math.round((topicScore.correct / topicScore.total) * 100);
    });
    return summary;
  }

  const api = { shuffle, chooseQuestions, createSession, restoreSession, isComplete, isCorrect, scoreSession };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ExamCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
