(function () {
  'use strict';

  var E = window.GLOEvaluator;
  if (!E) { return; }

  function $(id) { return document.getElementById(id); }

  var root = document.documentElement;
  var LANG_KEY = 'glo-lang';

  var state = {
    lang: 'en',
    text: '',
    activeSample: null,
    overrides: { demand: null, economics: null, execution: null, risk: null, validation: null },
    checks: { hasPaying: null, econComputable: null, stopRuleFixed: null },
    result: null,
    copiedTimer: null,
    debounceTimer: null
  };

  var els = {
    input: $('inputText'),
    wordCount: $('wordCount'),
    runBtn: $('runBtn'),
    clearBtn: $('clearBtn'),
    resetBtn: $('resetBtn'),
    langBtn: $('langBtn'),
    copyBtn: $('copyBtn'),
    downloadBtn: $('downloadBtn'),
    scanGrid: $('scanGrid'),
    axisList: $('axisList'),
    chkPaying: $('chkPaying'),
    chkEcon: $('chkEcon'),
    chkStop: $('chkStop'),
    verdictCard: $('verdictCard'),
    emptyState: $('emptyState'),
    resultContent: $('resultContent'),
    scoreNum: $('scoreNum'),
    verdictBadge: $('verdictBadge'),
    verdictLine: $('verdictLine'),
    decisiveReason: $('decisiveReason'),
    meterFill: $('meterFill'),
    axisBars: $('axisBars'),
    capsList: $('capsList'),
    findingsList: $('findingsList'),
    strengthsList: $('strengthsList'),
    promptBox: $('promptBox')
  };

  var axisEls = {};

  var SCAN_ORDER = [
    ['numbers', 'number'],
    ['currency', 'currency'],
    ['percents', 'percent'],
    ['duration', 'duration'],
    ['customer', 'customer'],
    ['pain', 'pain'],
    ['demandEvidence', 'demandEvidence'],
    ['paying', 'paying'],
    ['moneyTerm', 'moneyTerm'],
    ['unitCost', 'unitCost'],
    ['conversion', 'conversion'],
    ['risk', 'risk'],
    ['legal', 'legal'],
    ['competition', 'competition'],
    ['metrics', 'metrics'],
    ['stopRule', 'stopRule'],
    ['test', 'test'],
    ['source', 'source'],
    ['hype', 'hype']
  ];

  function L() { return E.I18N[state.lang] || E.I18N.en; }

  function safeGetLang() {
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    if (saved !== 'en' && saved !== 'ko') {
      saved = (navigator.language || '').toLowerCase().indexOf('ko') === 0 ? 'ko' : 'en';
    }
    return saved;
  }

  function saveLang(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  function applyStaticText() {
    var dict = L();
    root.setAttribute('data-lang', state.lang);
    root.setAttribute('lang', state.lang);
    document.title = dict.pageTitle;
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (typeof dict[key] === 'string') { node.textContent = dict[key]; }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (node) {
      var key = node.getAttribute('data-i18n-placeholder');
      if (typeof dict[key] === 'string') { node.setAttribute('placeholder', dict[key]); }
    });
    els.langBtn.textContent = dict.langButton;
    els.langBtn.setAttribute('aria-label', state.lang === 'ko' ? 'Switch to English' : '한국어로 전환');
  }

  function pts(n) {
    return state.lang === 'ko' ? n + '점' : n + ' pts';
  }

  function buildAxisList() {
    var dict = L();
    els.axisList.textContent = '';
    axisEls = {};
    E.AXES.forEach(function (a) {
      var axis = document.createElement('div');
      axis.className = 'axis';
      axis.setAttribute('data-axis', a.id);

      var head = document.createElement('div');
      head.className = 'axis-head';

      var left = document.createElement('div');
      var name = document.createElement('span');
      name.className = 'axis-name';
      name.textContent = dict.axisNames[a.id];
      var weight = document.createElement('span');
      weight.className = 'axis-weight';
      weight.textContent = '· ' + pts(a.weight);
      left.appendChild(name);
      left.appendChild(weight);

      var right = document.createElement('div');
      right.className = 'axis-right';
      var num = document.createElement('span');
      num.className = 'axis-num';
      num.id = 'val-' + a.id;
      num.textContent = '0';
      var tag = document.createElement('span');
      tag.className = 'axis-tag';
      tag.id = 'tag-' + a.id;
      tag.textContent = '—';
      right.appendChild(num);
      right.appendChild(tag);

      head.appendChild(left);
      head.appendChild(right);

      var slider = document.createElement('input');
      slider.type = 'range';
      slider.min = '0';
      slider.max = '100';
      slider.step = '1';
      slider.value = '0';
      slider.id = 'sl-' + a.id;
      slider.setAttribute('aria-label', dict.axisNames[a.id]);
      slider.disabled = true;

      var hint = document.createElement('p');
      hint.className = 'axis-hint';
      hint.textContent = dict.axisHints[a.id];

      axis.appendChild(head);
      axis.appendChild(slider);
      axis.appendChild(hint);
      els.axisList.appendChild(axis);

      slider.addEventListener('input', function () {
        state.overrides[a.id] = Number(slider.value);
        evaluateNow();
      });

      axisEls[a.id] = { slider: slider, val: num, tag: tag, weight: weight, name: name, hint: hint };
    });
  }

  function refreshAxisLabels() {
    var dict = L();
    E.AXES.forEach(function (a) {
      if (!axisEls[a.id]) return;
      axisEls[a.id].name.textContent = dict.axisNames[a.id];
      axisEls[a.id].weight.textContent = '· ' + pts(a.weight);
      axisEls[a.id].hint.textContent = dict.axisHints[a.id];
      axisEls[a.id].slider.setAttribute('aria-label', dict.axisNames[a.id]);
    });
  }

  function renderScan(metrics) {
    var dict = L();
    els.scanGrid.textContent = '';
    SCAN_ORDER.forEach(function (pair) {
      var labelKey = pair[0];
      var metricKey = pair[1];
      var count = metrics ? (metrics[metricKey] || 0) : 0;
      var isHype = labelKey === 'hype';
      var status;
      var valText;
      if (isHype) {
        if (!metrics) { status = 'off'; valText = '—'; }
        else if (count === 0) { status = 'good'; valText = state.lang === 'ko' ? '없음' : 'clean'; }
        else { status = 'bad'; valText = String(count); }
      } else {
        if (!metrics) { status = 'off'; valText = '—'; }
        else if (count > 0) { status = 'good'; valText = String(count); }
        else { status = 'off'; valText = dict.absent; }
      }
      var chip = document.createElement('div');
      chip.className = 'sig sig-' + status;
      chip.title = dict.scanLabels[labelKey] + ': ' + valText;
      var dot = document.createElement('span');
      dot.className = 'sig-dot';
      var label = document.createElement('span');
      label.className = 'sig-label';
      label.textContent = dict.scanLabels[labelKey];
      var val = document.createElement('span');
      val.className = 'sig-val';
      val.textContent = valText;
      chip.appendChild(dot);
      chip.appendChild(label);
      chip.appendChild(val);
      els.scanGrid.appendChild(chip);
    });
  }

  function capLimitFor(result, axisId) {
    if (!result) return null;
    if (axisId === 'demand' && !result.flags.hasPaying) return 55;
    if (axisId === 'economics' && !result.flags.econComputable) return 35;
    return null;
  }

  function updateControls(result) {
    var dict = L();
    E.AXES.forEach(function (a) {
      var refs = axisEls[a.id];
      if (!refs) return;
      if (!result) {
        refs.slider.value = '0';
        refs.slider.disabled = true;
        refs.val.textContent = '0';
        refs.tag.textContent = '—';
        refs.tag.className = 'axis-tag';
        return;
      }
      refs.slider.disabled = false;
      refs.slider.value = String(result.effective[a.id]);
      refs.val.textContent = String(result.effective[a.id]);
      var parts = [];
      if (result.adjusted[a.id]) parts.push(dict.adjustedTag + ' (auto ' + result.auto[a.id] + ')');
      else parts.push(dict.autoTag + ' ' + result.auto[a.id]);
      var cap = capLimitFor(result, a.id);
      if (cap !== null) parts.push(dict.capTag(cap));
      refs.tag.textContent = parts.join(' · ');
      refs.tag.className = 'axis-tag' + (result.adjusted[a.id] ? ' adjusted' : '') + (cap !== null ? ' cap' : '');
    });

    if (!result) {
      els.chkPaying.checked = false;
      els.chkEcon.checked = false;
      els.chkStop.checked = false;
      els.chkPaying.disabled = true;
      els.chkEcon.disabled = true;
      els.chkStop.disabled = true;
      return;
    }
    els.chkPaying.disabled = false;
    els.chkEcon.disabled = false;
    els.chkStop.disabled = false;
    els.chkPaying.checked = !!result.flags.hasPaying;
    els.chkEcon.checked = !!result.flags.econComputable;
    els.chkStop.checked = !!result.flags.stopRuleFixed;
  }

  function renderAxisBars(result) {
    var dict = L();
    els.axisBars.textContent = '';
    E.AXES.forEach(function (a) {
      var row = document.createElement('div');
      row.className = 'axis-bar';

      var head = document.createElement('div');
      head.className = 'axis-bar-head';
      var name = document.createElement('span');
      name.className = 'axis-bar-name';
      name.textContent = dict.axisNames[a.id];
      var cap = capLimitFor(result, a.id);
      if (cap !== null) {
        var capTag = document.createElement('span');
        capTag.className = 'axis-bar-tag';
        capTag.textContent = ' · ' + dict.capTag(cap);
        name.appendChild(capTag);
      }
      var points = document.createElement('span');
      points.className = 'axis-bar-pts';
      points.textContent = result.final[a.id] + '/100 · ' + result.weighted[a.id] + '/' + a.weight;
      head.appendChild(name);
      head.appendChild(points);

      var track = document.createElement('div');
      track.className = 'track';
      var fill = document.createElement('div');
      fill.className = 'track-fill' + (result.final[a.id] < 45 ? ' low' : (result.final[a.id] < 70 ? ' mid' : ''));
      fill.style.width = Math.max(0, Math.min(100, result.final[a.id])) + '%';
      track.appendChild(fill);

      row.appendChild(head);
      row.appendChild(track);
      els.axisBars.appendChild(row);
    });
  }

  function renderCaps(result) {
    var dict = L();
    els.capsList.textContent = '';
    if (!result.caps.length) {
      var none = document.createElement('div');
      none.className = 'cap-none';
      none.textContent = dict.noCaps;
      els.capsList.appendChild(none);
      return;
    }
    result.caps.forEach(function (c) {
      var item = document.createElement('div');
      item.className = 'cap-item';
      item.textContent = c.note;
      els.capsList.appendChild(item);
    });
  }

  function renderFindings(result) {
    var dict = L();
    els.findingsList.textContent = '';
    if (!result.findings.length) {
      var none = document.createElement('p');
      none.className = 'none-findings';
      none.textContent = dict.noneFindings;
      els.findingsList.appendChild(none);
      return;
    }
    result.findings.forEach(function (f) {
      var card = document.createElement('div');
      card.className = 'finding ' + f.severity;

      var sev = document.createElement('span');
      sev.className = 'sev ' + f.severity;
      sev.textContent = dict.severity[f.severity];

      var title = document.createElement('div');
      title.className = 'finding-title';
      title.textContent = f.title;

      var body = document.createElement('p');
      body.className = 'finding-body';
      body.textContent = f.body;

      var fixLine = document.createElement('p');
      fixLine.className = 'finding-line';
      var fixLabel = document.createElement('b');
      fixLabel.textContent = dict.fixLabel + ': ';
      var fixText = document.createElement('span');
      fixText.textContent = f.fix;
      fixLine.appendChild(fixLabel);
      fixLine.appendChild(fixText);

      var testLine = document.createElement('p');
      testLine.className = 'finding-line';
      var testLabel = document.createElement('b');
      testLabel.textContent = dict.testLabel + ': ';
      var testText = document.createElement('span');
      testText.textContent = f.test;
      testLine.appendChild(testLabel);
      testLine.appendChild(testText);

      card.appendChild(sev);
      card.appendChild(title);
      card.appendChild(body);
      card.appendChild(fixLine);
      card.appendChild(testLine);
      els.findingsList.appendChild(card);
    });
  }

  function renderStrengths(result) {
    var dict = L();
    els.strengthsList.textContent = '';
    if (!result.strengths.length) {
      var li = document.createElement('li');
      li.textContent = dict.noStrengths;
      li.style.setProperty('--none', '1');
      els.strengthsList.appendChild(li);
      return;
    }
    result.strengths.forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      els.strengthsList.appendChild(li);
    });
  }

  function updateWordCount() {
    var dict = L();
    var t = els.input.value.trim();
    var w = t ? t.split(/\s+/).length : 0;
    els.wordCount.textContent = dict.count(w, els.input.value.length);
  }

  function renderEmpty() {
    var dict = L();
    els.resultContent.hidden = true;
    els.emptyState.hidden = false;
    els.emptyState.textContent = dict.empty;
    els.verdictCard.classList.remove('kill', 'pivot', 'go');
    els.scoreNum.textContent = '0';
    els.verdictBadge.textContent = '—';
    els.verdictLine.textContent = '';
    els.decisiveReason.textContent = '';
    els.meterFill.style.width = '0%';
    els.axisBars.textContent = '';
    els.capsList.textContent = '';
    els.findingsList.textContent = '';
    els.strengthsList.textContent = '';
    els.promptBox.textContent = '';
    renderScan(null);
    updateControls(null);
  }

  function renderResult() {
    var r = state.result;
    var dict = L();
    if (!r || !r.text.trim()) {
      renderEmpty();
      return;
    }
    els.emptyState.hidden = true;
    els.resultContent.hidden = false;
    els.verdictCard.classList.remove('kill', 'pivot', 'go');
    els.verdictCard.classList.add(r.verdict.toLowerCase());

    els.scoreNum.textContent = String(r.total);
    els.verdictBadge.textContent = dict.verdictNames[r.verdict];
    els.verdictLine.textContent = dict.verdictLine[r.verdict];
    els.decisiveReason.textContent = r.decisiveReason;
    els.meterFill.style.width = Math.max(0, Math.min(100, r.total)) + '%';

    renderScan(r.metrics);
    renderAxisBars(r);
    renderCaps(r);
    renderFindings(r);
    renderStrengths(r);
    els.promptBox.textContent = E.buildPrompt(r);
    updateControls(r);
    updateWordCount();
  }

  function collectAdjustments() {
    var adj = {};
    Object.keys(state.overrides).forEach(function (k) {
      if (typeof state.overrides[k] === 'number') adj[k] = state.overrides[k];
    });
    Object.keys(state.checks).forEach(function (k) {
      if (typeof state.checks[k] === 'boolean') adj[k] = state.checks[k];
    });
    return adj;
  }

  function evaluateNow() {
    state.text = els.input.value;
    if (!state.text.trim()) {
      state.result = null;
      renderResult();
      return;
    }
    state.result = E.evaluate(state.text, state.lang, collectAdjustments());
    renderResult();
  }

  function resetAdjustments() {
    Object.keys(state.overrides).forEach(function (k) { state.overrides[k] = null; });
    Object.keys(state.checks).forEach(function (k) { state.checks[k] = null; });
  }

  function markActiveSample() {
    document.querySelectorAll('.sample-btn').forEach(function (btn) {
      var key = btn.getAttribute('data-sample');
      btn.classList.toggle('active', state.activeSample === key);
    });
  }

  function loadSample(key) {
    if (!E.SAMPLES[key]) return;
    var text = E.SAMPLES[key][state.lang] || E.SAMPLES[key].en;
    els.input.value = text;
    state.text = text;
    state.activeSample = key;
    resetAdjustments();
    markActiveSample();
    evaluateNow();
  }

  function clearAll() {
    els.input.value = '';
    state.text = '';
    state.activeSample = null;
    state.result = null;
    resetAdjustments();
    markActiveSample();
    updateWordCount();
    renderResult();
  }

  function scheduleEvaluate() {
    if (state.debounceTimer) { clearTimeout(state.debounceTimer); }
    state.debounceTimer = setTimeout(function () {
      state.debounceTimer = null;
      evaluateNow();
    }, 140);
  }

  function copyPrompt() {
    if (!state.result) return;
    var text = E.buildPrompt(state.result);
    var dict = L();
    function done(ok) {
      if (!ok) return;
      els.copyBtn.textContent = dict.copiedBtn;
      if (state.copiedTimer) clearTimeout(state.copiedTimer);
      state.copiedTimer = setTimeout(function () {
        els.copyBtn.textContent = L().copyBtn;
      }, 1800);
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function downloadReport() {
    if (!state.result) return;
    var md = E.buildReport(state.result);
    var d = new Date();
    var stamp = d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + pad2(d.getHours()) + pad2(d.getMinutes());
    var blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'orchestra-evaluator-report-' + stamp + '.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function toggleLanguage() {
    state.lang = state.lang === 'en' ? 'ko' : 'en';
    saveLang(state.lang);
    applyStaticText();
    refreshAxisLabels();
    if (state.activeSample && E.SAMPLES[state.activeSample]) {
      var sampleText = E.SAMPLES[state.activeSample][state.lang] || E.SAMPLES[state.activeSample].en;
      els.input.value = sampleText;
      state.text = sampleText;
    } else {
      state.text = els.input.value;
    }
    if (state.text.trim()) {
      state.result = E.evaluate(state.text, state.lang, collectAdjustments());
      renderResult();
    } else {
      state.result = null;
      renderResult();
      updateWordCount();
    }
  }

  function bindEvents() {
    els.input.addEventListener('input', function () {
      state.text = els.input.value;
      state.activeSample = null;
      markActiveSample();
      updateWordCount();
      scheduleEvaluate();
    });
    els.runBtn.addEventListener('click', function () {
      if (state.debounceTimer) { clearTimeout(state.debounceTimer); state.debounceTimer = null; }
      evaluateNow();
    });
    els.clearBtn.addEventListener('click', clearAll);
    els.resetBtn.addEventListener('click', function () {
      resetAdjustments();
      evaluateNow();
    });
    els.langBtn.addEventListener('click', toggleLanguage);
    els.copyBtn.addEventListener('click', copyPrompt);
    els.downloadBtn.addEventListener('click', downloadReport);

    document.querySelectorAll('.sample-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        loadSample(btn.getAttribute('data-sample'));
      });
    });

    els.chkPaying.addEventListener('change', function () {
      state.checks.hasPaying = els.chkPaying.checked;
      evaluateNow();
    });
    els.chkEcon.addEventListener('change', function () {
      state.checks.econComputable = els.chkEcon.checked;
      evaluateNow();
    });
    els.chkStop.addEventListener('change', function () {
      state.checks.stopRuleFixed = els.chkStop.checked;
      evaluateNow();
    });
  }

  function init() {
    state.lang = safeGetLang();
    applyStaticText();
    buildAxisList();
    bindEvents();
    updateWordCount();
    loadSample('launch14');
  }

  init();
})();
