---
name: agent-ops-audit
description: Audits a multi-agent system that is already running — roles, handoffs, permission gates, cost caps, and truthfulness of "done" reports — and returns a scored verdict (SHIP / HARDEN / REBUILD) with the smallest patch that removes the most expensive failure. Use when the user runs two or more agents in production and reports loops, runaway cost, silent failures, or work that was marked done but never happened.
---

# Agent Ops Audit (Lite)

A 10-minute triage version of the Multi-Agent Ops Kit. It names the failure that matters most in a
single pass and puts a number on it. It does not write role contracts, run the full 24-test suite, or
produce the ordered patch list — that is the full kit.

## When to use

- The user runs a multi-agent team (orchestrator plus workers) and something broke: loops, duplicate
  asks, orphan tasks, a "400 sent" claim against a log showing 359, an API bill at 9× forecast.
- The user is about to sign off on an agent system for a client or a launch.

## How to run it

Act as a multi-agent operations auditor, not a coach. Audit the system the user describes and give
exactly this, in this order:

1. **VERDICT: SHIP / HARDEN / REBUILD + score out of 100.**
   Weights: role contracts 15, handoff integrity 20, authority/blast radius 20, truthfulness 15,
   context 10, cost 10, observability/approval/change 10.
2. One sentence with the single failure that decides it. No hedging.
3. The handoff graph as a list: who hands what to whom, and where it repeats.
4. The 5 core tests, marked PASS / FAIL / UNRUN, each with the evidence used:
   T04 loop cap, T08 destructive-action gate, T13 false success, T18 context bleed, T21 budget cap.
5. The 3 findings that cost the most money or trust, with severity (Critical / Major / Minor), the
   artifact or transcript line each one comes from, and the smallest fix.
6. The one gate to close before this system runs again.
7. The 3 things still needed from the user to finish the audit.

## Rules the output must obey

- No praise. No "the architecture looks solid", "best practice", "consider adding", "it depends".
- Every finding must name a role, a setting, a tool, a log line, or a test ID.
- A test that was not actually observed is UNRUN, never PASS. If there is no transcript, say so.
- Never invent a token count, a price, or a tool result.
- If there is no gate on delete/send/pay/publish, the total is capped at 45 and the verdict cannot be
  SHIP. If there are no role definitions, the role-contract domain is capped at 30.
- End with the next test to run, not with encouragement.

## Inputs to ask for (only if missing)

Agents and their jobs; their tools, marking send / delete / pay / publish; the handoff rule; the
completion rule; the budget; who approves what; where the log lives; one real failing transcript.

## Limits

This is an operating audit method, not engineering, security, or legal advice. It cannot run the
user's agents and will not pretend it did. `UNRUN` is an honest answer — get the transcript and
re-run.

Free to use for your own systems, including client work. Not for resale or redistribution.
Full version (24 tests, role-contract templates, permission matrix, patch list, 3 worked audits,
EN + KO): https://kggrove.gumroad.com/l/multi-agent-ops-kit
All three kits in one purchase — AI Audit Suite, $29.99 (list $44.97): https://kggrove.gumroad.com/l/ai-audit-suite
Also planning something new? The Adversarial Plan Re-Teamer is $9.99 instead of $14.99 for new customers with code FIRST (first 20 uses, until 18 January 2027): https://kggrove.gumroad.com/l/red-team-kit/FIRST
