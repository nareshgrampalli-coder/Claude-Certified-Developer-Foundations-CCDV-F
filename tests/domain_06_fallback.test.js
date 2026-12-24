"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { parseFreeTextLabel } = require("../docs/content/developer_course/domain-06-fallback");

test("free-text fallback accepts a complete exact allowed label", () => {
  assert.deepEqual(parseFreeTextLabel({
    stop_reason: "end_turn",
    content: [{ type: "text", text: " billing \n" }]
  }), { ok: true, label: "billing" });
});

test("free-text fallback rejects incomplete, refused, and malformed responses", () => {
  assert.deepEqual(parseFreeTextLabel({
    stop_reason: "max_tokens",
    content: [{ type: "text", text: "billing" }]
  }), { ok: false, reason: "incomplete" });
  assert.deepEqual(parseFreeTextLabel({
    stop_reason: "refusal",
    content: [{ type: "text", text: "I can't help with that request." }]
  }), { ok: false, reason: "refusal" });
  assert.deepEqual(parseFreeTextLabel({
    stop_reason: "end_turn",
    content: [{ type: "text", text: "billing because the customer asked for a refund" }]
  }), { ok: false, reason: "invalid_label" });
  assert.deepEqual(parseFreeTextLabel({
    stop_reason: "end_turn",
    content: [{ type: "text", text: "billing" }, { type: "text", text: "account" }]
  }), { ok: false, reason: "unexpected_content_shape" });
});
