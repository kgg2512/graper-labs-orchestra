---
name: stack-health-lite
description: Run a deterministic health check on a multi-bot stack snapshot and return findings, one status (OK / WARN / CRITICAL), an exit code, and an ordered remediation checklist. Catches silent channel permission failures, global quota-breaker freezes, fake-alive heartbeats, backlog and review freezes, and live-vs-release file drift. Use when bots report "online" but the queue is dead, after any multi-bot incident, or before trusting a status ping.
---

# Stack Health Lite

A one-page skill and a small CLI: given one JSON snapshot of a bot stack, name the
silent failure that is killing the queue, say how sure the evidence makes you, and
list the smallest remediation steps in order. No model call, no network, no fixes.

## When to use

- Bots say they are online, the heartbeat is fresh, and nothing is moving.
- A channel the bot posted to yesterday rejects it today (for example HTTP 403 /
  50001 Missing Access) while login still succeeds.
- A cost or quota breaker tripped and the whole queue stopped days ago.
- Items are piling up, or a "pending review" item parked the queue.
- Someone hand-edited a runtime file and the live code no longer matches the release.

## How to run it

1. Write or collect one snapshot JSON that follows `templates/snapshot_schema.json`.
2. Run:

   ```sh
   python3 healthcheck.py snapshot.json            # text report + exit code
   python3 healthcheck.py snapshot.json --json     # machine-readable report
   ```

3. Read the output in this order: **status and exit code → findings (critical first)
   → remediation checklist**.
4. Report only what the snapshot proves. If a field is missing, say it is missing;
   do not guess a number.

## Exit code contract

| Code | Status | Meaning |
|---|---|---|
| 0 | `OK` | No findings. Info-level notes may still be present. |
| 1 | `WARN` | Warnings only — degraded, not dead. |
| 2 | `CRITICAL` | At least one critical finding — dead queue or silent failure. |
| 3 | `INVALID` | Snapshot missing, unreadable, not JSON, or failed validation. |

## The detectors (all deterministic)

| Code | Severity | Fires when | Remediation |
|---|---|---|---|
| `AUTH_FAILURE` | critical | `auth.ok` is false | `AUTH-1` |
| `SILENT_PERMISSION_FAILURE` | critical | auth ok, a required channel probe is `ok: false` (e.g. 403 / 50001) | `PERM-1` |
| `OPTIONAL_CHANNEL_UNREACHABLE` | warning | auth ok, an optional (`required: false`) probe failed | `PERM-2` |
| `HEARTBEAT_STALE` | critical | heartbeat missing, or `last_seen_seconds_ago` > threshold (300s) | `HB-1` |
| `FAKE_ALIVE_HEARTBEAT` | critical | heartbeat fresh, `llm_calls_last_window == 0`, and last model call ≥ 1800s ago (or never) | `HB-2` |
| `GLOBAL_QUOTA_BREAKER` | critical | breaker tripped with `scope: "global"` and `blocked_items > 0` | `QUOTA-1` |
| `ITEM_BREAKER_ISOLATED` | info | breaker tripped with `scope: "item"` — queue keeps moving | `QUOTA-2` |
| `BACKLOG_OVER_LIMIT` | warning | `pending` ≥ 25 | `BACKLOG-1` |
| `BACKLOG_STALE` | critical | `pending > 0` and `oldest_pending_seconds` ≥ 3600s | `BACKLOG-1` |
| `REVIEW_FREEZE` | critical | `review_required > 0` and `oldest_review_seconds` ≥ 1800s | `REVIEW-1` |
| `LIVE_PR_DRIFT` | warning (< 3 files) / critical (≥ 3 files) | `live_sha256` ≠ `expected_sha256` | `DEPLOY-1` |

Thresholds can be overridden per snapshot in the top-level `thresholds` object.

## Rules the output must obey

- No praise, no "looks healthy overall". One status, one exit code.
- Every finding quotes the snapshot field and number it came from.
- Never invent a probe result, a queue depth, or a timestamp.
- A bot with `enabled: false` and a queue with `enabled: false` are skipped — say so.
- Do not fix anything in this skill. The remediation checklist is a list of steps for
  the owner, not permission to act. Sending, deleting, restarting, or changing
  permissions is a separate, approved action.
- This is an operating diagnostic, not security, legal, or compliance advice.

## Inputs to ask for only if missing

For each bot: auth result, per-channel read/write probe results, heartbeat age and
model-call counter. For each queue: pending count, oldest pending age, review-required
count and age, breaker state. For deploy: the live and expected hash of each runtime
file. A real failure snapshot beats a description of one.

## Limits

Lite checks a snapshot you supply — it does not collect one from a live platform.
Full Kit adds read-only collectors (Discord REST via `urllib`, local file hashing),
an approval-gated recovery runner, five runbooks, an offline HTML health report,
scheduler templates, and 325 offline tests:
<https://kggrove.gumroad.com/l/bot-health-kit>

**Control plane →** Approval-Gated Agent Router Kit: <https://kggrove.gumroad.com/l/agent-router-kit> · **Both together →** Production Agent Ops Bundle, $19.99: <https://kggrove.gumroad.com/l/production-agent-ops-bundle>
