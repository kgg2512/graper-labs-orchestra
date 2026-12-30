#!/usr/bin/env python3
"""Offline tests for docs/evaluator/engine.js.

Run: python3 tests/evaluator.quickjs.py
Requires: pip install quickjs
"""
import json
import pathlib
import sys

try:
    import quickjs
except ImportError:  # pragma: no cover
    print("quickjs is required: pip install quickjs", file=sys.stderr)
    sys.exit(2)

ROOT = pathlib.Path(__file__).resolve().parent.parent
ENGINE = ROOT / "docs" / "evaluator" / "engine.js"

ctx = quickjs.Context()
ctx.eval(ENGINE.read_text(encoding="utf-8"))

JS = r"""
(function () {
  var E = GLOEvaluator;
  var out = {};

  function snap(key, lang) {
    var r = E.evaluate(E.SAMPLES[key][lang], lang);
    return {
      verdict: r.verdict, total: r.total, auto: r.auto, final: r.final,
      flags: r.flags, caps: r.caps.length, findings: r.findings.length,
      fatal: r.fatalCount, words: r.wordCount,
      ids: r.findings.map(function (f) { return f.id; }),
      promptLen: E.buildPrompt(r).length,
      reportLen: E.buildReport(r).length,
      reportHasTitle: E.buildReport(r).indexOf(r.verdict) !== -1,
      promptHasText: E.buildPrompt(r).indexOf(E.SAMPLES[key][lang].slice(0, 40)) !== -1
    };
  }

  ["launch14", "rebuild28", "botSpec"].forEach(function (k) {
    ["en", "ko"].forEach(function (l) { out[k + "_" + l] = snap(k, l); });
  });

  out.empty = (function () {
    var r = E.evaluate("", "en");
    return { verdict: r.verdict, total: r.total, findings: r.findings.length };
  })();

  // Slider override above the cap is still capped on demand when no paying evidence exists.
  out.demandOverride = (function () {
    var r = E.evaluate(E.SAMPLES.launch14.en, "en", { demand: 80 });
    return { effective: r.effective.demand, final: r.final.demand, total: r.total };
  })();

  // Checking the paying-customer gate removes the demand cap and the "no evidence" finding.
  out.payingOverride = (function () {
    var r = E.evaluate(E.SAMPLES.launch14.en, "en", { hasPaying: true });
    return { caps: r.caps.length, hasNoEvidence: r.findings.some(function (f) { return f.id === "demand.noEvidence"; }) };
  })();

  // Verdict rule: total < 45 with a fatal finding -> KILL; >= 70 with no fatal -> GO.
  out.ruleKill = E.evaluate(E.SAMPLES.launch14.en, "en").verdict;
  out.ruleGo = E.evaluate(E.SAMPLES.rebuild28.en, "en").verdict;
  out.rulePivot = E.evaluate(E.SAMPLES.botSpec.en, "en").verdict;

  // Korean findings text is localized.
  out.koTitle = E.evaluate(E.SAMPLES.launch14.ko, "ko").findings[0].title;

  return JSON.stringify(out);
})()
"""

data = json.loads(ctx.eval(JS))

failures = []

def check(name, cond, detail=""):
    if not cond:
        failures.append(f"{name}: {detail}")

# Sample verdicts and totals
check("launch14_en verdict", data["launch14_en"]["verdict"] == "KILL", data["launch14_en"]["verdict"])
check("launch14_en total", data["launch14_en"]["total"] == 25, data["launch14_en"]["total"])
check("launch14_en caps", data["launch14_en"]["caps"] == 2, data["launch14_en"]["caps"])
check("launch14_en fatal findings", data["launch14_en"]["fatal"] >= 2, data["launch14_en"]["fatal"])
check("launch14_en mismatch", "exec.mismatch" in data["launch14_en"]["ids"], data["launch14_en"]["ids"])
check("launch14_en noEvidence", "demand.noEvidence" in data["launch14_en"]["ids"], data["launch14_en"]["ids"])
check("launch14_en demand capped 30", data["launch14_en"]["final"]["demand"] == 30)
check("launch14_en econ capped 35", data["launch14_en"]["final"]["economics"] == 35)

check("launch14_ko verdict", data["launch14_ko"]["verdict"] == "KILL", data["launch14_ko"]["verdict"])
check("launch14_ko total", data["launch14_ko"]["total"] == 25, data["launch14_ko"]["total"])
check("launch14_ko caps", data["launch14_ko"]["caps"] == 2, data["launch14_ko"]["caps"])
check("launch14_ko mismatch", "exec.mismatch" in data["launch14_ko"]["ids"], data["launch14_ko"]["ids"])
check("launch14 en == ko total", data["launch14_en"]["total"] == data["launch14_ko"]["total"],
      (data["launch14_en"]["total"], data["launch14_ko"]["total"]))
check("launch14 en == ko final", data["launch14_en"]["final"] == data["launch14_ko"]["final"],
      (data["launch14_en"]["final"], data["launch14_ko"]["final"]))

check("rebuild28_en GO", data["rebuild28_en"]["verdict"] == "GO" and data["rebuild28_en"]["total"] == 83,
      (data["rebuild28_en"]["verdict"], data["rebuild28_en"]["total"]))
check("rebuild28_en no findings", data["rebuild28_en"]["findings"] == 0, data["rebuild28_en"]["ids"])
check("rebuild28_ko GO", data["rebuild28_ko"]["verdict"] == "GO" and data["rebuild28_ko"]["total"] == 83,
      (data["rebuild28_ko"]["verdict"], data["rebuild28_ko"]["total"]))
check("rebuild28_ko no findings", data["rebuild28_ko"]["findings"] == 0, data["rebuild28_ko"]["ids"])
check("rebuild28 en == ko total", data["rebuild28_en"]["total"] == data["rebuild28_ko"]["total"],
      (data["rebuild28_en"]["total"], data["rebuild28_ko"]["total"]))
check("rebuild28 en == ko final", data["rebuild28_en"]["final"] == data["rebuild28_ko"]["final"],
      (data["rebuild28_en"]["final"], data["rebuild28_ko"]["final"]))

check("botSpec_en PIVOT", data["botSpec_en"]["verdict"] == "PIVOT" and data["botSpec_en"]["total"] == 58,
      (data["botSpec_en"]["verdict"], data["botSpec_en"]["total"]))
check("botSpec_en econ cap", "econ.notComputable" in data["botSpec_en"]["ids"], data["botSpec_en"]["ids"])
check("botSpec_ko PIVOT", data["botSpec_ko"]["verdict"] == "PIVOT" and data["botSpec_ko"]["total"] == 58,
      (data["botSpec_ko"]["verdict"], data["botSpec_ko"]["total"]))
check("botSpec en == ko total", data["botSpec_en"]["total"] == data["botSpec_ko"]["total"],
      (data["botSpec_en"]["total"], data["botSpec_ko"]["total"]))
check("botSpec en == ko final", data["botSpec_en"]["final"] == data["botSpec_ko"]["final"],
      (data["botSpec_en"]["final"], data["botSpec_ko"]["final"]))

check("empty input KILL", data["empty"]["verdict"] == "KILL", data["empty"])
check("slider override respects cap", data["demandOverride"]["effective"] == 80 and data["demandOverride"]["final"] == 55,
      data["demandOverride"])
check("paying override removes cap", data["payingOverride"]["caps"] == 1, data["payingOverride"])
check("paying override removes noEvidence", data["payingOverride"]["hasNoEvidence"] is False, data["payingOverride"])
check("rule kill/go/pivot", (data["ruleKill"], data["ruleGo"], data["rulePivot"]) == ("KILL", "GO", "PIVOT"),
      (data["ruleKill"], data["ruleGo"], data["rulePivot"]))

for key in ["launch14_en", "launch14_ko", "rebuild28_en", "rebuild28_ko", "botSpec_en", "botSpec_ko"]:
    check(f"{key} prompt generated", data[key]["promptLen"] > 500 and data[key]["promptHasText"], data[key]["promptLen"])
    check(f"{key} report generated", data[key]["reportLen"] > 1000 and data[key]["reportHasTitle"], data[key]["reportLen"])

check("Korean findings localized", any("\uac00" <= ch <= "\ud7a3" for ch in data["koTitle"]), data["koTitle"])

if failures:
    print("FAILED:")
    for f in failures:
        print(" -", f)
    sys.exit(1)

print(f"OK — {len(data)} checks passed across 3 samples x 2 languages, overrides, caps, verdict rules and outputs.")
for key in ["launch14_en", "launch14_ko", "rebuild28_en", "rebuild28_ko", "botSpec_en", "botSpec_ko"]:
    d = data[key]
    print(f"  {key:12s} {d['verdict']:5s} {d['total']:3d}/100  caps={d['caps']}  findings={d['findings']}  final={d['final']}")
