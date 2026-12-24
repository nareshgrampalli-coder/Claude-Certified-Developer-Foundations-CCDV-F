"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const bankPath = path.join(__dirname, "..", "docs", "content", "question_bank.json");
const bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
const expectedCounts = [10, 10, 10, 10, 10];

test("course question bank has ten unique questions for each module", () => {
  assert.equal(bank.length, 50);
  assert.equal(new Set(bank.map(question => question.id)).size, 50);
  assert.equal(new Set(bank.map(question => question.prompt)).size, 50);
  expectedCounts.forEach((expected, index) => {
    assert.equal(bank.filter(question => question.module === index + 1).length, expected);
  });
});

test("every question has a valid answer, four distinct options, and an explanation", () => {
  bank.forEach(question => {
    assert.ok(["single", "multiple"].includes(question.type), question.id);
    assert.ok(Number.isInteger(question.module) && question.module >= 1 && question.module <= 5, question.id);
    assert.equal(question.options.length, 4, question.id);
    assert.equal(new Set(question.options).size, 4, question.id);
    assert.ok(question.prompt.length > 30, question.id);
    assert.ok(question.explanation.length > 30, question.id);
    assert.ok(question.answer.length === (question.type === "single" ? 1 : 2), question.id);
    assert.equal(new Set(question.answer).size, question.answer.length, question.id);
    question.answer.forEach(index => assert.ok(Number.isInteger(index) && index >= 0 && index < 4, question.id));
  });
});

test("the course-wide question bank includes an integration question for every module", () => {
  for (let module = 1; module <= 5; module += 1) {
    assert.ok(bank.some(question => question.module === module && question.topic === "Course Integration"));
  }
});

test("multiple-response items state the selection count and answer positions vary", () => {
  const positions = [0, 0, 0, 0];
  bank.forEach(question => {
    question.answer.forEach(index => { positions[index] += 1; });
    if (question.type === "multiple") assert.match(question.prompt, /select two responses/i, question.id);
  });
  positions.forEach(count => assert.ok(count > 0));
});
