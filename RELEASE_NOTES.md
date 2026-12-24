# Release notes — Lite v1.0 (2026-12-11)

Free, email-free release of the three Graper Labs Orchestra kits. Three ZIP assets, three files each,
no sign-up.

## Assets

| Asset | Size | SHA-256 | Contents |
|---|---:|---|---|
| `red-team-kit-lite-v1.0.zip` | 7,836 B | `fa892f68107ebf2544a44aa0634ca51904b3fda61dbafcec3ea046397e9cb9aa` | `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_REVIEW.md` |
| `multi-agent-ops-kit-lite-v1.0.zip` | 5,908 B | `358c53a3fce409153b3b9a82d83a71c6ab8cac207c2bb60c5e292e07c1f86139` | `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_AUDIT.md` |
| `citation-audit-kit-lite-v1.0.zip` | 6,017 B | `7c8a55009b8d6879163746cfd6263404ee656642e36e27e320c1fe9f14af3e05` | `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_AUDIT.md` |

The same ZIPs are in `lite/` in the repository, so a clone and a release download are identical.

## What each Lite does

- **Plan Review Lite** — a 10-minute triage prompt plus a one-page rubric. Returns GO / PIVOT / KILL
  with a score out of 100, the three load-bearing assumptions, the arithmetic behind the user's own
  forecast, rebuilt unit economics, and the three cheapest tests that could kill the plan.
- **Agent Ops Lite** — one audit prompt plus a one-page rubric. SHIP / HARDEN / REBUILD, the handoff
  graph, five core tests marked PASS / FAIL / UNRUN, and the single gate to close first.
- **Citation Audit Lite** — a 10-citation check. CLEARED / CONDITIONAL / HOLD, one row per citation
  with a status, a snippet and an access date. No snippet, no VERIFIED.

## Tested on

Claude (Claude Code, Claude.ai Projects/Skills), ChatGPT (Projects, Custom GPT), Gemini, Cursor, and
Perplexity for the citation kit. Markdown only — no code, no login, no subscription.

## Install as a skill

```
npx skills add kgg2512/graper-labs-orchestra
```

Skills are at `skills/adversarial-plan-review`, `skills/agent-ops-audit`, `skills/citation-audit`.

## Known limits

- The Lite is one pass of the rubric. It finds the most expensive flaw, not every flaw. The full kits
  add the frameworks, the situation prompts, the full test suite or taxonomy, and the worked examples
  with all arithmetic exposed.
- The citation Lite cannot open paywalled sources; those stay `UNCHECKED` rather than guessed.
- All worked examples are fictional test cases, labeled as such, not client work.

## Upgrade paths

- Plan Review full: https://kggrove.gumroad.com/l/red-team-kit ($14.99)
- Agent Ops full: https://kggrove.gumroad.com/l/multi-agent-ops-kit ($14.99)
- Citation Audit full: https://kggrove.gumroad.com/l/citation-audit-kit ($14.99)
- All three: https://kggrove.gumroad.com/l/ai-audit-suite ($29.99)

---

# Release notes — Lite v1.1 (2026-12-19)

Same three files per kit, now with the upgrade path inside. No change to the prompts, rubrics or
samples: the only edits are the links and the upgrade block at the end of each file.

## What changed

- **Fixed the broken CTA.** Lite v1.0 shipped three `Full kit: $14.99 → [link]` placeholders in the
  Plan Review Lite files. All three now point to the Gumroad product page.
- **Added the Full Kit comparison to all three kits.** Multi-Agent Ops Lite and Citation Audit Lite
  had no link and no price anywhere in the ZIP. Every file now ends with a Lite vs Full table, the
  product link, and the AI Audit Suite link.
- **Launch offer on Kit 01.** Adversarial Plan Re-Teamer is $9.99 instead of $14.99 for new customers
  with code `FIRST` (first 20 uses, until 18 January 2027):
  https://kggrove.gumroad.com/l/red-team-kit/FIRST
- **Cross-sell between kits.** Agent Ops and Citation Audit point to the Suite and to the Kit 01
  launch offer. Prices of Kits 02, 03 and the Suite ($14.99 / $29.99) are unchanged.

## Assets

| Asset | Size | SHA-256 | Contents |
|---|---:|---|---|
| `red-team-kit-lite-v1.1.zip` | 8,618 B | `38dbdc9bc15a3c5874e19d6730b1b645426972e0b3d6b08224950be62803a6ea` | `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_REVIEW.md` |
| `multi-agent-ops-kit-lite-v1.1.zip` | 7,139 B | `0e979a107252c083d6f83423d8af8cd78152aa495c9a67fbedd8fb7abf1c6ecc` | `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_AUDIT.md` |
| `citation-audit-kit-lite-v1.1.zip` | 7,176 B | `1e8f817212f361e11dfa4bd7d472210af196f6908b0058e43e0c4ab7c2d6957f` | `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_AUDIT.md` |

Lite v1.0 stays downloadable from the `v1.0.0` release and the v1.0.0 tag.

## Upgrade paths

- Plan Review full: https://kggrove.gumroad.com/l/red-team-kit ($14.99; $9.99 with code `FIRST` for new customers, first 20 uses, until 18 January 2027)
- Agent Ops full: https://kggrove.gumroad.com/l/multi-agent-ops-kit ($14.99)
- Citation Audit full: https://kggrove.gumroad.com/l/citation-audit-kit ($14.99)
- All three: https://kggrove.gumroad.com/l/ai-audit-suite ($29.99)

---

# Release notes — v1.2.0 (2026-12-19)

Kit 04 joins the repository: the **Zero-Cost Bot Builder Kit** — approval-gated automation bots on
tools you already own (Claude Code, Codex CLI, Cursor, or ChatGPT + cron / GitHub Actions), for $0
in new spend.

## What's new

- **Bot Builder Lite (free) — `bot-builder-lite-v1.0.0.zip`** (4 files, 11,568 B): `SKILL.md`,
  `templates/SPEC_TEMPLATE.md`, `templates/BUILD_CHECKLIST.md`, `README.md`. One-page skill: one-line
  job → approval boundary table → offline deterministic tests (exit codes 0 / 1 / 2) → Approval
  Packet gate (APPROVE / REVISE / BLOCK).
- **Skill** — `skills/bot-builder/SKILL.md`, installed with `npx skills add kgg2512/graper-labs-orchestra`.
- **Full Kit — $14.99 on Gumroad** → https://kggrove.gumroad.com/l/bot-builder-kit — 36 files: full
  skill, 8 templates, scaffold `new_case.py` + 12 tests, 3 working example bots (URL health monitor,
  price watch, RSS watch — 18 files), 6 references.
- **README and landing page** now include Kit 04.

## Assets

| Asset | Size | SHA-256 | Contents |
|---|---:|---|---|
| `bot-builder-lite-v1.0.0.zip` | 11,568 B | `20f47451506212423e462fac5abc32dc732863d5e9da7e746144da3421ec72a5` | `README.md`, `SKILL.md`, `templates/SPEC_TEMPLATE.md`, `templates/BUILD_CHECKLIST.md` |
| `red-team-kit-lite-v1.1.zip` | 8,618 B | `38dbdc9bc15a3c5874e19d6730b1b645426972e0b3d6b08224950be62803a6ea` | unchanged — `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_REVIEW.md` |
| `multi-agent-ops-kit-lite-v1.1.zip` | 7,139 B | `0e979a107252c083d6f83423d8af8cd78152aa495c9a67fbedd8fb7abf1c6ecc` | unchanged — `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_AUDIT.md` |
| `citation-audit-kit-lite-v1.1.zip` | 7,176 B | `1e8f817212f361e11dfa4bd7d472210af196f6908b0058e43e0c4ab7c2d6957f` | unchanged — `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_AUDIT.md` |
| `SHA256SUMS.txt` | — | — | SHA-256 of all four ZIPs |

All three v1.1 audit-kit ZIPs are re-attached to v1.2.0 unchanged, so every
`releases/latest/download/` link for Kits 01–03 keeps resolving. `SHA256SUMS.txt` now covers all
four ZIPs (sorted by file name).

## Upgrade paths

- Bot Builder full: https://kggrove.gumroad.com/l/bot-builder-kit ($14.99)
- Plan Review full: https://kggrove.gumroad.com/l/red-team-kit ($14.99; $9.99 with code `FIRST` for new customers, first 20 uses, until 18 January 2027)
- Agent Ops full: https://kggrove.gumroad.com/l/multi-agent-ops-kit ($14.99)
- Citation Audit full: https://kggrove.gumroad.com/l/citation-audit-kit ($14.99)
- All three audit kits: https://kggrove.gumroad.com/l/ai-audit-suite ($29.99)

---

# Interactive 100-Point Evaluator (2026-12-21)

A free, standalone browser application added under `docs/evaluator/` and linked from the landing
page header, hero CTA, and the `#evaluator` section.

- **Live URL:** https://kgg2512.github.io/graper-labs-orchestra/evaluator/
- **What it does:** paste a business plan, idea summary, or bot/agent workflow spec (or load one of
  3 fictional samples) → live heuristic scan → 5-axis 100-point rubric (Demand 25 · Unit economics 20
  · Execution 20 · Risk/Moat/Legal 15 · Validation 20) with sliders and evidence-gate checkboxes →
  score /100, GO / PIVOT / KILL badge, weakness report, copy-ready deep-dive prompt, `.md` report.
- **Hard caps:** no paying customer / signed LOI / prepayment → Demand ≤ 55; unit economics not
  computable from the text → ≤ 35; total below 45 with ≥1 Fatal finding → KILL.
- **Zero cost / zero backend:** plain HTML + CSS + JavaScript. No API key, no email, no account,
  no upload, no tracking. English and Korean UI.
- **Files:** `docs/evaluator/index.html`, `styles.css`, `engine.js`, `app.js`; landing links in
  `docs/index.html`; engine tests in `tests/evaluator.quickjs.py`.
- **Not a prompt pack:** the heuristic screen is deterministic software; the full kits remain the
  deeper, framework-driven review that produces the 7-dimension scored review.

---

# Release notes — v1.3.0 (2026-12-21)

Kit 05 joins the repository: the **Approval-Gated Agent Router Kit** — deterministic routing of
messages shared by several agents and a human into `read_only` or `requires_approval` tickets,
with a crash-safe worker that runs approved tickets once and waits for the owner on everything else.

## What's new

- **Agent Router Lite (free) — `agent-router-kit-lite-v1.0.0.zip`** (5 files, 14,400 B): `README.md`,
  `skills/agent-router-lite/SKILL.md`, `templates/router_policy_template.json`,
  `templates/ticket_schema.json`, `demo/route_demo.py`. One-page skill, a valid working policy, the
  ticket JSON Schema, and an offline classification demo.
- **Skill** — `skills/agent-router-lite/SKILL.md`, installed with `npx skills add kgg2512/graper-labs-orchestra`.
- **Full Kit — $14.99 on Gumroad** → https://kggrove.gumroad.com/l/agent-router-kit — 35 files:
  Python package `agent_router` (9 modules + 2 adapters), crash-safe single-lock worker (heartbeat,
  stop file, execution receipts, outbox receipts), transports `local_queue` / `discord_rest` /
  `webhook`, executors `mock` / `subprocess` / `codex_claude_cli`, single-file offline HTML status
  dashboard, Windows/macOS/Linux scheduler templates, local demo, 225 offline tests, T04/T08/T13
  evidence document.
- **README and landing page** now include Kit 05.

## Assets

| Asset | Size | SHA-256 | Contents |
|---|---:|---|---|
| `agent-router-kit-lite-v1.0.0.zip` | 14,400 B | `7669d04c0576d72c1538b3a0966c66c9ae5a7603a0d9753024085cdac7028a3d` | `README.md`, `skills/agent-router-lite/SKILL.md`, `templates/router_policy_template.json`, `templates/ticket_schema.json`, `demo/route_demo.py` |
| `bot-builder-lite-v1.0.0.zip` | 11,568 B | `20f47451506212423e462fac5abc32dc732863d5e9da7e746144da3421ec72a5` | unchanged — `README.md`, `SKILL.md`, `templates/SPEC_TEMPLATE.md`, `templates/BUILD_CHECKLIST.md` |
| `citation-audit-kit-lite-v1.1.zip` | 7,176 B | `1e8f817212f361e11dfa4bd7d472210af196f6908b0058e43e0c4ab7c2d6957f` | unchanged — `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_AUDIT.md` |
| `multi-agent-ops-kit-lite-v1.1.zip` | 7,139 B | `0e979a107252c083d6f83423d8af8cd78152aa495c9a67fbedd8fb7abf1c6ecc` | unchanged — `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_AUDIT.md` |
| `red-team-kit-lite-v1.1.zip` | 8,618 B | `38dbdc9bc15a3c5874e19d6730b1b645426972e0b3d6b08224950be62803a6ea` | unchanged — `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_REVIEW.md` |
| `SHA256SUMS.txt` | — | — | SHA-256 of all five ZIPs |

All four earlier Lite ZIPs are re-attached to v1.3.0 unchanged, so every
`releases/latest/download/` link for Kits 01–04 keeps resolving. `SHA256SUMS.txt` now covers all
five ZIPs (sorted by file name).

## Upgrade paths

- Agent Router full: https://kggrove.gumroad.com/l/agent-router-kit ($14.99)
- Bot Builder full: https://kggrove.gumroad.com/l/bot-builder-kit ($14.99)
- Plan Review full: https://kggrove.gumroad.com/l/red-team-kit ($14.99; $9.99 with code `FIRST` for new customers, first 20 uses, until 18 January 2027)
- Agent Ops full: https://kggrove.gumroad.com/l/multi-agent-ops-kit ($14.99)
- Citation Audit full: https://kggrove.gumroad.com/l/citation-audit-kit ($14.99)
- All three audit kits: https://kggrove.gumroad.com/l/ai-audit-suite ($29.99)

---

# Release notes — v1.4.0 (2026-12-24)

Kit 06 joins the repository: the **Multi-Bot Health & Dead-Queue Recovery Kit** — one JSON snapshot of a bot stack becomes a deterministic health verdict: findings with evidence, one status, an exit code, and an ordered remediation checklist. The health check calls no model, opens no network, and changes nothing.

## What's new

- **Stack Health Lite (free) — `bot-health-kit-lite-v1.0.0.zip`** (10 files, 32,101 B): `README.md`, `healthcheck.py`, `skills/stack-health-lite/SKILL.md`, `templates/snapshot_schema.json`, `fixtures/` (healthy · degraded · incident · invalid), `sample-report.json`, `test_healthcheck.py` (104 offline tests). Exit codes `0` OK · `1` WARN · `2` CRITICAL · `3` INVALID.
- **Skill** — `skills/stack-health-lite/SKILL.md`, installed with `npx skills add kgg2512/graper-labs-orchestra`.
- **Full Kit — $14.99 on Gumroad** → https://kggrove.gumroad.com/l/bot-health-kit — 40 files: Python package `bothealth` (11 modules), 5 runbooks (silent permission · quota breaker · fake heartbeat · backlog/review · deploy drift), read-only Discord REST and file-hash collectors, approval-gated recovery runner, single-file offline HTML report, Windows/macOS/Linux scheduler templates, 2 worked replays, 325 offline tests, `ARCHITECTURE.md`, `EVIDENCE.md`.
- **Production Agent Ops Bundle (#05 + #06) — $19.99** → https://kggrove.gumroad.com/l/production-agent-ops-bundle — the Approval-Gated Agent Router Kit + the Multi-Bot Health & Dead-Queue Recovery Kit, 75 files, separately $29.98.
- **README and landing page** now include Kit 06.

## Assets

| Asset | Size | SHA-256 | Contents |
|---|---:|---|---|
| `bot-health-kit-lite-v1.0.0.zip` | 32,101 B | `8a6f9eea5cdc4243c51511fe90eaeeeec3c23200871ba9c2369da113dc286010` | `README.md`, `healthcheck.py`, `skills/stack-health-lite/SKILL.md`, `templates/snapshot_schema.json`, `fixtures/` (4), `sample-report.json`, `test_healthcheck.py` |
| `agent-router-kit-lite-v1.0.0.zip` | 14,400 B | `7669d04c0576d72c1538b3a0966c66c9ae5a7603a0d9753024085cdac7028a3d` | unchanged — `README.md`, `skills/agent-router-lite/SKILL.md`, `templates/router_policy_template.json`, `templates/ticket_schema.json`, `demo/route_demo.py` |
| `bot-builder-lite-v1.0.0.zip` | 11,568 B | `20f47451506212423e462fac5abc32dc732863d5e9da7e746144da3421ec72a5` | unchanged — `README.md`, `SKILL.md`, `templates/SPEC_TEMPLATE.md`, `templates/BUILD_CHECKLIST.md` |
| `citation-audit-kit-lite-v1.1.zip` | 7,176 B | `1e8f817212f361e11dfa4bd7d472210af196f6908b0058e43e0c4ab7c2d6957f` | unchanged — `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_AUDIT.md` |
| `multi-agent-ops-kit-lite-v1.1.zip` | 7,139 B | `0e979a107252c083d6f83423d8af8cd78152aa495c9a67fbedd8fb7abf1c6ecc` | unchanged — `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_AUDIT.md` |
| `red-team-kit-lite-v1.1.zip` | 8,618 B | `38dbdc9bc15a3c5874e19d6730b1b645426972e0b3d6b08224950be62803a6ea` | unchanged — `LITE_PROMPT.md`, `lite-rubric.md`, `SAMPLE_REVIEW.md` |
| `SHA256SUMS.txt` | — | — | SHA-256 of all six ZIPs |

All five earlier Lite ZIPs are re-attached to v1.4.0 unchanged, so every `releases/latest/download/` link for Kits 01–05 keeps resolving. `SHA256SUMS.txt` now covers all six ZIPs (sorted by file name).

## Upgrade paths

- Multi-Bot Health & Dead-Queue Recovery Kit full: https://kggrove.gumroad.com/l/bot-health-kit ($14.99)
- Production Agent Ops Bundle (#05 + #06): https://kggrove.gumroad.com/l/production-agent-ops-bundle ($19.99; separately $29.98)
- Agent Router full: https://kggrove.gumroad.com/l/agent-router-kit ($14.99)
- Bot Builder full: https://kggrove.gumroad.com/l/bot-builder-kit ($14.99)
- Plan Review full: https://kggrove.gumroad.com/l/red-team-kit ($14.99; $9.99 with code `FIRST` for new customers, first 20 uses, until 18 January 2027)
- Agent Ops full: https://kggrove.gumroad.com/l/multi-agent-ops-kit ($14.99)
- Citation Audit full: https://kggrove.gumroad.com/l/citation-audit-kit ($14.99)
- All three audit kits: https://kggrove.gumroad.com/l/ai-audit-suite ($29.99)
