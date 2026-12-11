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
