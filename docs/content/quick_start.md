# CCDV-F quick start

This independent guide is for developers who already know programming, HTTP APIs, JSON, and command-line workflows. The official guide describes a typical candidate with one to five years of software-engineering experience and at least six months working hands-on with Claude or comparable LLM-based systems. It is not a substitute for hands-on work or the current official exam guide.

## First session

1. Read the exam guide and note which version is effective on your planned exam date. Version 1.0 remains effective through December 6, 2026; Version 1.1 is stated to take effect December 7, 2026.
2. Take the short practice sampler on the home page without looking up answers. Record which decisions felt uncertain.
3. Read the matching domain guides and follow their official documentation links.
4. Build a small Claude API feature: validate input, call the model, handle errors, validate output, and log safe operational metadata.
5. Reattempt the sampler and explain why each distractor is unsafe, inefficient, or mismatched to the requirement.

## Suggested weekly rhythm

Allow four weeks at roughly five to seven hours per week (about 20–28 hours total), balancing short reading sessions with coding and evaluation exercises. In weeks one and two, focus on Applications and Integration, Agents and Workflows, and Model Selection and Optimization. In week three, cover Prompt and Context Engineering, Tools and MCPs, and Security and Safety. In week four, revisit Claude Code and Eval, Testing, and Debugging, then run a small end-to-end project review.

The Version 1.0 blueprint weights are: Agents and Workflows 14.7%; Applications and Integration 33.1%; Claude Code 3.1%; Eval, Testing, and Debugging 2.6%; Model Selection and Optimization 16.8%; Prompt and Context Engineering 11.0%; Security and Safety 8.1%; Tools and MCPs 10.6%. Version 1.1 revises these weights; check the current guide.

## Learning loop

For each topic: state the requirement, compare at least two implementation choices, build a small example, test normal and failure cases, and write down the tradeoff. Prioritize a correct, bounded, secure implementation over a clever but untestable agent.
