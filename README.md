# Graper Labs Orchestra

Audit kits that give a verdict, not praise.

AI says the plan is promising, the agents report "done", and the reference list looks real. This
repository holds the **free Lite versions** of three audit kits that audit each of those, the
**Zero-Cost Bot Builder Kit** (new in v1.2) for approval-gated automation bots, the **case study**
of the first kit running on the author's own marketing plan, and the **landing page**.

**Start free** → [Plan Review Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/red-team-kit-lite-v1.1.zip) · [Agent Ops Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/multi-agent-ops-kit-lite-v1.1.zip) · [Citation Audit Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/citation-audit-kit-lite-v1.1.zip) · [Bot Builder Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/bot-builder-lite-v1.0.0.zip)
— no email, no account.

**Upgrade** → [Full kits, $14.99 each](https://kggrove.gumroad.com) · [AI Audit Suite, $29.99](https://kggrove.gumroad.com/l/ai-audit-suite) (all three, list $44.97)
**Launch offer (new customers)** → $5 off the Adversarial Plan Re-Teamer: **$9.99 with code `FIRST`** — first 20 uses, until 18 January 2027 · [apply it](https://kggrove.gumroad.com/l/red-team-kit/FIRST)

- **Plan Review** — GO / PIVOT / KILL
- **Agent Ops** — SHIP / HARDEN / REBUILD
- **Citation Audit** — CLEARED / CONDITIONAL / HOLD
- **Bot Builder** — APPROVE / REVISE / BLOCK

Every kit scores 100 points with hard caps, so one fatal flaw cannot be averaged away by nine
strengths, and ends with exactly one verdict.

## Free Lite — no email, no account

Each audit Lite ZIP holds three files: a 10-minute triage prompt, a one-page rubric, and one sample.
Bot Builder Lite holds four: the one-page skill, two templates, and a README.

Lite v1.1 (2026-12-19) keeps the same three files and adds the upgrade path inside each one: what
the Full Kit adds, the launch offer, and the suite link. Bot Builder Lite v1.0.0 is the kit's first
release. Lite v1.0 stays archived at the v1.0.0 release.

| Kit | Download | Files |
|---|---|---|
| Plan Review Lite | [red-team-kit-lite-v1.1.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/red-team-kit-lite-v1.1.zip) | `LITE_PROMPT.md` · `lite-rubric.md` · `SAMPLE_REVIEW.md` |
| Agent Ops Lite | [multi-agent-ops-kit-lite-v1.1.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/multi-agent-ops-kit-lite-v1.1.zip) | `LITE_PROMPT.md` · `lite-rubric.md` · `SAMPLE_AUDIT.md` |
| Citation Audit Lite | [citation-audit-kit-lite-v1.1.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/citation-audit-kit-lite-v1.1.zip) | `LITE_PROMPT.md` · `lite-rubric.md` · `SAMPLE_AUDIT.md` |
| Bot Builder Lite | [bot-builder-lite-v1.0.0.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/bot-builder-lite-v1.0.0.zip) | `SKILL.md` · `templates/SPEC_TEMPLATE.md` · `templates/BUILD_CHECKLIST.md` · `README.md` |

Unzip, open `LITE_PROMPT.md` (or `SKILL.md` for Bot Builder), paste it into Claude, ChatGPT, Gemini,
Cursor or Perplexity, then paste your document or one-line idea underneath. Ten minutes, one verdict.

### Install as an agent skill

```
npx skills add kgg2512/graper-labs-orchestra
```

The four skills live in `skills/` (`adversarial-plan-review`, `agent-ops-audit`, `citation-audit`,
`bot-builder`) and work with any agent that reads a `SKILL.md`.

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
| [Adversarial Plan Re-Teamer](https://kggrove.gumroad.com/l/red-team-kit) | 7 frameworks, 14 prompts, full rubric with caps, 3 worked reviews with the arithmetic, EN + KO, 9 files | $14.99 |
| [Multi-Agent Ops Kit](https://kggrove.gumroad.com/l/multi-agent-ops-kit) | 24 failure-injection tests, role-contract templates, permission matrix, patch list, 3 worked audits, EN + KO, 11 files | $14.99 |
| [Citation Audit Kit](https://kggrove.gumroad.com/l/citation-audit-kit) | 12 fabrication types, 12 source protocols, evidence log, corrected references, 3 worked audits, EN + KO, 10 files | $14.99 |
| [Zero-Cost Bot Builder Kit](https://kggrove.gumroad.com/l/bot-builder-kit) | 36 files: full skill, 8 templates, scaffold + 12 tests, 3 runnable example bots (URL health, price watch, RSS watch), 5 trigger templates, 6 references, EN | $14.99 |
| [AI Audit Suite](https://kggrove.gumroad.com/l/ai-audit-suite) | The three audit kits (01–03), 30 files, one purchase | $29.99 (33% off) |

Every purchase: 14-day refund, no questions. No login, no subscription, no upsell inside the paid kit files.

## What this is not

- Not a research assistant — the citation kit does not find literature.
- Not peer review of the science — it checks whether the source supports the sentence.
- Not a plagiarism checker.
- Not a no-code hosted bot builder — the Bot Builder kit is files, specs, tests, and triggers you own.
- Not legal, tax, or investment advice.

Worked examples inside the kits are **fictional test cases**, labeled as such. They are not clients,
and no customer numbers are claimed anywhere.

## Repository layout

```
README.md                     this file
CASE_STUDY_35_KILL.md         the 35/100 case, public version
RELEASE_NOTES.md              what is in each release
LICENSE.md                    terms for the free files
lite/                         the Lite ZIPs — v1.1 for the three audit kits, v1.0.0 for Bot Builder
skills/                       SKILL.md per kit (4), for `npx skills add`
docs/                         landing page served by GitHub Pages
```

## Deploy (maintainer)

GitHub Pages is served from `docs/` on `main`. Replace `kgg2512/graper-labs-orchestra` in
`README.md`, `docs/index.html` and this file if the repository moves to an organization.

© 2026 Graper Labs Orchestra.
