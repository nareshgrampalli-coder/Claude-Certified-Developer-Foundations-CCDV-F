"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { shuffle, chooseQuestions, createSession, restoreSession, isComplete, isCorrect, scoreSession } = require("../docs/assets/js/exam_core.js");

const bank = Array.from({ length: 20 }, (_, index) => ({
  id: `q${index}`,
  module: index < 10 ? 1 : 2,
  skill: index === 0 ? "D2.1" : undefined,
  options: ["a", "b", "c", "d"],
  type: index === 0 ? "multiple" : "single",
  answer: index === 0 ? [0, 2] : [1]
}));

test("shuffle preserves every item exactly once", () => {
  const result = shuffle(bank, () => 0.37);
  assert.equal(result.length, bank.length);
  assert.deepEqual(new Set(result.map(item => item.id)), new Set(bank.map(item => item.id)));
});

test("exam selection validates five-question increments and module limits", () => {
  assert.equal(chooseQuestions(bank, 10, null, () => 0.4).length, 10);
  const moduleQuestions = chooseQuestions(bank, 10, 1, () => 0.4);
  assert.equal(moduleQuestions.length, 10);
  assert.ok(moduleQuestions.every(question => question.module === 1));
  assert.ok(moduleQuestions.some(question => question.skill === "D2.1"));
  assert.throws(() => chooseQuestions(bank, 7), RangeError);
  assert.throws(() => chooseQuestions(bank, 15, 1), RangeError);
});

test("answer validation handles single and multiple response without duplicates", () => {
  assert.equal(isCorrect(bank[1], [1]), true);
  assert.equal(isCorrect(bank[1], [0]), false);
  assert.equal(isCorrect(bank[0], [2, 0]), true);
  assert.equal(isCorrect(bank[0], [0, 0, 2]), false);
  assert.equal(isCorrect(bank[0], [0]), false);
});

test("saved question order is preserved when a session is restored", () => {
  const selected = chooseQuestions(bank, 10, null, () => 0.41);
  const session = createSession(selected, "all");
  session.currentIndex = 4;
  session.answers[selected[0].id] = { selected: [1], submitted: true };
  const restored = restoreSession(JSON.parse(JSON.stringify(session)), bank, "all");
  assert.deepEqual(restored.questionIds, session.questionIds);
  assert.equal(restored.currentIndex, 4);
  assert.equal(restored.answers[selected[0].id].submitted, true);
  assert.equal(restoreSession(session, bank, 1), null);
});

test("session completion requires every selected question to be submitted", () => {
  const session = createSession(bank.slice(0, 2), "all");
  assert.equal(isComplete(session), false);
  session.answers[bank[0].id] = { selected: [1], submitted: true };
  assert.equal(isComplete(session), false);
  session.answers[bank[1].id] = { selected: [1], submitted: true };
  assert.equal(isComplete(session), true);
});

test("score reports rounded overall and per-module outcomes", () => {
  const questions = [bank[0], bank[1], bank[10]];
  const score = scoreSession(questions, [
    { selected: [0, 2] },
    { selected: [0] },
    { selected: [1] }
  ], 5);
  assert.equal(score.correct, 2);
  assert.equal(score.total, 3);
  assert.equal(score.percent, 67);
  assert.deepEqual(score.byModule[0], { correct: 1, total: 2 });
  assert.deepEqual(score.byModule[1], { correct: 1, total: 1 });
});

test("score reports correct and total outcomes by topic", () => {
  const questions = [
    { ...bank[0], topic: "Workflow orchestration" },
    { ...bank[1], topic: "Workflow orchestration" },
    { ...bank[10], topic: "API integration" }
  ];
  const score = scoreSession(questions, [
    { selected: [0, 2] },
    { selected: [0] },
    { selected: [1] }
  ], 5);
  assert.deepEqual(score.byTopic["Workflow orchestration"], { correct: 1, total: 2, percent: 50 });
  assert.deepEqual(score.byTopic["API integration"], { correct: 1, total: 1, percent: 100 });
});
