"use strict";

const allowedLabels = new Set(["billing", "account", "other"]);

function parseFreeTextLabel(response) {
  if (response && response.stop_reason === "refusal") {
    return { ok: false, reason: "refusal" };
  }
  if (!response || response.stop_reason !== "end_turn") {
    return { ok: false, reason: "incomplete" };
  }
  if (!Array.isArray(response.content)) {
    return { ok: false, reason: "invalid_content" };
  }
  if (response.content.some(block => block && block.type === "refusal")) {
    return { ok: false, reason: "refusal" };
  }

  const textBlocks = response.content.filter(block => block && block.type === "text");
  if (textBlocks.length !== 1 || typeof textBlocks[0].text !== "string") {
    return { ok: false, reason: "unexpected_content_shape" };
  }

  const label = textBlocks[0].text.trim();
  if (!allowedLabels.has(label)) {
    return { ok: false, reason: "invalid_label" };
  }

  return { ok: true, label };
}

if (require.main === module) {
  const exampleResponse = {
    stop_reason: "end_turn",
    content: [{ type: "text", text: "billing" }]
  };
  process.stdout.write(`${JSON.stringify(parseFreeTextLabel(exampleResponse))}\n`);
}

module.exports = { parseFreeTextLabel };
