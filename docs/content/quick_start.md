# CCDV-F quick start

This independent guide is for developers who already know programming, HTTP APIs, JSON, and command-line workflows. The official guide describes a typical candidate with one to five years of software-engineering experience and at least six months working hands-on with Claude or comparable LLM-based systems. It is not a substitute for hands-on work or the current official exam guide.

## First session

1. Read the Version 1.1 exam guide linked on the home page and confirm its requirements for your exam date.
2. Take the short practice sampler on the home page without looking up answers. Record which decisions felt uncertain.
3. Read the matching domain guides and follow their official documentation links.
4. Build a small Claude API feature: validate input, call the model, handle errors, validate output, and log safe operational metadata.
5. Reattempt the sampler and explain why each distractor is unsafe, inefficient, or mismatched to the requirement.

## Suggested weekly rhythm

Allow four weeks at roughly five to seven hours per week (about 20–28 hours total), balancing short reading sessions with coding and evaluation exercises. In weeks one and two, focus on Applications and Integration, Agents and Workflows, and Model Selection and Optimization. In week three, cover Prompt and Context Engineering, Tools and MCPs, and Security and Safety. In week four, revisit Claude Code and Eval, Testing, and Debugging, then run a small end-to-end project review.

The Version 1.1 domain weights are: Agents and Workflows 17%; Applications and Integration 20%; Claude Code 8%; Eval, Testing, and Debugging 10%; Model Selection and Optimization 12%; Prompt and Context Engineering 15%; Security and Safety 8%; Tools and MCPs 10%.

## Learning loop

For each topic: state the requirement, compare at least two implementation choices, build a small example, test normal and failure cases, and write down the tradeoff. Prioritize a correct, bounded, secure implementation over a clever but untestable agent.
