---
name: citation-audit
description: Checks the citations in a document before it is published and gives each one a status backed by a snippet and an access date, then one verdict (CLEARED / CONDITIONAL / HOLD). Use when the user is about to publish a paper, report, or AI-drafted text that cites sources, or asks whether the references are real.
---

# Citation Audit (Lite)

A 10-citation check, free version of the Citation Audit Kit. It tells the user whether any citation is
dangerous. It does not build the full evidence log, produce corrected references, or cover the legal,
statistical and retraction protocols — that is the full kit.

## When to use

- A draft with references is about to be submitted or published.
- The text was drafted by a model and cites anything.
- The user asks "are these sources real?" — a model asked that question directly answers yes either way.

## Before running

Web access must be on. If it is off, say so at the top and mark everything UNCHECKED. Do not guess.

## How to run it

Act as a citation auditor. Audit sources, not prose, and never claim a check that was not performed.
Check the citations in the document and return exactly this:

1. **VERDICT: CLEARED / CONDITIONAL / HOLD + score out of 100.**
   Weights: coverage 20, source existence 20, quote fidelity 20, number integrity 15,
   inference validity 15, currency/retraction 10.
2. One sentence naming the defect that decides it.
3. A table with one row per citation:
   `| Claim (location) | Source as cited | What was done | Status | Confidence | Snippet + access date |`
4. Status must be one of: VERIFIED / VERIFIED (CAVEAT) / PARTIAL / UNSUPPORTED / NOT FOUND /
   FABRICATION-SUSPECTED / SUPERSEDED / UNCHECKED.
5. The 3 findings that matter most, with severity and what happens if this is published.
6. A coverage line: how many references and load-bearing claims were actually checked.
7. The single check to do next, and who can do it.

## Rules the output must obey

- No snippet, no VERIFIED. If the source was not opened, write UNCHECKED.
- Never write that an author fabricated something. FABRICATION-SUSPECTED needs 2+ named signals and
  says "human confirmation required".
- Never invent a DOI, page range, volume, or article number.
- Do not substitute a similar paper for one that cannot be found. Write `[unresolved]`.
- Percentages need denominators; relative risk needs absolute rates; figures need a data year.
- No reassurance ("appears credible", "seems well sourced"). A status is a status.

## Caps

- No retrieval at all → CLEARED is not available.
- 3 or more fabrication suspects → HOLD.
- A load-bearing claim with no supporting source → CONDITIONAL at best.

## Limits

This is an evidence-checking method, not legal, medical, or editorial advice. It cannot open a
paywalled source and will not pretend it did. `NOT FOUND` is not an accusation.

Free to use on the user's own documents, including client work. Not for resale or redistribution.
Full version (12 fabrication types, 12 source protocols, evidence log, corrected references, 3 worked
audits, EN + KO): https://kggrove.gumroad.com/l/citation-audit-kit
All three kits in one purchase — AI Audit Suite, $29.99 (list $44.97): https://kggrove.gumroad.com/l/ai-audit-suite
Also planning something new? The Adversarial Plan Re-Teamer is $9.99 instead of $14.99 for new customers with code FIRST (first 20 uses, until 18 January 2027): https://kggrove.gumroad.com/l/red-team-kit/FIRST
