# Graper Labs Orchestra

Audit kits and bot kits that give a verdict, not praise.

Six kits, two lines. Every kit ends in one verdict, not a compliment, and every Lite version is
free — no email, no account.

**Audit kits (01–03)** — for what AI drafts and nobody checks:
- **01 Plan Review** — GO / PIVOT / KILL for a business plan, pitch deck or grant application
- **02 Multi-Agent Ops** — SHIP / HARDEN / REBUILD for the agent team you already shipped
- **03 Citation Audit** — CLEARED / CONDITIONAL / HOLD for the reference list

**Bot & agent kits (04–06)** — for automation you run:
- **04 Zero-Cost Bot Builder** — APPROVE / REVISE / BLOCK; approval-gated bots on tools you already have
- **05 Approval-Gated Agent Router** — READ_ONLY / REQUIRES_APPROVAL; routes shared agent messages in code and runs the rest only on `approved: true`
- **06 Multi-Bot Health & Dead-Queue Recovery** — OK / WARN / CRITICAL (exit 0 / 1 / 2 / 3); one JSON snapshot of a bot stack → findings, an exit code, a remediation checklist

Also here: the free **Interactive 100-Point Go / Pivot / Kill Evaluator** (runs in your browser),
the **case study** of Kit 01 scoring the author's own marketing plan 35/100 KILL, and the
[landing page](https://kgg2512.github.io/graper-labs-orchestra/).

**Start free** → [Plan Review Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/red-team-kit-lite-v1.1.zip) · [Agent Ops Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/multi-agent-ops-kit-lite-v1.1.zip) · [Citation Audit Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/citation-audit-kit-lite-v1.1.zip) · [Bot Builder Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/bot-builder-lite-v1.0.0.zip) · [Agent Router Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/agent-router-kit-lite-v1.0.0.zip) · [Stack Health Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/bot-health-kit-lite-v1.0.0.zip)
— no email, no account.

Also free: [itch.io — free tools](https://graperlabsorchestra.itch.io) · [Patreon — free field notes](https://www.patreon.com/graperlabsorchestra)

**Upgrade** → Free Lite → $14.99 one Full kit → $49.99 all six. [All-Access Bundle, $49.99](https://kggrove.gumroad.com/l/all-access-bundle) (all six Full kits, 141 files, list $89.94) · [Full kits, $14.99 each](https://kggrove.gumroad.com) · [AI Audit Suite, $29.99](https://kggrove.gumroad.com/l/ai-audit-suite) (all three, list $44.97) · [Production Agent Ops Bundle, $19.99](https://kggrove.gumroad.com/l/production-agent-ops-bundle) (Kit 05 + Kit 06, list $29.98)
**Launch offer (new customers)** → $5 off the Adversarial Plan Re-Teamer: **$9.99 with code `FIRST`** — first 20 uses, until 18 January 2027 · [apply it](https://kggrove.gumroad.com/l/red-team-kit/FIRST)

Each audit kit (01–03) scores 100 points with hard caps, so one fatal flaw cannot be averaged away
by nine strengths. The bot & agent kits end in an approval verdict or an exit code instead of a score.

## Interactive 100-Point Evaluator — live browser software (free, no install)

**Try it live:** https://kgg2512.github.io/graper-labs-orchestra/evaluator/

A standalone, client-side web application (plain HTML + CSS + JavaScript, zero backend, zero API key,
nothing uploaded). Paste a business plan, an idea summary, or a bot/agent workflow spec — or load one
of three fictional samples — and the evaluator returns, instantly in the browser:

1. **Live heuristic scan** — evidence numbers, money figures, timelines, customer definition, pain,
   demand evidence, revenue/cost terms, unit-economics breakdown, conversion, risk, legal/privacy,
   competition, metrics, stop rule, tests, cited sources, hype language.
2. **5-axis 100-point rubric with hard caps** — Demand 25, Unit economics 20, Execution 20,
   Moat/Risk/Legal 15, Validation 20. Auto scores load into sliders you can override; evidence gates
   apply the caps (no paying customer / LOI / prepayment → Demand ≤ 55; unit economics not computable
   → ≤ 35) and the verdict rule (total below 45 with ≥1 Fatal finding → KILL).
3. **Verdict and portable outputs** — score out of 100, **GO / PIVOT / KILL** badge, weighted
   breakdown, weakness report with a fix and the cheapest test per finding, a tailored copy-ready
   deep-dive prompt, and a `.md` report download.

English and Korean UI. Source: `docs/evaluator/` (`index.html`, `styles.css`, `engine.js`, `app.js`).
The engine is deterministic JavaScript and is covered by offline tests in `tests/evaluator.quickjs.py`
(run with `python3 tests/evaluator.quickjs.py`; needs the `quickjs` Python package).

## Free Lite — no email, no account

Each audit Lite ZIP holds three files: a 10-minute triage prompt, a one-page rubric, and one sample.
Bot Builder Lite holds four: the one-page skill, two templates, and a README. Agent Router Lite
holds five: the one-page skill, a policy template, a ticket schema, an offline demo, and a README.

Stack Health Lite holds ten: the `healthcheck.py` CLI, the one-page skill, a snapshot schema, four
fixtures, a sample report, an offline test suite, and a README.

Lite v1.1 (2026-12-19) keeps the same three files and adds the upgrade path inside each one: what
the Full Kit adds, the launch offer, and the suite link. Bot Builder Lite v1.0.0, Agent Router
Lite v1.0.0 and Stack Health Lite v1.0.0 are each kit's first release. Lite v1.0 stays archived at
the v1.0.0 release.

| Kit | Download | Files |
|---|---|---|
| Plan Review Lite | [red-team-kit-lite-v1.1.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/red-team-kit-lite-v1.1.zip) | `LITE_PROMPT.md` · `lite-rubric.md` · `SAMPLE_REVIEW.md` |
| Agent Ops Lite | [multi-agent-ops-kit-lite-v1.1.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/multi-agent-ops-kit-lite-v1.1.zip) | `LITE_PROMPT.md` · `lite-rubric.md` · `SAMPLE_AUDIT.md` |
| Citation Audit Lite | [citation-audit-kit-lite-v1.1.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/citation-audit-kit-lite-v1.1.zip) | `LITE_PROMPT.md` · `lite-rubric.md` · `SAMPLE_AUDIT.md` |
| Bot Builder Lite | [bot-builder-lite-v1.0.0.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/bot-builder-lite-v1.0.0.zip) | `SKILL.md` · `templates/SPEC_TEMPLATE.md` · `templates/BUILD_CHECKLIST.md` · `README.md` |
| Agent Router Lite | [agent-router-kit-lite-v1.0.0.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/agent-router-kit-lite-v1.0.0.zip) | `skills/agent-router-lite/SKILL.md` · `templates/router_policy_template.json` · `templates/ticket_schema.json` · `demo/route_demo.py` · `README.md` |
| Stack Health Lite | [bot-health-kit-lite-v1.0.0.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/bot-health-kit-lite-v1.0.0.zip) | `healthcheck.py` · `skills/stack-health-lite/SKILL.md` · `templates/snapshot_schema.json` · `fixtures/` (4) · `sample-report.json` · `test_healthcheck.py` · `README.md` |

Unzip, open `LITE_PROMPT.md` (or `SKILL.md` for Bot Builder, `README.md` for Agent Router and
Stack Health), paste it into Claude, ChatGPT, Gemini, Cursor or Perplexity, then paste your
document or one-line idea underneath. Ten minutes, one verdict.

### Install as an agent skill

```
npx skills add kgg2512/graper-labs-orchestra
```

The six skills live in `skills/` (`adversarial-plan-review`, `agent-ops-audit`, `citation-audit`,
`bot-builder`, `agent-router-lite`, `stack-health-lite`) and work with any agent that reads a
`SKILL.md`.

## Zero-Cost Bot Builder Kit — approval-gated bots for $0 (new in v1.2)

A $0 alternative to subscription bot builders like GrokBot Builder, built on tools you already run:
Claude Code, Codex CLI, Cursor, or ChatGPT + cron / GitHub Actions. One line of intent becomes a
small automation bot with four written things — a one-line job, an **approval boundary table**,
**offline deterministic tests** with the exit-code contract (0 attention / 1 quiet / 2 observation
failed), and an **Approval Packet** that stops and waits for your yes: APPROVE / REVISE / BLOCK.

| | Bot Builder Lite — free | Full Kit — $14.99 |
|---|---|---|
| Download | [bot-builder-lite-v1.0.0.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/bot-builder-lite-v1.0.0.zip) (4 files) | [Gumroad](https://kggrove.gumroad.com/l/bot-builder-kit) (36 files) |
| Skill | `SKILL.md`, SPEC template, build checklist, README | full skill, 8 templates, scaffold `new_case.py` + 12 tests |
| Bots | — | 3 working example bots: URL health monitor, price watch, RSS watch (18 files) |
| References | — | 6: approval patterns, test recipes, trigger recipes, tool adapters, state & exit codes, security scan |

Requirements: Python 3.10+ (standard library only). No account, no login, no hosted service.
"Zero-cost" means no new spend when you use tools and free tiers you already have. Not affiliated with
xAI, GrokBot, Anthropic, OpenAI, or Cursor.

## Approval-Gated Agent Router Kit — route in code, gate by code (new in v1.3)

When several agents and a human share one channel or queue, who decides which requests may run
right away and which must wait for the owner? This kit decides that in code, not in a model's
mood. Every message is classified by a JSON policy — sender, role, channel, thread inheritance,
opt-out list, action regexes — into one durable ticket: `read_only` runs at once,
`requires_approval` waits until an allowed approver flips the gate (`approved` must be literally
`true`), and anything unclassified fails closed to `requires_approval`. A crash-safe single-lock
worker loop runs each approved ticket exactly once, with execution and outbox receipts, and
writes a single-file offline HTML status dashboard.

| | Agent Router Lite — free | Full Kit — $14.99 |
|---|---|---|
| Download | [agent-router-kit-lite-v1.0.0.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/agent-router-kit-lite-v1.0.0.zip) (5 files) | [Gumroad](https://kggrove.gumroad.com/l/agent-router-kit) (35 files) |
| Skill | `skills/agent-router-lite/SKILL.md`, policy template, ticket schema, offline demo, README | full skill, Python package `agent_router` (9 modules + 2 adapters), worker loop, CLI |
| Adapters | — | transports `local_queue`, `discord_rest`, `webhook`; executors `mock`, `subprocess`, `codex_claude_cli` |
| Extras | — | offline HTML status report, Windows/macOS/Linux scheduler templates, 225 offline tests, T04/T08/T13 evidence |

Requirements: Python 3 (standard library only; demo and tests run offline). No account, no login,
no hosted service, no API key for the demo or tests. Routing calls no model.

**Pair it with Kit 06 →** [Multi-Bot Health & Dead-Queue Recovery Kit](https://kggrove.gumroad.com/l/bot-health-kit) (new in v1.4) — the health check for the queue the router feeds: silent permission failures, a global quota breaker, fake-alive heartbeats, backlog and review freezes, live-vs-release drift. Or get both as the [Production Agent Ops Bundle (#05 + #06), $19.99](https://kggrove.gumroad.com/l/production-agent-ops-bundle) (list $29.98).

## Multi-Bot Health & Dead-Queue Recovery Kit — catch the silent failure (new in v1.4)

When the bots say "online" and the queue has not moved in hours, where do you look? This kit turns
one JSON snapshot of a bot stack into a deterministic health verdict: findings with evidence, one
status, an exit code, and an ordered remediation checklist. The health check calls no model, opens
no network, and changes nothing.

It checks the five ways a multi-bot queue dies silently:

1. **Silent channel permission failure** — auth passes, but a required channel answers HTTP 403 / 50001 Missing Access (`SILENT_PERMISSION_FAILURE`, `PERM-1`).
2. **Global quota / cost breaker freeze** — a breaker trips with `scope: "global"` and holds the whole queue (`GLOBAL_QUOTA_BREAKER`, `QUOTA-1`).
3. **Fake-alive heartbeat** — a status ping keeps writing a fresh heartbeat while no model call ran for 30+ minutes (`FAKE_ALIVE_HEARTBEAT`, `HB-2`).
4. **Unbounded backlog / pending-review freeze** — items pile up, or one item parked in review blocks everything behind it (`BACKLOG_STALE`, `REVIEW_FREEZE`, `BACKLOG_OVER_LIMIT`, `BACKLOG-1`, `REVIEW-1`).
5. **Live-vs-release drift** — runtime files on the live machine no longer match the release manifest (`LIVE_PR_DRIFT`, `DEPLOY-1`).

| | Stack Health Lite — free | Full Kit — $14.99 |
|---|---|---|
| Download | [bot-health-kit-lite-v1.0.0.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/bot-health-kit-lite-v1.0.0.zip) (10 files) | [Gumroad](https://kggrove.gumroad.com/l/bot-health-kit) (40 files) |
| Skill | `skills/stack-health-lite/SKILL.md`, `healthcheck.py` CLI, snapshot schema, 4 fixtures, sample report, 104 offline tests, README | `bothealth` package, 5 runbooks, read-only Discord REST and file-hash collectors, approval-gated recovery runner, offline HTML report, 3 scheduler templates, 2 worked replays, 325 offline tests |

Requirements: Python 3 (standard library only; runs offline). Exit codes: `0` OK · `1` WARN ·
`2` CRITICAL · `3` INVALID. Pair it with the Agent Router Kit as the
[Production Agent Ops Bundle (#05 + #06), $19.99](https://kggrove.gumroad.com/l/production-agent-ops-bundle).

Not sure which kit fits? Run the free [Interactive 100-Point Evaluator](https://kgg2512.github.io/graper-labs-orchestra/evaluator/) in your browser.

## The case: our own plan scored 35/100 and got KILL

Before marketing any of this, the plan kit was run on the author's own 14-day marketing plan. It
returned **35/100, KILL**, for three reasons: an account-and-channel schedule that does not fit 14
days, a marketplace unlock condition that was simply wrong, and a conversion assumption 1.5–4.5× the
cited norm. The plan was thrown out; the product was kept.

Read the full write-up — score table, findings, dated sources, and what it does **not** prove:
[CASE_STUDY_35_KILL.md](CASE_STUDY_35_KILL.md)

## Full kits

| Kit | What it adds | Price |
|---|---|---|
| [All-Access Bundle](https://kggrove.gumroad.com/l/all-access-bundle) | All six Full kits (01–06), 141 files, one purchase — list $89.94 | $49.99 (44% off) |
| [Adversarial Plan Re-Teamer](https://kggrove.gumroad.com/l/red-team-kit) | 7 frameworks, 14 prompts, full rubric with caps, 3 worked reviews with the arithmetic, EN + KO, 9 files | $14.99 |
| [Multi-Agent Ops Kit](https://kggrove.gumroad.com/l/multi-agent-ops-kit) | 24 failure-injection tests, role-contract templates, permission matrix, patch list, 3 worked audits, EN + KO, 11 files | $14.99 |
| [Citation Audit Kit](https://kggrove.gumroad.com/l/citation-audit-kit) | 12 fabrication types, 12 source protocols, evidence log, corrected references, 3 worked audits, EN + KO, 10 files | $14.99 |
| [Zero-Cost Bot Builder Kit](https://kggrove.gumroad.com/l/bot-builder-kit) | 36 files: full skill, 8 templates, scaffold + 12 tests, 3 runnable example bots (URL health, price watch, RSS watch), 5 trigger templates, 6 references, EN | $14.99 |
| [Approval-Gated Agent Router Kit](https://kggrove.gumroad.com/l/agent-router-kit) | 35 files: deterministic policy router, approval-gated ticket state machine, crash-safe worker with execution and outbox receipts, 3 transports, 3 executors, offline HTML dashboard, 3 scheduler templates, 225 offline tests, T04/T08/T13 evidence, EN | $14.99 |
| [Multi-Bot Health & Dead-Queue Recovery Kit](https://kggrove.gumroad.com/l/bot-health-kit) | 40 files: `bothealth` package, 5 runbooks, read-only Discord and file-hash collectors, approval-gated recovery runner, offline HTML report, 3 scheduler templates, 2 worked replays, 325 offline tests, EN | $14.99 |
| [AI Audit Suite](https://kggrove.gumroad.com/l/ai-audit-suite) | The three audit kits (01–03), 30 files, one purchase | $29.99 (33% off) |
| [Production Agent Ops Bundle](https://kggrove.gumroad.com/l/production-agent-ops-bundle) | Kit 05 + Kit 06 Full Kits together: the Approval-Gated Agent Router Kit + the Multi-Bot Health & Dead-Queue Recovery Kit, 75 files, one purchase | $19.99 (33% off) |

Every purchase: 14-day refund, no questions. No login, no subscription, no upsell inside the paid kit files.

## What this is not

- Not a research assistant — the citation kit does not find literature.
- Not peer review of the science — it checks whether the source supports the sentence.
- Not a plagiarism checker.
- Not a no-code hosted bot builder — the Bot Builder kit is files, specs, tests, and triggers you own.
- Not a hosted no-code workflow builder — the Agent Router kit is files, a policy, tickets, and a worker you own.
- Not a hosted monitoring service or auto-remediation — the health kit is a CLI, a JSON snapshot, and an ordered checklist you approve and run yourself.
- Not legal, tax, or investment advice.

Worked examples inside the kits are **fictional test cases**, labeled as such. They are not clients,
and no customer numbers are claimed anywhere.

## Repository layout

```
README.md                     this file
CASE_STUDY_35_KILL.md         the 35/100 case, public version
RELEASE_NOTES.md              what is in each release
LICENSE.md                    terms for the free files
lite/                         the Lite ZIPs — v1.1 for the three audit kits, v1.0.0 for Bot Builder, Agent Router and Stack Health
skills/                       SKILL.md per kit (6), for `npx skills add`
docs/                         landing page served by GitHub Pages
docs/evaluator/               Interactive 100-Point Evaluator (HTML/CSS/JS, runs in the browser)
tests/                        offline tests for the evaluator engine
```

## Deploy (maintainer)

GitHub Pages is served from `docs/` on `main`. Replace `kgg2512/graper-labs-orchestra` in
`README.md`, `docs/index.html` and this file if the repository moves to an organization.

© 2026 Graper Labs Orchestra.
