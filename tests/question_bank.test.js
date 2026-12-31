"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const bankPath = path.join(__dirname, "..", "docs", "content", "question_bank.json");
const bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
const releasedDomains = { D1: 12, D2: 14, D3: 6, D4: 7, D5: 8, D6: 10, D7: 6, D8: 7 };

test("question bank is unique and has at least ten questions for each module", () => {
  assert.equal(new Set(bank.map(question => question.id)).size, bank.length);
  assert.equal(new Set(bank.map(question => question.prompt)).size, bank.length);
  for (let module = 1; module <= 5; module += 1) {
    assert.ok(bank.filter(question => question.module === module).length >= 10);
  }
});

test("released domains have enough tagged questions and every tag is a known skill", () => {
  const syllabusPath = path.join(__dirname, "..", "research", "syllabus.json");
  const { skills } = JSON.parse(fs.readFileSync(syllabusPath, "utf8")).objective_traceability;
  const skillIds = new Set(skills.map(skill => skill.id));
  bank.filter(question => question.skill).forEach(question => assert.ok(skillIds.has(question.skill), question.id));
  Object.entries(releasedDomains).forEach(([domain, minimum]) => {
    assert.ok(bank.filter(question => question.skill?.startsWith(`${domain}.`)).length >= minimum, domain);
  });
});

test("Domain 2 questions cover each skill, vary answer positions, and do not key on the longest option", () => {
  const questions = bank.filter(question => question.skill?.startsWith("D2."));
  const skills = new Set(questions.map(question => question.skill));
  const answerPositions = new Set(questions.flatMap(question => question.answer));

  ["D2.1", "D2.2", "D2.3", "D2.4"].forEach(skill => assert.ok(skills.has(skill), skill));
  assert.deepEqual([...answerPositions].sort(), [0, 1, 2, 3]);
  questions.forEach(question => {
    const longestOption = Math.max(...question.options.map(option => option.length));
    question.answer.forEach(index => assert.ok(question.options[index].length < longestOption, question.id));
  });
});

test("Domain 3 questions cover both skills, vary answer positions, and do not key on the longest option", () => {
  const questions = bank.filter(question => question.skill?.startsWith("D3."));
  const skills = new Set(questions.map(question => question.skill));
  const answerPositions = new Set(questions.flatMap(question => question.answer));

  ["D3.1", "D3.2"].forEach(skill => assert.ok(skills.has(skill), skill));
  assert.deepEqual([...answerPositions].sort(), [0, 1, 2, 3]);
  questions.forEach(question => {
    const longestOption = Math.max(...question.options.map(option => option.length));
    question.answer.forEach(index => assert.ok(question.options[index].length < longestOption, question.id));
  });
});

test("Domain 4 questions cover both skills, vary answer positions, and do not key on the longest option", () => {
  const questions = bank.filter(question => question.skill?.startsWith("D4."));
  const skills = new Set(questions.map(question => question.skill));
  const answerPositions = new Set(questions.flatMap(question => question.answer));

  ["D4.1", "D4.2"].forEach(skill => assert.ok(skills.has(skill), skill));
  assert.deepEqual([...answerPositions].sort(), [0, 1, 2, 3]);
  questions.forEach(question => {
    const longestOption = Math.max(...question.options.map(option => option.length));
    question.answer.forEach(index => assert.ok(question.options[index].length < longestOption, question.id));
  });
});

test("Domain 5 questions cover all skills, vary answer positions, and do not key on the longest option", () => {
  const questions = bank.filter(question => question.skill?.startsWith("D5."));
  const skills = new Set(questions.map(question => question.skill));
  const answerPositions = new Set(questions.flatMap(question => question.answer));

  ["D5.1", "D5.2", "D5.3"].forEach(skill => assert.ok(skills.has(skill), skill));
  assert.deepEqual([...answerPositions].sort(), [0, 1, 2, 3]);
  questions.forEach(question => {
    const longestOption = Math.max(...question.options.map(option => option.length));
    question.answer.forEach(index => assert.ok(question.options[index].length < longestOption, question.id));
  });
});

test("Domain 6 questions cover all skills, vary answer positions, and do not key on the longest option", () => {
  const questions = bank.filter(question => question.skill?.startsWith("D6."));
  const skills = new Set(questions.map(question => question.skill));
  const answerPositions = new Set(questions.flatMap(question => question.answer));

  ["D6.1", "D6.2", "D6.3", "D6.4"].forEach(skill => assert.ok(skills.has(skill), skill));
  assert.deepEqual([...answerPositions].sort(), [0, 1, 2, 3]);
  questions.forEach(question => {
    const longestOption = Math.max(...question.options.map(option => option.length));
    question.answer.forEach(index => assert.ok(question.options[index].length < longestOption, question.id));
  });
});

test("Domain 7 questions cover all skills, vary answer positions, and do not key on the longest option", () => {
  const questions = bank.filter(question => question.skill?.startsWith("D7."));
  const skills = new Set(questions.map(question => question.skill));
  const answerPositions = new Set(questions.flatMap(question => question.answer));

  ["D7.1", "D7.2", "D7.3"].forEach(skill => assert.ok(skills.has(skill), skill));
  assert.deepEqual([...answerPositions].sort(), [0, 1, 2, 3]);
  questions.forEach(question => {
    const longestOption = Math.max(...question.options.map(option => option.length));
    question.answer.forEach(index => assert.ok(question.options[index].length < longestOption, question.id));
  });
});

test("Domain 8 questions cover all skills, vary answer positions, and do not key on the longest option", () => {
  const questions = bank.filter(question => question.skill?.startsWith("D8."));
  const skills = new Set(questions.map(question => question.skill));
  const answerPositions = new Set(questions.flatMap(question => question.answer));

  ["D8.1", "D8.2", "D8.3"].forEach(skill => assert.ok(skills.has(skill), skill));
  assert.deepEqual([...answerPositions].sort(), [0, 1, 2, 3]);
  questions.forEach(question => {
    const longestOption = Math.max(...question.options.map(option => option.length));
    question.answer.forEach(index => assert.ok(question.options[index].length < longestOption, question.id));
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
    const incorrectOptions = [0, 1, 2, 3].filter(index => !question.answer.includes(index));
    assert.ok(Array.isArray(question.distractorExplanations), question.id);
    assert.deepEqual(
      question.distractorExplanations.map(item => item.optionIndex).sort((left, right) => left - right),
      incorrectOptions,
      question.id
    );
    question.distractorExplanations.forEach(item => assert.ok(item.whyIncorrect.length > 30, question.id));
  });
});

test("the course-wide question bank includes an integration question for every module", () => {
  for (let module = 1; module <= 5; module += 1) {
    assert.ok(bank.some(question => question.module === module && question.topic === "Course Integration"));
  }
});

test("Module 1 course-integration practice is covered by its lesson", () => {
  const question = bank.find(item => item.id === "m1v2q10");
  const lessonPath = path.join(__dirname, "..", "docs", "content", "developer_course", "module-01-mso-foundations.md");
  const lesson = fs.readFileSync(lessonPath, "utf8");

  assert.ok(question);
  assert.equal(question.module, 1);
  assert.equal(question.topic, "Course Integration");
  assert.match(lesson, /^## 6\. Course Integration$/m);
});

test("multiple-response items state the selection count and answer positions vary", () => {
  const positions = [0, 0, 0, 0];
  bank.forEach(question => {
    question.answer.forEach(index => { positions[index] += 1; });
    if (question.type === "multiple") assert.match(question.prompt, /select two responses/i, question.id);
  });
  positions.forEach(count => assert.ok(count > 0));
});

test("version 1.1 skill mappings reference lesson sections and existing questions", () => {
  const syllabusPath = path.join(__dirname, "..", "research", "syllabus.json");
  const { lesson_root: lessonRoot, skills } = JSON.parse(fs.readFileSync(syllabusPath, "utf8")).objective_traceability;
  const questionIds = new Set(bank.map(question => question.id));
  const expectedPerDomain = [3, 4, 2, 2, 3, 4, 3, 3];

  assert.equal(skills.length, 24);
  assert.equal(new Set(skills.map(skill => skill.id)).size, skills.length);
  expectedPerDomain.forEach((count, index) => {
    assert.equal(skills.filter(skill => skill.id.startsWith(`D${index + 1}.`)).length, count);
  });
  skills.forEach(skill => {
    assert.ok(skill.lessons.length > 0, skill.id);
    skill.lessons.forEach(lesson => {
      const lessonPath = path.join(__dirname, "..", lessonRoot, lesson.file);
      const lines = fs.readFileSync(lessonPath, "utf8").split(/\r?\n/);
      lesson.sections.forEach(section => {
        assert.ok(lines.includes(`## ${section}`), `${skill.id}: ${lesson.file} / ${section}`);
      });
    });

    skill.illustrative_questions.forEach(id => assert.ok(questionIds.has(id), `${skill.id}: ${id}`));
  });
});

test("Domain 8 generated bank entries match the source skill tags", () => {
  const outputPath = path.join(__dirname, "..", "output", "CCDV-F_Question_Bank.json");
  const outputBank = JSON.parse(fs.readFileSync(outputPath, "utf8"));
  const sourceIds = bank.filter(question => question.skill?.startsWith("D8."))
    .map(question => question.id).sort();
  const outputIds = outputBank.filter(question => question.examDomainId === "D8")
    .map(question => question.id).sort();
  const sourceSkills = bank.filter(question => question.skill?.startsWith("D8."))
    .map(question => [question.id, question.skill]).sort(([left], [right]) => left.localeCompare(right));
  const outputSkills = outputBank.filter(question => question.examDomainId === "D8")
    .map(question => [question.id, question.skill]).sort(([left], [right]) => left.localeCompare(right));

  assert.deepEqual(outputIds, sourceIds);
  assert.deepEqual(outputSkills, sourceSkills);
});

test("published JSON matches every source item and explains each distractor", () => {
  const outputPath = path.join(__dirname, "..", "output", "CCDV-F_Question_Bank.json");
  const outputBank = JSON.parse(fs.readFileSync(outputPath, "utf8"));
  const publishedById = new Map(outputBank.map(question => [question.id, question]));

  assert.equal(publishedById.size, bank.length);
  bank.forEach(question => {
    const published = publishedById.get(question.id);
    assert.ok(published, question.id);
    assert.equal(published.prompt, question.prompt, question.id);
    assert.deepEqual(published.options, question.options, question.id);
    assert.deepEqual(published.answer, question.answer, question.id);
    assert.deepEqual(published.distractorExplanations, question.distractorExplanations, question.id);

    const distractorIndices = [0, 1, 2, 3].filter(index => !question.answer.includes(index));
    const rationaleIndices = (published.distractorExplanations || [])
      .map(explanation => explanation.optionIndex)
      .sort((left, right) => left - right);
    assert.deepEqual(rationaleIndices, distractorIndices, question.id);
    published.distractorExplanations.forEach(explanation => {
      assert.ok(explanation.whyIncorrect.length > 30, `${question.id}: option ${explanation.optionIndex}`);
    });
  });
});
