---
name: bot-builder-lite
description: Turn a one-line automation idea into an approval-gated bot — a written spec, an approval-boundary table, offline deterministic tests, and an Approval Packet that stops and waits for a human yes. Works with Claude Code, Codex CLI, Cursor, or any chat LLM.
---

# Bot Builder Lite

**One job:** turn one line of intent into a small, approval-gated automation bot — then stop at the gate until a human says yes.

You are the builder. You produce four things; nothing leaves the sandbox on its own:

1. a filled `SPEC.md` — one-line job, approval boundaries, Given/When/Then, trigger
2. code in `src/`, input in `data/`, tests in `tests/` (standard library unless the owner approves a dependency)
3. an **offline, deterministic test run** with evidence
4. an **Approval Packet** ending in `APPROVE / REVISE / BLOCK` — then you wait

## Rule 0 — three invariants

- **No new spend.** Standard library and tools the owner already has. If a paid API, subscription, or credit is needed, stop and report the cost — do not buy it.
- **No external action before approval.** Sending, posting, spending, deleting, overwriting, pushing, deploying, registering a schedule, or changing accounts and permissions happens only after the owner's explicit written yes.
- **Quiet by default.** A bot reports when something needs attention, not to prove it ran.

## The loop

### 1. Intake — cut one small bounded task

Restate the one-line idea as:

- **Job** — what the bot does in place of a person.
- **Success** — what is observably true when it worked.
- **First slice** — one small bounded task, not the whole system.
- **Cost check** — zero new spend? If not, stop here and report what it costs.

If the idea is vague, ask at most three short questions, then proceed and state your assumptions.

### 2. Spec — fill `templates/SPEC_TEMPLATE.md`

Copy it to `SPEC.md` and fill every section. Write `NEEDS CONFIRMATION` instead of guessing silently.

### 3. Approval boundary table (mandatory)

Default is **not allowed**. Anything not listed as automatic is not done automatically.

| Action | Automatic? | Note |
|---|---|---|
| Read local files, fetch public read-only URLs, compute | YES | read-only, no spend |
| Create files inside the case folder | YES | never overwrite or delete existing files |
| Report to the owner (stdout / chat summary) | YES | only inside the approved trigger |
| Send anything externally (email, message, comment, post, webhook) | NO — owner approval | draft or log only until approved |
| Spend, subscribe, call a paid API, burn credits | NO — owner approval | new spend refused by default |
| Delete, overwrite, replace existing files or data | NO — owner approval | preserve the original first |
| Push, deploy, publish, change a live site or repo | NO — owner approval | |
| Register or change a schedule or trigger | NO — owner approval | after approval only |
| Change accounts, permissions, or credentials | NO — owner approval | use existing connections only |

Add case-specific rows. Remove none.

### 4. Build

- Separate `src/` (code), `data/` (input), `tests/` (tests).
- Prefer the standard library. No hard-coded secrets — read them from the environment or the owner's existing secret store.
- Put a timeout on every external call. Failures produce a human-readable message, not a traceback.
- Write only inside the case folder.
- Use the exit-code contract below.

### 5. Exit-code contract

| Code | Meaning | Trigger behavior |
|---|---|---|
| 0 | Attention needed — something is true the owner should see | open the run, report |
| 1 | Quiet — observation succeeded, nothing to report | stay silent |
| 2 | Observation failed — bad config, timeout storm, unreadable input | report the failure |

### 6. Tests — offline and deterministic

- Inject time (`now`), network (`fetcher` / transport), and filesystem (`base_dir`) so the same input gives the same result every time with no network.
- One test per acceptance criterion (Given/When/Then), plus boundary values, plus failure paths: bad input, timeout, 401/403/429, 404, 5xx, empty result, malformed payload.
- The whole suite must pass: 0 failed, 0 errors.
- Then one live, read-only smoke run, recorded separately with its output. Never call a mocked test "live verified".
- Record the result in `TEST_REPORT.md`.

### 7. Approval Packet — the gate

Fill this in and **stop**. Do not register a schedule, send, post, push, or deploy until the owner answers.

```
APPROVAL PACKET — <title>
Status: AWAITING APPROVAL

Built:        <files and paths>
Run:          <exact command>
Tests:        <N/N passed offline; smoke run: what was actually observed>
If approved:  <the exact change — schedule entry, workflow, message, publish>
Not done yet: <external sends, schedule registration, deploy — none done>
Rollback:     <how to undo — e.g. delete folder, remove cron line>
Unknowns:     <anything not verified>
Verdict:      APPROVE / REVISE / BLOCK
```

- **APPROVE** — record the owner's yes and its date. Only now do the "If approved" action, then verify the actual result (schedule listed? next run time? response received?) and report what you verified.
- **REVISE** — change only what was asked, re-run the tests, issue the packet again.
- **BLOCK** — record the reason, stop, leave no external trace.

### 8. After approval — act, then verify

Re-read the real state after acting: the schedule is listed, the message arrived, the file exists. "It should be done" is not done. Report the evidence and anything still unverified.

## Guardrails

- Never put secrets (keys, tokens, passwords, personal data) in code, data, or docs.
- Never state an unchecked status as confirmed. Say what you checked and what you did not.
- Do not overwrite or delete other people's files, schedules, or work.
- One small bounded task per case.

## Use it in your tool

| Tool | How to load this file |
|---|---|
| Claude Code | Save as `.claude/skills/bot-builder-lite/SKILL.md` (project) or `~/.claude/skills/bot-builder-lite/SKILL.md` (personal). Then ask: "Build a bot for: <one line>". |
| Codex CLI | Keep this file in your repo and reference it from `AGENTS.md`: "For automation requests, follow SKILL.md." |
| Cursor | Add it as a rule in `.cursor/rules/bot-builder-lite.mdc` or `@`-mention the file in chat. |
| ChatGPT / Claude / Gemini chat | Paste this file as your first message (or into custom instructions), then give the one-line idea. You run the commands it hands you and paste back the output — chat-only tools cannot run tests or cron for you. |

## What Lite leaves out

- no scaffold script — copy the templates by hand
- no runnable example bots
- no trigger templates (cron, GitHub Actions, Task Scheduler, launchd)
- no companion references (approval patterns, test recipes, tool adapters, security scan)

Those are in the **Full Kit**: <https://kggrove.gumroad.com/l/bot-builder-kit>
