# Graper Labs Orchestra

Audit kits that give a verdict, not praise.

AI says the plan is promising, the agents report "done", and the reference list looks real. This
repository holds the **free Lite versions** of three kits that audit each of those, the **case study**
of the first kit running on the author's own marketing plan, and the **landing page**.

**Start free** → [Plan Review Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/red-team-kit-lite-v1.1.zip) · [Agent Ops Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/multi-agent-ops-kit-lite-v1.1.zip) · [Citation Audit Lite](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/citation-audit-kit-lite-v1.1.zip)
— three files each, no email, no account.

**Upgrade** → [Full kits, $14.99 each](https://kggrove.gumroad.com) · [AI Audit Suite, $29.99](https://kggrove.gumroad.com/l/ai-audit-suite) (all three, list $44.97)
**Launch offer (new customers)** → $5 off the Adversarial Plan Re-Teamer: **$9.99 with code `FIRST`** — first 20 uses, until 18 January 2027 · [apply it](https://kggrove.gumroad.com/l/red-team-kit/FIRST)

- **Plan Review** — GO / PIVOT / KILL
- **Agent Ops** — SHIP / HARDEN / REBUILD
- **Citation Audit** — CLEARED / CONDITIONAL / HOLD

Every kit scores 100 points with hard caps, so one fatal flaw cannot be averaged away by nine
strengths, and ends with exactly one verdict.

## Free Lite — no email, no account

Each ZIP holds three files: a 10-minute triage prompt, a one-page rubric, and one sample.

Lite v1.1 (2026-12-19) keeps the same three files and adds the upgrade path inside each one: what
the Full Kit adds, the launch offer, and the suite link. Lite v1.0 stays archived at the v1.0.0 release.

| Kit | Download | Files |
|---|---|---|
| Plan Review Lite | [red-team-kit-lite-v1.1.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/red-team-kit-lite-v1.1.zip) | `LITE_PROMPT.md` · `lite-rubric.md` · `SAMPLE_REVIEW.md` |
| Agent Ops Lite | [multi-agent-ops-kit-lite-v1.1.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/multi-agent-ops-kit-lite-v1.1.zip) | `LITE_PROMPT.md` · `lite-rubric.md` · `SAMPLE_AUDIT.md` |
| Citation Audit Lite | [citation-audit-kit-lite-v1.1.zip](https://github.com/kgg2512/graper-labs-orchestra/releases/latest/download/citation-audit-kit-lite-v1.1.zip) | `LITE_PROMPT.md` · `lite-rubric.md` · `SAMPLE_AUDIT.md` |

Unzip, open `LITE_PROMPT.md`, paste the prompt into Claude, ChatGPT, Gemini, Cursor or Perplexity,
then paste your document underneath. Ten minutes, one verdict.

### Install as an agent skill

```
npx skills add kgg2512/graper-labs-orchestra
```

The three skills live in `skills/` and work with any agent that reads a `SKILL.md`.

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
| [AI Audit Suite](https://kggrove.gumroad.com/l/ai-audit-suite) | All three kits, 30 files, one purchase | $29.99 (33% off) |

Every purchase: 14-day refund, no questions. No login, no subscription, no upsell inside the paid kit files.

## What this is not

- Not a research assistant — the citation kit does not find literature.
- Not peer review of the science — it checks whether the source supports the sentence.
- Not a plagiarism checker.
- Not legal, tax, or investment advice.

Worked examples inside the kits are **fictional test cases**, labeled as such. They are not clients,
and no customer numbers are claimed anywhere.

## Repository layout

```
README.md                     this file
CASE_STUDY_35_KILL.md         the 35/100 case, public version
RELEASE_NOTES.md              what is in each release
LICENSE.md                    terms for the free files
lite/                         the three Lite ZIPs, v1.1 (same assets as the release)
skills/                       SKILL.md per kit, for `npx skills add`
docs/                         landing page served by GitHub Pages
```

## Deploy (maintainer)

GitHub Pages is served from `docs/` on `main`. Replace `kgg2512/graper-labs-orchestra` in
`README.md`, `docs/index.html` and this file if the repository moves to an organization.

© 2026 Graper Labs Orchestra.
