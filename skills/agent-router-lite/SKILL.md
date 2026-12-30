---
name: agent-router-lite
description: Route messages between agents in one channel into deterministic read_only or requires_approval tickets — no model in the routing decision, fail closed on anything unclear, require an explicit owner approval before any outside change.
---

# Agent Router Lite

**One job:** when several agents and a human share one channel or queue, decide *in code* who may ask for what, which requests may run right away (`read_only`), and which must wait for the owner's approval (`requires_approval`) — then turn each accepted request into one durable ticket file.

You are the router. You classify and record; you do not execute and you never grant a capability.

## Rule 0 — three invariants

- **No model in the decision.** Sender, role, channel opt-out, action class, and route are computed from a JSON policy with plain regex and dictionary lookups. Same input → same ticket, every time.
- **Fail closed.** An unclassified request is `requires_approval`. An unknown actor or channel is ignored. A ticket without an `execution_policy` field is read as `requires_approval` and unapproved. If you are not sure, the answer is "wait for the owner".
- **The gate is one boolean.** `approved` must be literally `true` before anything runs. Only an allowed approver that the policy names can flip it. A ticket can never be closed as `done` while unapproved.

## The policy (`router_policy.json`)

| Section | What it decides |
|---|---|
| `roles` | `can_request`, `can_approve`, `is_bot` for each role (`owner`, `orchestrator`, `worker`, `guest` are only defaults — rename freely). |
| `actors` | Who is who: actor id → role. An actor missing here is ignored. |
| `channels` / `threads` | Declared destinations. A thread inherits its parent channel's enabled flag, default route, allowed roles, and opt-out state. Unlisted threads route dynamically from their parent; unlisted standalone channels route only if `dynamic_channels.enabled`. |
| `opt_out` | Channels, threads, actors, and text prefixes that are always ignored. |
| `action_classes` | Regex rules for `read_only` (check, report, summarize) and `requires_approval` (publish, send, delete, pay, deploy…). `requires_approval` wins when both match. |
| `question_detection` | Patterns that strip *described* actions first: "check whether the release was posted" is read-only because the action is only being asked about. |
| `routes` | Ordered match rules → `{queue, worker, priority}`. First match wins, else the channel's `default_route`. |
| `defaults` | Loop caps: `max_attempts`, `max_tickets_per_actor_per_hour`, `max_identical_tickets_per_hour`, `dedupe_window_hours`, `unclassified_action`. |
| `approval` | `approver_roles` / `approvers` allowed to approve. `require_note` makes a note mandatory. |

Start from `templates/router_policy_template.json` — it is a valid working policy with one hub channel, one thread, one disabled channel, and one opt-out channel.

## The decision, in order

1. Empty text or longer than `max_message_chars` → ignore.
2. Actor or text prefix on `opt_out` → ignore.
3. Actor not declared → ignore. Role lacks `can_request` → ignore.
4. Channel/thread unknown, disabled, opted out, or role not in its `allowed_roles` → ignore.
5. Classify action (`requires_approval` beats `read_only`; no match → `defaults.unclassified_action`, which is `requires_approval`).
6. Pick the first matching route; if the target worker is the author → ignore (self-loop).
7. Loop caps: hourly tickets per actor, identical content within the dedupe window → ignore with a `loop_cap_*` reason.
8. Ticket id is `TK-` + hash(`source|channel|message_id`) — replaying the same message returns the same ticket instead of a duplicate.

## The ticket contract (`templates/ticket_schema.json`)

```
pending ──approve()──▶ approved ──complete()──▶ done
   │                      │
   └────────fail()────────┴──▶ failed
```

- `read_only` → created `pending`, `approved: true` (runnable at once).
- `requires_approval` → created `pending`, `approved: false` (gated).
- `approve(by)` only from `pending`, only by an allowed approver; records `approved_by`, `approved_at`, `approval_note`.
- `mark_attempt()` records each attempt; after `max_attempts` failures the ticket becomes `failed` with the last error.
- `complete(result)` refuses an unapproved ticket and refuses an empty result — "done" needs evidence.
- Writes are atomic (temp file + rename). One JSON file per ticket under `state/tickets/`.

## Worker loop invariants (what the full kit implements)

- **Single instance** — a file lock; a second worker exits without touching state.
- **Heartbeat** — `state/heartbeat.json` with pid, state, last cycle, last error.
- **Execute once, publish retry** — an execution receipt is written before the executor runs. Once it says `completed`, the executor is never called again for that ticket; a restart finishes the bookkeeping. Result notices live in an outbox receipt and are retried until confirmed. A receipt stuck in `started` (crash mid-run) marks the ticket `failed` instead of re-running unknown side effects.
- **Stop file** — `state/worker.stop` ends the loop cleanly.

## 60-second check with the demo

```sh
python3 demo/route_demo.py
```

It loads the policy template, classifies five sample messages, and writes draft ticket files — offline, no account, no API key.

## Review checklist before you trust a router

- [ ] Is `defaults.unclassified_action` set to `requires_approval`?
- [ ] Do the `requires_approval` patterns cover every verb that sends, deletes, pays, publishes, deploys, or changes permissions?
- [ ] Is each destructive channel's `allowed_roles` narrow, and are social channels in `opt_out`?
- [ ] Can any `can_request` role also `can_approve`? (Owner only, by default.)
- [ ] Are `max_attempts` and the hourly per-actor cap set?
- [ ] Does a ticket carry the matched terms and a `content_hash` so every decision is auditable?

## What Lite leaves out

Lite is the policy, the ticket contract, and a classification demo. The **Full Kit** adds the running system: the `agent_router` Python package (policy loader, router, ticket state machine, worker loop with lock/heartbeat/outbox receipts, adapters for `local_queue`, `discord_rest`, `webhook`, and executors `mock`, `subprocess`, `codex_claude_cli`), the offline HTML status dashboard, Windows/macOS/Linux scheduler templates, a full test suite, and the T04/T08/T13 evidence document.

**Full Kit →** <https://kggrove.gumroad.com/l/agent-router-kit>

**Pair it with →** Multi-Bot Health & Dead-Queue Recovery Kit — the health check for the queue this router feeds: <https://kggrove.gumroad.com/l/bot-health-kit>
**Both together →** Production Agent Ops Bundle (#05 + #06), $19.99 (vs. $29.98 separately): <https://kggrove.gumroad.com/l/production-agent-ops-bundle>
