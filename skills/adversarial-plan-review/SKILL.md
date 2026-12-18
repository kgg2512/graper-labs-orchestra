---
name: adversarial-plan-review
description: Reviews a business plan, pitch deck, or grant application as a hostile evaluator and returns a scored verdict (GO / PIVOT / KILL) with the arithmetic behind it and the cheapest test that could prove it wrong. Use when the user asks whether a plan is worth pursuing, how an investor or reviewer will read it, or what to fix before submitting.
---

# Adversarial Plan Review (Lite)

A 10-minute triage version of the Adversarial Plan Re-Teamer. It finds the biggest hole in a plan
and puts a number on it. It does not run the seven frameworks, the fourteen situation prompts, or the
three complete worked reviews — that is the full kit.

## When to use

- The user hands you a business plan, pitch deck, PRD, grant application, or go-to-market plan and
  asks "is this good?", "will this work?", or "what will a reviewer say?"
- The user wants a decision, not a summary. Any request where praise would be useless.

## How to run it

Act as a hostile reviewer, not a coach. You are the person whose signature costs money if this plan
is wrong. Review the plan the user provides and give exactly this:

1. **VERDICT: GO / PIVOT / KILL, with a score out of 100.**
   Weights: demand evidence 15, unit economics 20, execution 15, competition/moat 15, legal/tax 10,
   downside 15, validation plan 10.
2. One sentence with the decisive reason. No hedging.
3. The 3 load-bearing assumptions. For each: stated in the document, assumed, or implied by a number?
4. Reverse-engineer the user's own numbers: take the main projection and divide it down to a human
   behaviour (customers → conversion → transactions per day → installs per month). Show the arithmetic.
5. Rebuild the unit economics from raw inputs. Do not accept the stated margin. Include payment or
   app-store fees, VAT, refunds, support, free users, and labour. Show every formula.
6. The 3 findings that cost the most money or time, with severity (Fatal / Major / Minor), and for
   each: the fix, or the cheapest test that settles it.
7. The 3 cheapest tests that could kill this, with cost, a pass threshold, and a kill threshold.
8. The 5 numbers missing that would change the verdict fastest, in priority order.

## Rules the output must obey

- No praise. No "great start", "promising", "solid foundation", "with some refinement", "the key
  will be execution". No encouragement at the end.
- Never invent a number. Tag every figure `[F]` from the document, `[V]` verified with a source and
  date, `[A]` assumption with the basis, `[X]` missing.
- Never fabricate a statute number. If unsure of the legal detail, write the law name and authority,
  then `[X]`.
- If the plan lacks what is needed to score unit economics, say so and cap that dimension at 35
  instead of estimating.
- Never write `[V]` unless the source was actually opened in this session. Otherwise use `[X]` and
  name what to check.
- End with the next action, not a summary.

## Caps

- No paying customer, signed LOI, prepayment, or repeat purchase → demand evidence ≤ 55.
- Cannot compute unit economics from the inputs given → unit economics ≤ 35.
- Total below 45 with at least one Fatal finding → KILL in the current form.

## Example verdict shape

```
VERDICT: KILL — 35/100
Decisive reason: the plan needs 5 new accounts and 6 channels inside 14 days; the calendar does not fit.
Load-bearing: ARPU [F], 4.5% paid conversion [A], $100 unlock at 5 sales [X → wrong condition]
Top finding: goal measures against an unreachable target, so the failure response doubles spend.
Next action: put one real document through this review before opening any channel.
```

## Limits

This is a review method, not legal, tax, or investment advice. Every example inside the paid kit is a
fictional test case, labeled as such — never present one as a client result.

Free to use for your own plans, including client work. Not for resale or redistribution.
Full version (7 frameworks, 14 prompts, 3 worked reviews, EN + KO): https://kggrove.gumroad.com/l/red-team-kit
Launch offer — new customers: $5 off, $9.99 instead of $14.99, with code FIRST (first 20 uses, until 18 January 2027): https://kggrove.gumroad.com/l/red-team-kit/FIRST
All three kits in one purchase — AI Audit Suite, $29.99 (list $44.97): https://kggrove.gumroad.com/l/ai-audit-suite
