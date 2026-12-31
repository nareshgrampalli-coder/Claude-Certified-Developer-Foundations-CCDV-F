"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { render } = require("../docs/assets/js/course_markdown.js");

const lessonRoot = path.join(__dirname, "..", "docs", "content", "developer_course");

test("fenced code is escaped and left untouched by inline formatting", () => {
  const html = render("```json\n{\"allow\": [\"Bash(npm run test:*)\"], \"tag\": \"<b>\"}\n```");
  assert.match(html, /<pre><code class="language-json">/);
  assert.match(html, /Bash\(npm run test:\*\)/);
  assert.match(html, /&lt;b&gt;/);
  assert.doesNotMatch(html, /<em>|<b>/);
});

test("inline code keeps asterisks and links literal", () => {
  const html = render("Use `Read(./.env*)` and `[x](y)` but *not* that.");
  assert.match(html, /<code>Read\(\.\/\.env\*\)<\/code>/);
  assert.match(html, /<code>\[x\]\(y\)<\/code>/);
  assert.match(html, /<em>not<\/em>/);
});

test("tables, callouts, and resumed numbered lists render", () => {
  const html = render("| A | B |\n| --- | --- |\n| `a\\|b` | 2 |\n\n> **Exam tip:** read `stop_reason`.\n\n3. third step");
  assert.match(html, /<th scope="col">A<\/th>/);
  assert.match(html, /<td><code>a\|b<\/code><\/td>/);
  assert.match(html, /<blockquote><p><strong>Exam tip:<\/strong> read <code>stop_reason<\/code>\.<\/p><\/blockquote>/);
  assert.match(html, /<ol start="3"><li>third step<\/li><\/ol>/);
});

test("Mermaid fences provide a diagram target and an escaped source fallback", () => {
  const html = render("```mermaid\nflowchart LR\n  A[User] --> B[Model]\n```");
  assert.match(html, /<figure class="course-diagram"><pre class="mermaid"/);
  assert.match(html, /<details class="course-diagram-source"><summary>View diagram source<\/summary>/);
  assert.match(html, /<code class="language-mermaid">flowchart LR\n  A\[User\] --&gt; B\[Model\]<\/code>/);
});

test("every lesson page renders without leaking raw Markdown syntax", () => {
  fs.readdirSync(lessonRoot).filter(name => name.endsWith(".md")).forEach(name => {
    const source = fs.readFileSync(path.join(lessonRoot, name), "utf8");
    const fences = source.split(/\r?\n/).filter(line => /^\s*```/.test(line)).length;
    assert.equal(fences % 2, 0, `${name}: unbalanced code fence`);
    const visible = render(source).replace(/<pre>[\s\S]*?<\/pre>/g, "").replace(/<code>[\s\S]*?<\/code>/g, "");
    assert.doesNotMatch(visible, /```|<p>\s*\||<p>#{1,6}\s|<p>&gt;|\*\*/, name);
  });
});
