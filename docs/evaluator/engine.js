/*
 * Graper Labs Orchestra — Interactive 100-Point Go / Pivot / Kill Evaluator
 * Pure client-side heuristic engine. No network, no storage, no API key.
 *
 * Works in the browser (window.GLOEvaluator) and in Node (module.exports) so the
 * same code can be unit-tested offline.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GLOEvaluator = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var AXES = [
    { id: 'demand', weight: 25 },
    { id: 'economics', weight: 20 },
    { id: 'execution', weight: 20 },
    { id: 'risk', weight: 15 },
    { id: 'validation', weight: 20 }
  ];

  var AXIS_WEIGHT = {};
  AXES.forEach(function (a) { AXIS_WEIGHT[a.id] = a.weight; });

  var SAMPLES = {
    launch14: {
      en: 'Launch plan — 14-day, 6-channel rollout\n\n' +
          'Goal: Launch our AI audit kit bundle in 14 days across 6 channels with 5 brand-new accounts. ' +
          'We will post on Reddit, Product Hunt, Hacker News, LinkedIn, X, and TikTok. This is a promising concept with strong potential and it could go viral.\n\n' +
          'Target audience: founders and students who want to audit AI output. They have a problem: AI says everything is promising.\n\n' +
          'Budget: $0. Founder time: 60–90 minutes a day.\n\n' +
          'Funnel: assume 1,500 landing visits (6 channels × 250 visits each). 12% free downloads = 180. ' +
          '4.5% conversion to paid = 8 sales, about $124 net. Price: $14.99 per kit, $29.99 bundle. Platform fee: 10% + $0.50.\n\n' +
          'Success metric: 5 sales + 1 review unlocks Gumroad Discover. If we miss, double the channels.',
      ko: '출시 계획 — 14일·6채널 롤아웃\n\n' +
          '목표: AI 감사 킷 번들을 14일 동안 6개 채널, 신규 계정 5개로 출시한다. Reddit, Product Hunt, Hacker News, LinkedIn, X, TikTok에 게시한다. ' +
          '유망한 콘셉트이고 잠재력이 크며 바이럴될 수도 있다.\n\n' +
          '타깃: AI 결과물을 감사하려는 창업자와 학생. 문제: AI는 모든 것이 유망하다고 말한다.\n\n' +
          '예산: $0. 창업자 시간: 하루 60~90분.\n\n' +
          '퍼널: 랜딩 방문 1,500(6개 채널 × 250회)을 가정. 무료 다운로드 12% = 180. 유료 전환 4.5% = 판매 8건, 순수령 약 $124. ' +
          '가격: 킷당 $14.99, 번들 $29.99. 플랫폼 수수료: 10% + $0.50.\n\n' +
          '성공 지표: 판매 5건 + 리뷰 1건이면 Gumroad Discover가 열린다. 미달이면 채널을 두 배로 늘린다.'
    },
    rebuild28: {
      en: 'Rebuilt marketing plan — 28 days, 2 channels\n\n' +
          'Window: 28 days, 2 channels at a time (1 Korean community + 1 English), 5.5 hours per week for one founder.\n\n' +
          'Target customer: solo founders and grant applicants who spend hours writing a business plan and have no $500 review budget.\n\n' +
          'Week 1: test the plan kit on 5 real documents before any distribution. Pass threshold: 3 of 5 owners say it found something they must fix. ' +
          'Kill threshold: fewer than 2 of 5. Week 2: publish the worked example and open the free Lite download. ' +
          'Week 3–4: share in the 2 channels and collect data.\n\n' +
          'Pricing: $14.99 per kit, $29.99 bundle. Unit economics per $14.99 sale: Gumroad fee 10% + $0.50 = $1.99, ' +
          'card fee 2.9% + $0.30 = $0.73, net $12.26; COGS $0; founder time 30 minutes per sale. ' +
          'Source: gumroad.com/help/article/66 (verified 2026-12-11).\n\n' +
          'Funnel target: 300 landing visits → 15% download free Lite = 45 → 3% conversion to paid = 1.35 sales, net $16. ' +
          'Stop rule: if 0 downloads in the first 3 clicks, stop and rewrite the offer.\n\n' +
          'Risk: zero cash spend, 14-day refunds capped at $45, fallback is to return to manual outreach. ' +
          'Legal and tax: no personal data collected, income tracked quarterly. Competitors: ChatGPT itself, free prompt packs, consultants. ' +
          'Moat: the reproducible rubric and the public 35/100 worked example. This is a target, not an assumed result.\n\n' +
          'Evidence: 1 paying customer (pre-order $14.99) and 2 signed LOIs from pilot users.',
      ko: '재설계한 마케팅 계획 — 28일·2채널\n\n' +
          '기간: 28일, 동시에 2개 채널(한국어 커뮤니티 1 + 영어 1), 창업자 1명이 주당 5.5시간.\n\n' +
          '타깃 고객: 사업계획서를 쓰느라 몇 시간을 쏟는데 50만 원대 검토 예산이 없는 1인 창업자와 지원사업 신청자.\n\n' +
          '1주차: 배포 전에 실제 문서 5건으로 킷을 테스트한다. 통과 기준: 소유자 5명 중 3명이 "고쳐야 할 것을 찾았다"고 답하면 통과. ' +
          '중단 기준: 5명 중 2명 미만. 2주차: 적용 사례를 공개하고 무료 Lite 다운로드를 연다. 3~4주차: 2개 채널에 공유하고 데이터를 모은다.\n\n' +
          '가격: 킷당 $14.99, 번들 $29.99. $14.99 판매 1건의 단위 경제: Gumroad 수수료 10% + $0.50 = $1.99, ' +
          '카드 수수료 2.9% + $0.30 = $0.73, 순수령 $12.26; 원가(COGS) $0; 판매당 창업자 시간 30분. ' +
          '출처: gumroad.com/help/article/66 (2026-12-11 확인).\n\n' +
          '퍼널 목표: 랜딩 방문 300 → 무료 Lite 다운로드 15% = 45 → 유료 전환 3% = 판매 1.35건, 순수령 $16. ' +
          '중단 기준: 첫 클릭 3회에서 다운로드 0건이면 멈추고 제안을 다시 쓴다.\n\n' +
          '리스크: 현금 지출 0원, 14일 환불 상한 $45, 폴백은 수동 아웃리치로 복귀. 법률·세무: 개인정보 수집 없음, 수입은 분기별 정산. ' +
          '경쟁: ChatGPT 자체, 무료 프롬프트 묶음, 컨설턴트. 해자: 재현 가능한 루브릭과 공개한 35/100 적용 사례. 이 수치는 단정이 아니라 목표다.\n\n' +
          '증거: 유료 고객 1명(사전 주문 $14.99), 파일럿 사용자 2명의 서명된 LOI.'
    },
    botSpec: {
      en: 'Bot specification — approval-gated invoice triage bot\n\n' +
          'Job: every weekday at 08:00, scan Gmail for unread vendor invoices, extract the amount and due date, and draft a summary in Google Sheets. ' +
          'Runs for 30 days as a pilot; 15 minutes per day for one operator.\n\n' +
          'Tools: Gmail API (read-only), Google Sheets, local LLM via CLI. Cost: $0 on free tiers. ' +
          'Metrics: 95% of runs finish under 60 seconds; 0 emails sent without approval; 10 drafts approved per week.\n\n' +
          'Week 1: run offline fixtures. Week 2: start the read-only pilot. Day 30: review metrics and publish the result.\n\n' +
          'Approval gate: before sending any email or marking anything paid, post an Approval Packet with APPROVE / REVISE / BLOCK and wait for a human yes. ' +
          'Tests: 12 offline fixtures (exit codes 0 pass, 1 actionable, 2 error), retry cap 2 per run. ' +
          'Stop rule: disable after 2 wrong classifications or 3 consecutive errors. Kill switch is a single local flag.\n\n' +
          'Risk: read-only scope, no card details stored, PII redaction in logs, audit log kept 30 days, fallback to manual triage. ' +
          'Legal and privacy: no data leaves the local machine. Competitors: Zapier and Make automations; moat: approval gate and offline tests. ' +
          'Evidence: 2 pilot users tested 3 fixtures each and asked to keep it.',
      ko: '봇 명세 — 승인 게이트가 붙은 인보이스 분류 봇\n\n' +
          '직무: 매주 평일 08:00에 Gmail에서 읽지 않은 거래처 인보이스를 찾아 금액과 결제일을 추출하고 Google Sheets에 요약 초안을 만든다. ' +
          '30일 동안 파일럿 운영, 운영자 1명이 하루 15분.\n\n' +
          '도구: Gmail API(읽기 전용), Google Sheets, CLI 로컬 LLM. 비용: 무료 티어에서 $0. ' +
          '지표: 실행의 95%가 60초 이내 완료, 승인 없는 이메일 발송 0건, 주당 승인된 초안 10건.\n\n' +
          '1주차: 오프라인 테스트 실행. 2주차: 읽기 전용 파일럿 시작. 30일차: 지표 검토 후 결과 공개.\n\n' +
          '승인 게이트: 이메일을 보내거나 결제 완료로 표시하기 전에 APPROVE / REVISE / BLOCK 승인 패킷을 띄우고 사람의 "네"를 기다린다. ' +
          '테스트: 오프라인 픽스처 12건(종료 코드 0 통과, 1 조치 필요, 2 오류), 실행당 재시도 상한 2회. ' +
          '중지 규칙: 오분류 2건 또는 연속 오류 3건이면 비활성화. 킬 스위치는 로컬 플래그 하나.\n\n' +
          '리스크: 읽기 전용 권한, 카드 정보 저장 없음, 로그 개인정보 마스킹, 감사 로그 30일 보관, 폴백은 수동 분류. ' +
          '법률·개인정보: 데이터가 로컬 기기를 벗어나지 않음. 경쟁: Zapier·Make 자동화; 해자: 승인 게이트와 오프라인 테스트. ' +
          '증거: 파일럿 사용자 2명이 각각 픽스처 3건을 테스트하고 계속 쓰겠다고 요청.'
    }
  };

  var RX = {
    currency: /(?:\$|₩|€|£)\s?\d[\d,.]*(?:k|m)?|\b\d[\d,.]*\s?(?:원|달러|불|USD|KRW|dollars?)/gi,
    percent: /\b\d+(?:\.\d+)?\s?%|\d+(?:\.\d+)?\s*퍼센트/g,
    number: /\d[\d,.]*/g,
    duration: /\b\d+(?:\.\d+)?\s*[- ]?\s*(?:day|days|week|weeks|month|months|hour|hours|hrs?|min|mins|minutes?|year|years)\b|\b\d+\s*working\s+days?\b|\d+\s*(?:일|주|개월|달|시간|분|년)(?:\s*(?:안|간|동안))?/gi,
    moneyTerm: /\b(?:price|pricing|priced|revenue|margin|gross|net|cogs|cost|costs|fee|fees|CAC|LTV|ARPU|subscription|refund|refunds|payout|budget|spend|sale|sales)\b|가격|매출|수익|마진|원가|비용|수수료|환불|예산|지출|판매/gi,
    unitCost: /\b(?:cogs|gross margin|contribution margin|margin|net margin|net per|net after|net take-?home|cac|ltv|arpu|unit cost|unit economics|per sale|per customer|variable cost)\b|원가|마진|순수익|고객획득비용|단위\s*경제/gi,
    conversion: /\b(?:conversion|convert|churn|retention|funnel|click-?through|CTR|take rate|attach rate)\b|전환|이탈|유지|퍼널/gi,
    customer: /\b(?:customer|customers|buyer|buyers|client|clients|segment|segments|persona|audience|ICP|user|users|B2B|B2C|small businesses?|freelancers?|founders?|students?|marketers?|developers?|owners?|applicants?|operators?|managers?)\b|고객|구매자|사용자|타깃|세그먼트|페르소나|창업자|학생|신청자|운영자|대상/gi,
    pain: /\b(?:problem|problems|pain|pain point|bottleneck|waste|wastes|wasting|costs? (?:them|us|me)|spend(?:s|ing)?\s+(?:hours|days|weeks)|hours? (?:a|per) (?:week|day)|risk of|fails?|failure|broken|manual|tedious|slow)\b|문제|불편|병목|낭비|어렵|실패|수작업|번거|느리|쏟|힘들|비효율|수동/gi,
    demandEvidence: /(?:\d[\d,.]*\+?)\s*(?:paying|paid|active|beta|pilot|interviewed|interviews?|calls?|waitlist|sign-?ups?|signups?|subscribers?|surveys?|respondents?|customers?|users?|clients?|downloads?|pre-?orders?|LOIs?)\b|\b(?:paying|paid|active|beta|pilot)\s+(?:customers?|users?|clients?|members?|owners?)\b|\b(?:interviews?|calls?|surveys?)\s+(?:with\s+)?\d[\d,.]*|\b\d[\d,.]*\+?\s*(?:signed\s+)?LOIs?\b|(?:고객|인터뷰|통화|대기|가입|설문|사용자|다운로드|파일럿|베타|유료)\s*\d+\s*(?:명|건|개)|(?:파일럿|베타|유료|활성)\s*(?:사용자|고객|회원)/gi,
    paying: /\b(?:paying|paid)\s+(?:customer|user|client|member)s?\b|\bsigned\s+LOIs?\b|\bletters?\s+of\s+intent\b|\bpre-?orders?(?:ed)?\b|\bprepay(?:ment|ed)?\b|\bdeposit\s+(?:received|paid)\b|\bfirst\s+(?:paying\s+)?customer\b|\b(?:1|one|two|2|three|3|four|4|five|5)\s+(?:paying|paid)\s+(?:sale|sales)\b|유료\s*고객|첫\s*고객|계약서|선금|예약금|사전\s*결제|사전\s*주문|판매\s*1건|구매\s*1건/gi,
    timelinePlan: /\b(?:week|day|month)\s*\d+\b|\bD\+\d+\b|\b(?:phase|step|stage|sprint)\s*\d|\bday\s*1\b|\bweek\s*1\b|주차|단계|일차|D\+\d+/gi,
    resource: /\b(?:hours?|hrs?|min(?:ute)?s?|per day|a day|per week|a week|team|founder|budget|staff|contractor|tool|tools|free tier|solo|operator)\b|시간|인력|팀|예산|도구|무료\s*티어|운영자/gi,
    milestone: /\b(?:milestone|deadline|by\s+(?:day|week|month|\d)|deliverable|launch|ship|complete|finish|phase\s*\d|step\s*\d|publish(?:ed)?|release)\b|마일스톤|마감|출시|완료|단계|공개/gi,
    risk: /\b(?:risk|risks|downside|worst[ -]case|failure mode|exposure|reversible|fallback|contingency|buffer|cap(?:ped)?\s+at|at most)\b|리스크|위험|하방|최악|대비|한도|상한|복구|폴백/gi,
    legal: /\b(?:legal|tax|laws?|regulat(?:ion|ory)|compliance|privacy|GDPR|PII|terms|liability|refund policy|disclaimer|consent)\b|법률|법규|규제|세무|세금|개인정보|약관|환불|면책|동의/gi,
    competition: /\b(?:competitor|competitors|competition|substitute|substitutes|alternative|alternatives|moat|defensib(?:le|ility)|differentiat\w*|advantage|vs\.?)\b|경쟁|대체재|대안|차별화|해자|우위/gi,
    metrics: /\b(?:metric|metrics|KPI|KPIs|target|targets|threshold|thresholds|goal|funnel|rate|conversion|benchmark|success criteria|success metric)\b|지표|목표|임계값|기준|퍼널|전환율|최소|최대/gi,
    stopRule: /\b(?:stop rule|stop-?loss|kill criterion|kill criteria|kill threshold|pass threshold|abort|cut losses|shut down if|stop if|pause if|disable after|decision gate|kill switch|exit criterion)\b|중단\s*기준|손절|중지\s*기준|통과\s*기준|철회\s*기준|게이트|작동\s*중지|킬\s*스위치/gi,
    test: /\b(?:test|tests|testing|tested|experiment|experiments|pilot|validate|validation|trial|prototype|fixtures?|rehearsal|mock)\b|테스트|실험|검증|파일럿|시범|프로토타입|픽스처/gi,
    hype: /\b(?:promising|revolutionary|game-?changing|disrupt\w*|10x|viral|guaranteed|everyone|everybody|millions of|huge market|unlimited|effortless|passive income|no[- ]brainer|skyrocket|explode)\b|유망|혁신|대박|바이럴|보장|누구나|수백만|무한|손쉽게/gi,
    assumption: /\b(?:assume|assumes|assuming|assumption|assumptions|estimate|estimated|project|projected|expect|expected|should reach|conservative)\b|가정|추정|예상/g,
    source: /(?:source|sources|according to|cited|verified|benchmark from|documentation|https?:\/\/|gumroad\.com\/help|[a-z0-9-]+\.(?:com|org|io|gov)\/)|출처|근거|문서|확인\s*\d|기준\s*:|https?:\/\//gi,
    formula: /(?:\d[\d,.]*\s*[×x*\/]\s*\d[\d,.]*|=|→|per\s+(?:sale|month|customer|user)|\/\s*(?:mo|month|sale|user))/gi,
    channels: /(\d+)\s*(?:channels?|개\s*채널|채널\s*\d*\s*개)/gi,
    days: /(\d+)\s*(?:[- ]?days?|일)/gi,
    conversionRate: /(\d+(?:\.\d+)?)\s*%\s*(?:paid\s+)?(?:conversion|paid|purchase|전환|유료)|(?:conversion|전환)[^.\n]{0,24}?(\d+(?:\.\d+)?)\s*%/gi
  };

  function clamp(n, lo, hi) {
    if (typeof lo !== 'number') lo = 0;
    if (typeof hi !== 'number') hi = 100;
    return Math.max(lo, Math.min(hi, n));
  }

  function countMatches(text, rx) {
    var flags = rx.flags.indexOf('g') >= 0 ? rx.flags : rx.flags + 'g';
    var re = new RegExp(rx.source, flags);
    var m = text.match(re);
    return m ? m.length : 0;
  }

  function maxRegexNumber(text, rx) {
    var flags = rx.flags.indexOf('g') >= 0 ? rx.flags : rx.flags + 'g';
    var re = new RegExp(rx.source, flags);
    var mm, max = 0;
    while ((mm = re.exec(text)) !== null) {
      var val = parseFloat(mm[1] || mm[2] || 0);
      if (val > max) max = val;
      if (re.lastIndex === mm.index) re.lastIndex++;
    }
    return max;
  }

  function maxDurationDays(text) {
    var max = 0;
    var re = /(\d+(?:\.\d+)?)\s*[- ]?\s*(days?(?![a-z])|일|weeks?(?![a-z])|주|months?(?![a-z])|개월|달)/gi;
    var mm;
    while ((mm = re.exec(text)) !== null) {
      var n = parseFloat(mm[1]);
      var unit = mm[2].toLowerCase();
      var mult = 1;
      if (unit.indexOf('week') === 0 || unit === '주') mult = 7;
      else if (unit.indexOf('month') === 0 || unit === '개월' || unit === '달') mult = 30;
      if (n * mult > max) max = n * mult;
      if (re.lastIndex === mm.index) re.lastIndex++;
    }
    return max;
  }

  function scan(text) {
    var t = text || '';
    var m = {};
    Object.keys(RX).forEach(function (k) { m[k] = countMatches(t, RX[k]); });
    var rate = maxRegexNumber(t, RX.conversionRate);
    var channels = maxRegexNumber(t, RX.channels);
    var durationDays = maxDurationDays(t);
    var words = t.trim() ? t.trim().split(/\s+/).length : 0;

    var flags = {
      hasPaying: m.paying > 0,
      econComputable: m.currency >= 2 && m.unitCost >= 1 && (m.formula >= 1 || m.moneyTerm >= 4),
      stopRuleFixed: m.stopRule >= 1 && m.number >= 2,
      hasCustomer: m.customer >= 1,
      hasNumbers: m.number >= 1
    };

    return {
      text: t,
      wordCount: words,
      charCount: t.length,
      metrics: m,
      flags: flags,
      rate: rate,
      channels: channels,
      durationDays: durationDays
    };
  }

  function autoScores(s) {
    var m = s.metrics;
    var f = s.flags;
    var sc = {};

    // 1. Demand evidence & customer definition (25)
    var demand = 8;
    if (m.customer >= 1) demand += 10;
    if (m.customer >= 3) demand += 6;
    if (m.pain >= 1) demand += 8;
    if (m.pain >= 2) demand += 4;
    demand += Math.min(m.demandEvidence, 3) * 5;
    if (f.hasPaying) demand += 22;
    if (m.source >= 1) demand += 4;
    if (!f.hasPaying && m.demandEvidence === 0) demand = Math.min(demand, 30);
    sc.demand = clamp(Math.round(demand));

    // 2. Unit economics & revenue model (20)
    var econ = 10;
    if (m.currency >= 1) econ += 16;
    if (m.moneyTerm >= 1) econ += 8;
    if (m.moneyTerm >= 4) econ += 12;
    if (m.conversion >= 1) econ += 8;
    if (m.formula >= 1) econ += 10;
    if (m.unitCost >= 1 && m.currency >= 2) econ += 14;
    if (m.source >= 1) econ += 6;
    if (s.rate > 3 && m.source === 0 && !f.hasPaying) econ -= 12;
    if (m.assumption >= 1 && m.source === 0) econ -= 12;
    if (m.currency === 0) econ = Math.min(econ, 25);
    sc.economics = clamp(Math.round(econ));

    // 3. Execution feasibility & operations (20)
    var exec = 12;
    if (m.duration >= 1) exec += 14;
    if (m.timelinePlan >= 1) exec += 10;
    if (m.resource >= 1) exec += 10;
    if (m.resource >= 3) exec += 8;
    if (m.milestone >= 1) exec += 12;
    if (m.duration >= 1 && m.resource >= 1 && (m.milestone >= 1 || m.timelinePlan >= 1)) exec += 10;
    var mismatch = false;
    if (s.channels >= 4 && s.durationDays > 0 && s.durationDays <= 14) {
      mismatch = true;
      exec = Math.min(exec, 20);
    } else if (s.channels >= 5 && s.durationDays > 0 && s.durationDays <= 21) {
      mismatch = true;
      exec = Math.min(exec, 30);
    }
    sc.execution = clamp(Math.round(exec));

    // 4. Moat, risk & legal downside (15)
    var risk = 10;
    if (m.risk >= 1) risk += 20;
    if (m.risk >= 2) risk += 8;
    if (m.legal >= 1) risk += 22;
    if (m.competition >= 1) risk += 20;
    if (m.competition >= 2) risk += 8;
    if (m.source >= 1) risk += 6;
    sc.risk = clamp(Math.round(risk));

    // 5. Validation metrics & kill criteria (20)
    var val = 8;
    if (m.metrics >= 1) val += 16;
    if (m.metrics >= 3) val += 8;
    if (f.stopRuleFixed) val += 26;
    if (m.test >= 1) val += 16;
    if (m.test >= 2) val += 8;
    if (m.source >= 1) val += 6;
    if (m.assumption >= 1) val += 4;
    val -= Math.min(m.hype * 4, 12);
    if (m.number === 0) val = Math.min(val, 20);
    if (m.hype >= 2 && m.number < 2) val = Math.min(val, 30);
    sc.validation = clamp(Math.round(val));

    return { scores: sc, mismatch: mismatch };
  }

  /* ---------- Bilingual copy ---------- */

  var I18N = {
    en: {
      htmlLang: 'en',
      pageTitle: 'Interactive 100-Point Go / Pivot / Kill Evaluator — Graper Labs Orchestra',
      brand: 'Graper Labs Orchestra',
      backLink: '← Main site',
      navLite: 'Free Lite',
      navKits: 'Kits',
      langButton: '한국어',
      eyebrow: 'Interactive tool · runs entirely in your browser',
      h1a: 'Score any plan out of 100.',
      h1b: 'Get GO, PIVOT, or KILL — with the reasons.',
      lede: 'Paste a business plan, an idea summary, or a bot / agent workflow spec. The evaluator scans it for evidence numbers, customer definition, revenue model, downside, and kill criteria, scores five weighted axes out of 100 with hard caps, and returns a verdict, a weakness report, a tailored deep-dive prompt, and a Markdown report.',
      chip1: 'No API key',
      chip2: 'No email, no account',
      chip3: 'No server — nothing is uploaded',
      chip4: 'Deterministic JS heuristics',
      step1: '1 · Paste the plan or workflow spec',
      placeholder: 'Paste a business plan, pitch summary, grant application, or bot/agent workflow spec here. Or load one of the fictional samples below.',
      sampleLabel: 'Load a fictional sample:',
      sample1: '14-day, 6-channel launch',
      sample2: 'Rebuilt 28-day validation plan',
      sample3: 'Approval-gated invoice bot',
      runBtn: 'Run evaluation',
      clearBtn: 'Clear',
      privacyLine: 'Your text stays in this tab. Nothing is uploaded, tracked, or saved.',
      count: function (w, c) { return w + ' words · ' + c + ' characters'; },
      scanTitle: 'Live heuristic scan',
      scanSub: 'Signals found in the text right now. These drive the automatic scores.',
      scanLabels: {
        numbers: 'Numbers',
        currency: 'Money figures',
        percents: 'Percentages',
        duration: 'Timelines',
        customer: 'Customer definition',
        pain: 'Pain / problem',
        demandEvidence: 'Demand evidence',
        paying: 'Paying customer / LOI / prepay',
        moneyTerm: 'Revenue & cost terms',
        unitCost: 'Unit economics breakdown',
        conversion: 'Conversion / funnel',
        risk: 'Risk / downside',
        legal: 'Legal / tax / privacy',
        competition: 'Competition / moat',
        metrics: 'Metrics & targets',
        stopRule: 'Stop / kill rule',
        test: 'Validation test',
        source: 'Cited sources',
        hype: 'Hype language'
      },
      present: 'found',
      absent: 'missing',
      warn: 'weak',
      step2: '2 · Adjust the 5-axis rubric',
      rubricSub: 'Auto scores come from the scan. Drag a slider to override any axis; the total and verdict update live.',
      axisNames: {
        demand: 'Demand evidence & customer',
        economics: 'Unit economics & revenue model',
        execution: 'Execution feasibility & operations',
        risk: 'Moat, risk & legal downside',
        validation: 'Validation metrics & kill criteria'
      },
      axisHints: {
        demand: 'Paying customer, LOI, interviews, waitlist, named segment and pain.',
        economics: 'Price, fees, COGS, margin, CAC, conversion — rebuilt from raw numbers.',
        execution: 'Timeline, channels, capacity, milestones — does the calendar fit?',
        risk: 'Competitors, substitutes, legal/tax, worst-case cap and fallback.',
        validation: 'Numeric success metric, pass/kill thresholds, cheapest test.'
      },
      autoTag: 'auto',
      adjustedTag: 'adjusted',
      capTag: function (n) { return 'capped at ' + n; },
      checksTitle: 'Evidence gates (auto-detected — override if wrong)',
      check1: 'A paying customer, signed LOI, prepayment, or pre-order exists',
      check2: 'Unit economics can be computed from the numbers given',
      check3: 'Numeric stop / kill thresholds are stated',
      resetAdjust: 'Reset adjustments',
      step3: 'Live verdict & outputs',
      empty: 'Paste text or load a sample to see the live verdict.',
      scoreOutOf: '/100',
      verdictNames: { GO: 'GO', PIVOT: 'PIVOT', KILL: 'KILL' },
      verdictLine: {
        GO: 'Clears the screen — verify the numbers before spending.',
        PIVOT: 'Fixable gaps — repair the decisive gate first.',
        KILL: 'Do not spend in this form — run the cheapest test first.'
      },
      weighted: 'Weighted breakdown',
      capsTitle: 'Hard caps applied',
      capDemand: 'Demand capped at 55: no paying customer, signed LOI, or prepayment confirmed.',
      capEcon: 'Unit economics capped at 35: not computable from the numbers given.',
      noCaps: 'No hard caps triggered.',
      findingsTitle: 'Findings & weakness report',
      noneFindings: 'No fatal or major findings from the heuristic scan. Still verify every number with a dated source.',
      fixLabel: 'Fix',
      testLabel: 'Cheapest test',
      strengthsTitle: 'What holds up',
      noStrengths: 'No strengths detected yet — add numbers, a named customer, and a stop rule.',
      meterLegend: '0 · KILL < 45 · PIVOT 45–69 · GO 70+ · 100',
      promptTitle: 'Tailored deep-dive prompt',
      promptNote: 'Paste this into Claude, ChatGPT, Gemini, or Cursor together with your full document.',
      copyBtn: 'Copy prompt',
      copiedBtn: 'Copied ✓',
      downloadBtn: 'Download .md report',
      methodTitle: 'How this scores',
      methodBody: 'Five weighted axes total 100 points: Demand 25, Unit economics 20, Execution 20, Risk/moat/legal 15, Validation 20. The heuristic scanner reads the text only — it never calls a server or a model. Hard caps follow the Adversarial Plan Re-Teamer rubric: no paying customer / LOI / prepayment → Demand ≤ 55; unit economics not computable → ≤ 35; total below 45 with at least one Fatal finding → KILL. This is a screening tool, not legal, tax, or investment advice. The full kit adds the frameworks, situation prompts, and worked reviews.',
      disclaimer: 'Runs 100% in your browser. No text leaves this page. Heuristic screening only — not legal, tax, or investment advice.',
      linkLite: 'Free Lite kits →',
      linkFull: 'Plan Review full kit on Gumroad →',
      linkStore: 'All six kits & bundles on Gumroad →',
      linkKits: 'Compare the six kits →',
      linkItch: 'itch.io — free tools ↗',
      linkPatreon: 'Patreon — free field notes ↗',
      ctaTitle: 'Want the full rubric behind this score?',
      ctaKit: 'Plan Review Full Kit — $14.99 →',
      ctaSuite: 'AI Audit Suite (all 3 kits) — $29.99 →',
      ctaFirst: '$9.99 with code FIRST (first 20 uses)',
      ctaAll: 'See all six kits →',
      severity: { fatal: 'FATAL', major: 'MAJOR', minor: 'MINOR' },
      tableAxis: 'Axis',
      tableWeight: 'Weight',
      tableScore: 'Score',
      tablePoints: 'Points',
      reportTitle: 'Graper Labs Orchestra — 100-Point Evaluator Report',
      reportGenerated: 'Generated',
      reportInput: 'Input length',
      reportVerdict: 'Verdict',
      reportDecisive: 'Decisive reason',
      reportSignals: 'Signal scan',
      reportFinding: 'Findings',
      reportPrompt: 'Tailored deep-dive prompt',
      reportMethod: 'Method & limits',
      decisiveKill: function (title) { return title + '. Fix that gate (and run its cheapest test) before committing another hour or dollar.'; },
      decisivePivot: function (title) { return title + '. Repair it, then re-score before the next spend.'; },
      decisiveGo: 'All five weighted axes clear the screen with no fatal finding. Verify every cited figure with a dated source before committing spend.',
      reportFooter: 'Generated locally in the browser by the Graper Labs Orchestra Interactive 100-Point Evaluator. Heuristic screening only — not legal, tax, or investment advice.'
    },
    ko: {
      htmlLang: 'ko',
      pageTitle: '인터랙티브 100점 Go / Pivot / Kill 평가기 — Graper Labs Orchestra',
      brand: 'Graper Labs Orchestra',
      backLink: '← 메인 사이트',
      navLite: '무료 Lite',
      navKits: '킷',
      langButton: 'English',
      eyebrow: '인터랙티브 도구 · 브라우저에서 전부 실행',
      h1a: '어떤 계획서든 100점으로 채점합니다.',
      h1b: 'GO, PIVOT, KILL — 이유까지 한 번에.',
      lede: '사업계획서, 아이디어 요약, 봇·에이전트 워크플로우 명세를 붙여 넣으세요. 평가기가 근거 수치·고객 정의·수익 모델·하방 대비·중단 기준을 스캔해 가중치 5축 100점으로 상한 규칙과 함께 채점하고, 판정·약점 리포트·맞춤형 심층 프롬프트·마크다운 리포트를 돌려줍니다.',
      chip1: 'API 키 없음',
      chip2: '이메일·계정 없음',
      chip3: '서버 없음 — 업로드 없음',
      chip4: '결정적 JS 휴리스틱',
      step1: '1 · 계획서 또는 워크플로우 명세 붙여넣기',
      placeholder: '사업계획서, 피치 요약, 지원사업 신청서, 봇·에이전트 워크플로우 명세를 붙여넣으세요. 아래 가상 샘플을 불러와도 됩니다.',
      sampleLabel: '가상 샘플 불러오기:',
      sample1: '14일·6채널 출시 계획',
      sample2: '재설계한 28일 검증 계획',
      sample3: '승인 게이트 인보이스 봇',
      runBtn: '평가 실행',
      clearBtn: '지우기',
      privacyLine: '입력한 글은 이 탭을 벗어나지 않습니다. 업로드·추적·저장을 하지 않습니다.',
      count: function (w, c) { return w + '단어 · ' + c + '자'; },
      scanTitle: '실시간 휴리스틱 스캔',
      scanSub: '지금 글에서 찾은 신호입니다. 이 값이 자동 점수를 만듭니다.',
      scanLabels: {
        numbers: '수치',
        currency: '금액·가격',
        percents: '비율(%)',
        duration: '기간',
        customer: '고객 정의',
        pain: '문제·불편',
        demandEvidence: '수요 증거',
        paying: '유료 고객·LOI·선결제',
        moneyTerm: '매출·비용 용어',
        unitCost: '단위 경제 분해',
        conversion: '전환·퍼널',
        risk: '리스크·하방',
        legal: '법률·세무·개인정보',
        competition: '경쟁·해자',
        metrics: '지표·목표',
        stopRule: '중단·킬 기준',
        test: '검증 테스트',
        source: '출처 인용',
        hype: '과장 표현'
      },
      present: '발견',
      absent: '없음',
      warn: '약함',
      step2: '2 · 5축 루브릭 보정',
      rubricSub: '자동 점수는 스캔 결과에서 나옵니다. 슬라이더로 축을 덮어쓰면 총점과 판정이 즉시 바뀝니다.',
      axisNames: {
        demand: '수요 증거·고객 정의',
        economics: '단위 경제·수익 모델',
        execution: '실행 가능성·운영',
        risk: '해자·리스크·법률 하방',
        validation: '검증 지표·킬 기준'
      },
      axisHints: {
        demand: '유료 고객, LOI, 인터뷰, 대기자, 구체적 세그먼트와 문제.',
        economics: '가격, 수수료, 원가, 마진, CAC, 전환율 — 원시 수치로 재계산 가능한가.',
        execution: '기간, 채널, 역량, 마일스톤 — 달력에 들어가는가.',
        risk: '경쟁·대체재, 법률·세무, 최악의 경우 상한과 폴백.',
        validation: '숫자로 된 성공 지표, 통과·중단 기준, 가장 싼 테스트.'
      },
      autoTag: '자동',
      adjustedTag: '조정됨',
      capTag: function (n) { return n + '점 상한'; },
      checksTitle: '증거 게이트 (자동 감지 — 틀리면 직접 바꾸세요)',
      check1: '유료 고객, 서명된 LOI, 선결제 또는 사전 주문이 있다',
      check2: '주어진 수치만으로 단위 경제를 계산할 수 있다',
      check3: '숫자로 된 중단·킬 기준이 적혀 있다',
      resetAdjust: '보정 초기화',
      step3: '실시간 판정과 산출물',
      empty: '텍스트를 붙여넣거나 샘플을 불러오면 실시간 판정이 나옵니다.',
      scoreOutOf: '/100',
      verdictNames: { GO: 'GO', PIVOT: 'PIVOT', KILL: 'KILL' },
      verdictLine: {
        GO: '기준을 통과했습니다 — 지출 전에 수치부터 검증하세요.',
        PIVOT: '고칠 수 있는 결함이 있습니다 — 결정적인 게이트부터 고치세요.',
        KILL: '이 형태로는 지출하지 마세요 — 가장 싼 테스트부터 실행하세요.'
      },
      weighted: '가중치 점수 분해',
      capsTitle: '적용된 상한 규칙',
      capDemand: '수요 55점 상한: 유료 고객·서명된 LOI·선결제가 확인되지 않음.',
      capEcon: '단위 경제 35점 상한: 주어진 수치로 계산할 수 없음.',
      noCaps: '발동한 상한 규칙 없음.',
      findingsTitle: '발견 사항·약점 리포트',
      noneFindings: '휴리스틱 스캔에서 치명·중대 발견이 없습니다. 그래도 모든 수치는 날짜가 있는 출처로 확인하세요.',
      fixLabel: '해결',
      testLabel: '가장 싼 테스트',
      strengthsTitle: '버티는 부분',
      noStrengths: '아직 감지된 강점이 없습니다 — 수치, 명시된 고객, 중단 기준을 추가하세요.',
      meterLegend: '0 · KILL 45 미만 · PIVOT 45~69 · GO 70 이상 · 100',
      promptTitle: '맞춤형 심층 프롬프트',
      promptNote: '전체 문서와 함께 Claude, ChatGPT, Gemini, Cursor에 붙여넣으세요.',
      copyBtn: '프롬프트 복사',
      copiedBtn: '복사됨 ✓',
      downloadBtn: '.md 리포트 다운로드',
      methodTitle: '채점 방식',
      methodBody: '가중치 5축 합계 100점: 수요 25, 단위 경제 20, 실행 20, 리스크·해자·법률 15, 검증 20. 휴리스틱 스캐너는 글만 읽으며 서버나 모델을 호출하지 않습니다. 상한 규칙은 Adversarial Plan Re-Teamer 루브릭을 따릅니다: 유료 고객·LOI·선결제 없음 → 수요 55점 이하; 단위 경제 계산 불가 → 35점 이하; 치명 발견 1건 이상과 총점 45점 미만 → KILL. 이 도구는 선별 도구이며 법률·세무·투자 자문이 아닙니다. 전체 킷은 프레임워크, 상황별 프롬프트, 적용 사례를 더합니다.',
      disclaimer: '브라우저에서 100% 실행됩니다. 글은 페이지를 벗어나지 않습니다. 휴리스틱 선별일 뿐 법률·세무·투자 자문이 아닙니다.',
      linkLite: '무료 Lite 킷 →',
      linkFull: 'Plan Review 전체판 (Gumroad) →',
      linkStore: 'Gumroad 전체 6종·번들 →',
      linkKits: '6종 킷 비교 →',
      linkItch: 'itch.io — 무료 도구 ↗',
      linkPatreon: 'Patreon — 무료 필드 노트 ↗',
      ctaTitle: '이 점수의 전체 루브릭이 궁금하다면',
      ctaKit: 'Plan Review 전체판 — $14.99 →',
      ctaSuite: 'AI Audit Suite(3종 묶음) — $29.99 →',
      ctaFirst: '코드 FIRST 적용 시 $9.99 (선착순 20명)',
      ctaAll: '6종 킷 전체 보기 →',
      severity: { fatal: '치명', major: '중대', minor: '경미' },
      tableAxis: '항목',
      tableWeight: '배점',
      tableScore: '점수',
      tablePoints: '환산',
      reportTitle: 'Graper Labs Orchestra — 100점 평가 리포트',
      reportGenerated: '생성 시각',
      reportInput: '입력 길이',
      reportVerdict: '판정',
      reportDecisive: '결정적 이유',
      reportSignals: '신호 스캔',
      reportFinding: '발견 사항',
      reportPrompt: '맞춤형 심층 프롬프트',
      reportMethod: '방법과 한계',
      decisiveKill: function (title) { return title + '. 다음 한 시간이나 1달러를 쓰기 전에 이 게이트를 고치고 가장 싼 테스트를 실행하세요.'; },
      decisivePivot: function (title) { return title + '. 먼저 고친 뒤 다시 채점하고 다음 지출을 결정하세요.'; },
      decisiveGo: '가중치 5축 모두가 치명 발견 없이 기준을 통과했습니다. 지출 전에 모든 인용 수치를 날짜가 있는 출처로 확인하세요.',
      reportFooter: 'Graper Labs Orchestra 인터랙티브 100점 평가기가 브라우저에서 로컬 생성. 휴리스틱 선별이며 법률·세무·투자 자문이 아닙니다.'
    }
  };

  /* ---------- Findings (localized factories) ---------- */

  var FINDING_DEFS = {
    'demand.noCustomer': {
      severity: 'fatal',
      en: {
        title: 'Target customer is not defined',
        body: 'No customer, buyer, or segment is named, so demand cannot be evaluated.',
        fix: 'Name one segment, its trigger, and its budget — e.g. "solo founders with a draft plan and no $500 review budget".',
        test: 'Send 5 target customers one sentence describing the offer. Count how many reply "yes" to buying at your price.'
      },
      ko: {
        title: '타깃 고객이 정의되지 않음',
        body: '고객·구매자·세그먼트가 나오지 않아 수요를 평가할 수 없습니다.',
        fix: '"계획서 초안은 있지만 50만 원대 검토 예산이 없는 1인 창업자"처럼 세그먼트 하나, 계기, 예산을 적으세요.',
        test: '타깃 고객 5명에게 제안을 한 문장으로 보내고, 제시 가격에 "산다"고 답하는 수를 세세요.'
      }
    },
    'demand.noEvidence': {
      severity: 'fatal',
      en: {
        title: 'No demand evidence: demand is asserted, not counted',
        body: 'No paying customer, signed LOI, prepayment, interview count, waitlist, or signup number appears in the text.',
        fix: 'Replace adjectives with counts: "3 of 5 owners said they must fix this", "1 paying customer", "2 signed LOIs". Tag every count [F] from the document or [V] with a source.',
        test: 'Offer a paid pre-order to 10 named target customers this week. Kill or rework the offer if fewer than 1 pays.'
      },
      ko: {
        title: '수요 증거 없음: 수요가 주장만 되고 셈해지지 않음',
        body: '유료 고객, 서명된 LOI, 선결제, 인터뷰 수, 대기자, 가입 수가 본문에 없습니다.',
        fix: '형용사를 숫자로 바꾸세요: "소유자 5명 중 3명이 고쳐야 한다고 답함", "유료 고객 1명", "서명된 LOI 2건". 각 숫자는 문서값 [F] 또는 출처 있는 확인값 [V]로 표시하세요.',
        test: '이번 주에 타깃 고객 10명에게 유료 사전 주문을 제안하세요. 1명 미만이 결제하면 제안을 중단하거나 다시 짜세요.'
      }
    },
    'demand.noPain': {
      severity: 'minor',
      en: {
        title: 'The problem or pain is not stated',
        body: 'The text describes the offer but not what it costs the customer today (time, money, risk, or failure).',
        fix: 'Add one sentence: who feels the pain, how often, and what it costs them in hours or money.',
        test: 'Ask 5 target customers what they do today instead and what that costs them. Record their exact words.'
      },
      ko: {
        title: '문제·불편이 적혀 있지 않음',
        body: '제안은 있지만 고객이 지금 무엇을 잃고 있는지(시간·돈·위험·실패)가 없습니다.',
        fix: '누가, 얼마나 자주, 시간·돈으로 얼마나 손해를 보는지 한 문장으로 적으세요.',
        test: '타깃 고객 5명에게 "지금 대신 무엇을 하고, 그게 무엇을 잃게 하는가"를 물어 원문 그대로 적으세요.'
      }
    },
    'econ.noNumbers': {
      severity: 'fatal',
      en: {
        title: 'No prices or costs: unit economics cannot be evaluated',
        body: 'No currency figure appears in the text, so there is nothing to rebuild into a margin.',
        fix: 'List the price, variable cost, platform/payment fees, refund rate, and founder time per sale. Show the arithmetic.',
        test: 'Write the per-unit math for one sale: price − fees − variable cost − refund allowance = net. If any input is unknown, mark it [X].'
      },
      ko: {
        title: '가격·원가 없음: 단위 경제를 평가할 수 없음',
        body: '금액이 본문에 없어 마진으로 다시 계산할 수치가 없습니다.',
        fix: '가격, 변동비, 플랫폼·결제 수수료, 환불률, 판매당 창업자 시간을 적고 산수를 그대로 보여주세요.',
        test: '판매 1건의 산수를 쓰세요: 가격 − 수수료 − 변동비 − 환불 충당 = 순수령. 모르는 입력은 [X]로 표시하세요.'
      }
    },
    'econ.notComputable': {
      severity: 'major',
      en: {
        title: 'Unit economics are not computable from the text (hard cap: 35)',
        body: 'The text lacks a per-unit breakdown (price, fees, COGS or margin, and arithmetic). The rubric caps this axis at 35 instead of estimating.',
        fix: 'Add one worked example: one paying customer, the price, each fee, variable cost, refund allowance, and the net figure.',
        test: 'Rebuild the net on one real or prospective sale and cite the fee schedule with a date (e.g. gumroad.com/help/article/66).'
      },
      ko: {
        title: '본문 수치만으로 단위 경제를 계산할 수 없음 (상한 35)',
        body: '가격·수수료·원가·마진과 산수가 없습니다. 루브릭은 추정 대신 이 축을 35점으로 제한합니다.',
        fix: '실제 또는 예상 판매 1건의 예시를 넣으세요: 가격, 각 수수료, 변동비, 환불 충당, 순수령.',
        test: '실제·예상 판매 1건의 순수령을 다시 계산하고 수수료 표를 날짜와 함께 인용하세요(예: gumroad.com/help/article/66).'
      }
    },
    'econ.conversionHigh': {
      severity: 'major',
      en: {
        title: function (p) { return 'Conversion assumed at ' + p.rate + '% with no source'; },
        body: 'That is above the commonly cited 1–3% for a product with no reviews or audience, and no verified source is cited. It is an assumption [A], not a measurement.',
        fix: 'Model 1–3% and tag it [A] with the basis, or cite a verified benchmark with a date. Show what the plan looks like at the low end.',
        test: 'Run the funnel at 1% and check whether the plan still reaches its goal; if not, the goal depends on the assumption.'
      },
      ko: {
        title: function (p) { return '전환율 ' + p.rate + '%를 출처 없이 가정함'; },
        body: '리뷰·오디언스가 없는 제품의 통상 인용치 1~3%를 웃돌고 확인된 출처도 없습니다. 측정값이 아니라 가정 [A]입니다.',
        fix: '1~3%로 모델링하고 근거와 함께 [A]로 표시하거나, 날짜가 있는 확인된 벤치마크를 인용하세요. 낮은 쪽 수치로도 계획이 보이게 하세요.',
        test: '퍼널을 1%로 돌려 목표에 닿는지 확인하세요. 닿지 않으면 그 목표는 가정에 기대고 있습니다.'
      }
    },
    'econ.assumptionUnsourced': {
      severity: 'minor',
      en: {
        title: 'Numbers are assumptions without a source or basis',
        body: 'The text uses assumption or estimate language but cites no source and no basis for the figures.',
        fix: 'Tag each figure [F] from the document, [V] verified with source and date, [A] assumption with basis, or [X] missing.',
        test: 'Open the primary page for the two numbers the plan rests on most and write the URL and check date next to them.'
      },
      ko: {
        title: '수치가 출처·근거 없는 가정임',
        body: '가정·추정 표현을 쓰지만 수치의 출처나 근거가 없습니다.',
        fix: '각 수치를 문서값 [F], 출처·날짜가 있는 확인값 [V], 근거 있는 가정 [A], 누락 [X]으로 표시하세요.',
        test: '계획이 가장 기대는 수치 두 개의 원문 페이지를 열어 URL과 확인 날짜를 옆에 적으세요.'
      }
    },
    'exec.mismatch': {
      severity: 'fatal',
      en: {
        title: function (p) { return 'The calendar does not fit: ' + p.channels + ' channels inside ' + p.days + ' days'; },
        body: 'Account creation, warm-up, and posting rules (karma gates, weekly threads, one-post limits) make this schedule arithmetically impossible. Fatal on arithmetic, not vibes.',
        fix: 'Separate account creation from posting: open accounts on day 1, run 2 channels at a time over 4 weeks, and post only after each platform gate is met.',
        test: 'List each channel\'s posting gate and the date the account qualifies. If any gate lands after the deadline, the channel is not in this plan.'
      },
      ko: {
        title: function (p) { return '일정이 성립하지 않음: ' + p.days + '일 안에 채널 ' + p.channels + '개'; },
        body: '계정 생성·워밍업·게시 규칙(카르마 게이트, 주간 스레드, 게시 횟수 제한) 때문에 이 일정은 산수상 불가능합니다. 감이 아니라 산수로 치명적입니다.',
        fix: '계정 생성과 게시를 분리하세요: 1일차에 계정을 만들고, 4주 동안 한 번에 2개 채널만 운영하며, 각 플랫폼 게이트를 통과한 뒤에만 게시합니다.',
        test: '채널별 게시 게이트와 계정이 자격을 갖추는 날짜를 적으세요. 마감 뒤에 걸리는 게이트가 있으면 그 채널은 이 계획에 없는 것입니다.'
      }
    },
    'exec.noTimeline': {
      severity: 'major',
      en: {
        title: 'No timeline or milestones',
        body: 'No days, weeks, phases, or deadlines appear, so capacity cannot be checked against a calendar.',
        fix: 'Add a week-by-week plan with one deliverable per week and the hours available each week.',
        test: 'Put the plan on a 4-week calendar and mark the first date each deliverable can realistically exist.'
      },
      ko: {
        title: '기간·마일스톤 없음',
        body: '일·주·단계·마감이 없어 일정과 역량을 대조할 수 없습니다.',
        fix: '주차별 계획, 주당 산출물 1개, 매주 가용 시간을 적으세요.',
        test: '계획을 4주 달력에 올리고 각 산출물이 현실적으로 존재할 수 있는 첫 날짜를 표시하세요.'
      }
    },
    'exec.noCapacity': {
      severity: 'major',
      en: {
        title: 'No capacity estimate',
        body: 'The text does not say how many hours per week or how many people will run this.',
        fix: 'State hours per week per person and total people. Compare that with the number of channels and deliverables.',
        test: 'Log your real available hours for one week; if the plan needs more, cut channels until it fits.'
      },
      ko: {
        title: '역량 추정 없음',
        body: '누가 주당 몇 시간을 쓰는지 적혀 있지 않습니다.',
        fix: '사람별 주당 시간과 총 인원을 적으세요. 채널·산출물 수와 비교하세요.',
        test: '한 주 동안 실제 가용 시간을 기록하세요. 계획이 더 필요하면 들어갈 때까지 채널을 줄이세요.'
      }
    },
    'exec.noMilestone': {
      severity: 'minor',
      en: {
        title: 'No milestones or deliverables',
        body: 'Nothing in the text says what must exist by when.',
        fix: 'Add 3–4 dated deliverables, each something a stranger could check.',
        test: 'Write the first checkable deliverable and the date it is due.'
      },
      ko: {
        title: '마일스톤·산출물 없음',
        body: '언제까지 무엇이 있어야 하는지가 없습니다.',
        fix: '남이 확인할 수 있는 산출물 3~4개와 날짜를 적으세요.',
        test: '첫 번째 확인 가능한 산출물과 마감일을 한 줄로 쓰세요.'
      }
    },
    'risk.noLegal': {
      severity: 'major',
      en: {
        title: 'Legal, tax, or privacy exposure is not addressed',
        body: 'No line covers legal, tax, regulatory, privacy, refund, or consent exposure.',
        fix: 'Add one line each for licensing/permission, tax handling, privacy/data, and refund/consent terms — or mark each [X] as unchecked.',
        test: 'List every law, platform rule, or tax rule that touches the plan and write where each was checked.'
      },
      ko: {
        title: '법률·세무·개인정보 노출 미확인',
        body: '법률, 세무, 규제, 개인정보, 환불, 동의 노출을 다룬 줄이 없습니다.',
        fix: '인허가·겸업, 세무 처리, 개인정보, 환불·동의 조건을 각각 한 줄로 적거나 [X] 미확인으로 표시하세요.',
        test: '계획에 닿는 법령·플랫폼 규칙·세무 규칙을 나열하고 각각 어디서 확인했는지 적으세요.'
      }
    },
    'risk.noDownside': {
      severity: 'major',
      en: {
        title: 'No downside or worst-case cap',
        body: 'The text does not say what happens if the plan fails, what the maximum loss is, or whether it is reversible.',
        fix: 'State the cash cap, time cap, and fallback: "spend at most $X and Y hours; if gates fail, return to Z".',
        test: 'Write the worst realistic outcome in dollars and hours. If it is not reversible, cap it smaller before starting.'
      },
      ko: {
        title: '하방·최악의 경우 상한 없음',
        body: '계획이 실패하면 어떻게 되는지, 최대 손실이 얼마인지, 되돌릴 수 있는지 없습니다.',
        fix: '현금 상한, 시간 상한, 폴백을 적으세요: "최대 $X와 Y시간만 쓰고, 게이트 실패 시 Z로 복귀".',
        test: '현실적 최악 결과를 돈과 시간으로 쓰세요. 되돌릴 수 없다면 시작 전에 더 작게 상한을 두세요.'
      }
    },
    'risk.noCompetition': {
      severity: 'major',
      en: {
        title: 'No competition or substitutes named',
        body: 'The text does not name what customers use today instead — including "do nothing" and general AI tools.',
        fix: 'Name 2–3 substitutes and the one thing this offer does that they do not, with evidence.',
        test: 'Ask 3 target customers what they use now and why they would switch. Record the exact alternative.'
      },
      ko: {
        title: '경쟁·대체재가 적혀 있지 않음',
        body: '고객이 지금 대신 쓰는 것(아무것도 안 하기, 범용 AI 도구 포함)이 없습니다.',
        fix: '대체재 2~3개와 이 제안만이 하는 일 하나를 근거와 함께 적으세요.',
        test: '타깃 고객 3명에게 지금 무엇을 쓰고 왜 바꿀지 물어, 실제 대안의 이름을 그대로 적으세요.'
      }
    },
    'val.noStopRule': {
      severity: 'major',
      en: {
        title: 'No numeric stop or kill threshold fixed before launch',
        body: 'Without a threshold set in advance, a failed plan has no rule to stop and tends to repeat or double spend.',
        fix: 'Write 2–3 numeric gates before the first post: e.g. "0 downloads in the first 3 clicks → stop and rewrite the offer".',
        test: 'Fix one pass threshold and one kill threshold with a number and a date; check them at a set review date.'
      },
      ko: {
        title: '출시 전에 정한 숫자 중단·킬 기준이 없음',
        body: '미리 정한 임계값이 없으면 실패한 계획이 멈출 규칙 없이 지출을 반복하거나 두 배로 늘리게 됩니다.',
        fix: '게시 전에 숫자 게이트 2~3개를 확정하세요: 예 "첫 클릭 3회에서 다운로드 0건 → 멈추고 제안을 다시 씀".',
        test: '통과 기준 1개와 중단 기준 1개를 숫자·날짜와 함께 정하고 정해진 검토일에 확인하세요.'
      }
    },
    'val.noMetrics': {
      severity: 'major',
      en: {
        title: 'No measurable success metric',
        body: 'No numeric target, funnel step, or KPI appears, so the plan cannot learn from its result.',
        fix: 'Add one primary metric with a number and deadline (e.g. "3 of 5 owners say it found something to fix by day 7").',
        test: 'Pick the single number that proves the plan worked and the date you will read it.'
      },
      ko: {
        title: '측정 가능한 성공 지표 없음',
        body: '숫자 목표, 퍼널 단계, KPI가 없어 결과에서 배울 수 없습니다.',
        fix: '숫자와 마감이 있는 핵심 지표 하나를 추가하세요(예: "7일차까지 소유자 5명 중 3명이 고칠 것을 찾았다고 답함").',
        test: '계획이 통했다는 것을 보여 주는 숫자 하나와 확인 날짜를 정하세요.'
      }
    },
    'val.noTest': {
      severity: 'major',
      en: {
        title: 'No cheap validation test',
        body: 'The text describes no experiment, pilot, or prototype that could prove the plan wrong for little money.',
        fix: 'Add the cheapest test that could kill the plan, with cost, pass threshold, and kill threshold.',
        test: 'Design a test that costs $0 and finishes within 7 days; write its pass and kill numbers now.'
      },
      ko: {
        title: '가장 싼 검증 테스트 없음',
        body: '적은 돈으로 계획을 반박할 실험·파일럿·프로토타입이 없습니다.',
        fix: '계획을 깨뜨릴 가장 싼 테스트를 비용·통과 기준·중단 기준과 함께 추가하세요.',
        test: '비용 $0, 7일 이내에 끝나는 테스트를 설계하고 통과·중단 숫자를 지금 적으세요.'
      }
    },
    'val.noNumbers': {
      severity: 'fatal',
      en: {
        title: 'No numbers in the text',
        body: 'Without a single figure there is nothing to reverse-engineer or test.',
        fix: 'Add at least the price, the first metric, the timeline, and one stop threshold.',
        test: 'Write the three numbers the plan depends on most and where each came from.'
      },
      ko: {
        title: '본문에 숫자가 없음',
        body: '숫자가 하나도 없으면 역산하거나 테스트할 것이 없습니다.',
        fix: '최소한 가격, 첫 지표, 기간, 중단 기준 하나는 넣으세요.',
        test: '계획이 가장 기대는 숫자 세 개와 각 출처를 적으세요.'
      }
    },
    'val.hype': {
      severity: 'minor',
      en: {
        title: function (p) { return 'Hype language without numbers: "' + p.words.join('", "') + '"'; },
        body: 'Promotional words promise outcomes and are penalised by the rubric; they add no evidence.',
        fix: 'Replace each hype word with a testable claim and a number, or delete it.',
        test: 'For each hype word, ask what number would prove it; if none exists, remove the sentence.'
      },
      ko: {
        title: function (p) { return '숫자 없는 과장 표현: "' + p.words.join('", "') + '"'; },
        body: '홍보성 단어는 결과를 약속할 뿐 증거가 없어 루브릭에서 감점됩니다.',
        fix: '각 과장 단어를 숫자와 검증 가능한 주장으로 바꾸거나 삭제하세요.',
        test: '과장 단어마다 "무엇을 보여주면 증명되는가"를 물으세요. 숫자가 없으면 문장을 지우세요.'
      }
    },
    'input.short': {
      severity: 'minor',
      en: {
        title: function (p) { return 'Input is short (' + p.words + ' words)'; },
        body: 'A short summary gives the scan little to verify; missing signals lower every axis automatically.',
        fix: 'Paste the full plan, or at least the customer, numbers, timeline, risks, and stop rules.',
        test: 'Add the single section you would be embarrassed to have an investor read aloud.'
      },
      ko: {
        title: function (p) { return '입력이 짧음 (' + p.words + '단어)'; },
        body: '짧은 요약은 확인할 내용이 적어, 빠진 신호마다 모든 축이 자동으로 깎입니다.',
        fix: '전체 계획서를 붙이거나 최소한 고객, 수치, 기간, 리스크, 중단 기준은 넣으세요.',
        test: '투자자 앞에서 소리 내어 읽기 민망한 부분 하나를 추가하세요.'
      }
    }
  };

  var SEVERITY_ORDER = { fatal: 0, major: 1, minor: 2 };
  var HYPHENATED = /[a-z0-9-]+/i;

  function uniqueWords(text) {
    var seen = {};
    var out = [];
    var re = new RegExp(RX.hype.source, 'gi');
    var mm;
    while ((mm = re.exec(text)) !== null) {
      var w = mm[0].toLowerCase();
      if (!seen[w]) { seen[w] = true; out.push(mm[0].trim()); }
    }
    return out.slice(0, 4);
  }

  function buildFindings(s, f, mismatch, lang) {
    var m = s.metrics;
    var out = [];
    var defs = FINDING_DEFS;
    function add(id, params) {
      var def = defs[id];
      if (!def) return;
      var loc = def[lang] || def.en;
      var t = typeof loc.title === 'function' ? loc.title(params || {}) : loc.title;
      var b = typeof loc.body === 'function' ? loc.body(params || {}) : loc.body;
      var fx = typeof loc.fix === 'function' ? loc.fix(params || {}) : loc.fix;
      var ts = typeof loc.test === 'function' ? loc.test(params || {}) : loc.test;
      out.push({ id: id, severity: def.severity, title: t, body: b, fix: fx, test: ts });
    }

    if (s.wordCount > 0 && s.wordCount < 25) add('input.short', { words: s.wordCount });

    if (m.number === 0 && s.wordCount >= 25) add('val.noNumbers');
    if (!f.hasCustomer) add('demand.noCustomer');
    if (!f.hasPaying && m.demandEvidence === 0) add('demand.noEvidence');
    if (m.pain === 0) add('demand.noPain');

    if (m.currency === 0) add('econ.noNumbers');
    if (!f.econComputable) add('econ.notComputable');
    if (s.rate > 3 && m.source === 0 && !f.hasPaying) add('econ.conversionHigh', { rate: s.rate });
    if (m.assumption >= 1 && m.source === 0) add('econ.assumptionUnsourced');

    if (mismatch) {
      add('exec.mismatch', { channels: s.channels, days: s.durationDays });
    }
    if (m.duration === 0) add('exec.noTimeline');
    if (m.resource === 0) add('exec.noCapacity');
    if (m.milestone === 0 && m.timelinePlan === 0) add('exec.noMilestone');

    if (m.legal === 0) add('risk.noLegal');
    if (m.risk === 0) add('risk.noDownside');
    if (m.competition === 0) add('risk.noCompetition');

    if (!f.stopRuleFixed) add('val.noStopRule');
    if (m.metrics === 0) add('val.noMetrics');
    if (m.test === 0) add('val.noTest');
    if (m.hype >= 1) add('val.hype', { words: uniqueWords(s.text) });

    out.sort(function (a, b) { return SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]; });
    return out;
  }

  function buildStrengths(s, f, mismatch, lang) {
    var m = s.metrics;
    var L = I18N[lang] || I18N.en;
    var out = [];
    if (f.hasPaying) out.push(lang === 'ko' ? '유료 증거가 있음(유료 고객·LOI·선결제).' : 'Paying evidence present (paying customer, LOI, or prepayment).');
    if (f.econComputable) out.push(lang === 'ko' ? '주어진 수치로 단위 경제를 재계산할 수 있음.' : 'Unit economics can be rebuilt from the numbers given.');
    if (f.stopRuleFixed) out.push(lang === 'ko' ? '숫자로 된 통과·중단 기준이 있음.' : 'Numeric pass / kill thresholds are stated.');
    if (m.duration >= 1 && m.resource >= 1 && !mismatch) out.push(lang === 'ko' ? '기간과 가용 역량이 함께 적혀 있고 일정이 성립함.' : 'Timeline and capacity are both stated, and the calendar fits.');
    if (m.customer >= 1) out.push(lang === 'ko' ? '타깃 고객이 명시되어 있음.' : 'Target customer is named.');
    if (m.pain >= 1) out.push(lang === 'ko' ? '구체적인 문제·불편이 적혀 있음.' : 'A concrete pain point is stated.');
    if (m.legal >= 1) out.push(lang === 'ko' ? '법률·세무·개인정보 노출을 다룸.' : 'Legal, tax, or privacy exposure is addressed.');
    if (m.risk >= 1) out.push(lang === 'ko' ? '하방·실패 대응이 적혀 있음.' : 'Downside / failure handling is addressed.');
    if (m.competition >= 1) out.push(lang === 'ko' ? '경쟁·대체재를 명시함.' : 'Competitors or substitutes are named.');
    if (m.test >= 1) out.push(lang === 'ko' ? '검증 테스트를 설명함.' : 'A validation test is described.');
    if (m.source >= 1) out.push(lang === 'ko' ? '출처·문서를 인용함.' : 'Sources or references are cited.');
    if (m.hype === 0 && m.number >= 3) out.push(lang === 'ko' ? '과장 표현 없이 주장이 숫자로 뒷받침됨.' : 'No hype language detected; claims are numeric.');
    return out.slice(0, 8);
  }

  function checkFlags(s, adj) {
    var f = {
      hasPaying: s.flags.hasPaying,
      econComputable: s.flags.econComputable,
      stopRuleFixed: s.flags.stopRuleFixed,
      hasCustomer: s.flags.hasCustomer
    };
    if (adj) {
      if (typeof adj.hasPaying === 'boolean') f.hasPaying = adj.hasPaying;
      if (typeof adj.econComputable === 'boolean') f.econComputable = adj.econComputable;
      if (typeof adj.stopRuleFixed === 'boolean') f.stopRuleFixed = adj.stopRuleFixed;
    }
    return f;
  }

  function effectiveScores(auto, adj) {
    var eff = {};
    var adjusted = {};
    AXES.forEach(function (a) {
      var hasOverride = adj && typeof adj[a.id] === 'number' && !isNaN(adj[a.id]);
      eff[a.id] = hasOverride ? clamp(Math.round(adj[a.id])) : auto[a.id];
      adjusted[a.id] = hasOverride;
    });
    return { effective: eff, adjusted: adjusted };
  }

  function evaluate(text, lang, adjustments) {
    lang = lang === 'ko' ? 'ko' : 'en';
    var L = I18N[lang];
    var s = scan(text || '');
    var autoInfo = autoScores(s);
    var auto = autoInfo.scores;
    var mismatch = autoInfo.mismatch;
    var flags = checkFlags(s, adjustments);
    var effInfo = effectiveScores(auto, adjustments);
    var eff = effInfo.effective;

    var finalScores = {};
    var weighted = {};
    var caps = [];
    finalScores.demand = flags.hasPaying ? eff.demand : Math.min(eff.demand, 55);
    finalScores.economics = flags.econComputable ? eff.economics : Math.min(eff.economics, 35);
    finalScores.execution = eff.execution;
    finalScores.risk = eff.risk;
    finalScores.validation = eff.validation;
    if (!flags.hasPaying) caps.push({ axis: 'demand', limit: 55, note: L.capDemand });
    if (!flags.econComputable) caps.push({ axis: 'economics', limit: 35, note: L.capEcon });

    var totalFloat = 0;
    AXES.forEach(function (a) {
      weighted[a.id] = Math.round(finalScores[a.id] * a.weight) / 100;
      totalFloat += finalScores[a.id] * a.weight / 100;
    });
    var total = Math.round(totalFloat);

    var findings = buildFindings(s, flags, mismatch, lang);
    var fatalCount = findings.filter(function (x) { return x.severity === 'fatal'; }).length;
    var majorCount = findings.filter(function (x) { return x.severity === 'major'; }).length;

    var verdict;
    if ((total < 45 && fatalCount >= 1) || total < 30) verdict = 'KILL';
    else if (total >= 70 && fatalCount === 0) verdict = 'GO';
    else verdict = 'PIVOT';

    var decisiveReason;
    var top = findings[0];
    if (verdict === 'GO') decisiveReason = L.decisiveGo;
    else if (verdict === 'KILL') decisiveReason = L.decisiveKill(top ? top.title : L.verdictLine.KILL);
    else decisiveReason = L.decisivePivot(top ? top.title : L.verdictLine.PIVOT);

    var strengths = buildStrengths(s, flags, mismatch, lang);

    return {
      lang: lang,
      text: s.text,
      wordCount: s.wordCount,
      charCount: s.charCount,
      metrics: s.metrics,
      flags: flags,
      autoFlags: s.flags,
      rate: s.rate,
      channels: s.channels,
      durationDays: s.durationDays,
      mismatch: mismatch,
      auto: auto,
      effective: eff,
      adjusted: effInfo.adjusted,
      final: finalScores,
      weighted: weighted,
      total: total,
      verdict: verdict,
      fatalCount: fatalCount,
      majorCount: majorCount,
      decisiveReason: decisiveReason,
      findings: findings,
      strengths: strengths,
      caps: caps
    };
  }

  /* ---------- Deep-dive prompt ---------- */

  function buildPrompt(result) {
    var L = I18N[result.lang];
    var text = result.text.replace(/"""/g, '""');
    var truncated = text.length > 6000;
    if (truncated) text = text.slice(0, 6000) + '\n[...]';
    var axisLines = AXES.map(function (a) {
      return '- ' + L.axisNames[a.id] + ' (' + a.weight + '): ' + result.final[a.id] + '/100 -> ' + result.weighted[a.id] + '/' + a.weight;
    }).join('\n');
    var gapLines = result.findings.map(function (f) {
      return '- [' + L.severity[f.severity] + '] ' + f.title;
    }).join('\n') || '- (none detected by the heuristic scan)';

    if (result.lang === 'ko') {
      return [
        '당신은 이 계획이 틀리면 서명에 돈이 걸린 적대적 검토자입니다. 칭찬·격려·요약을 하지 말고, 아래 텍스트를 Graper Labs Orchestra 100점 루브릭으로 검토하세요.',
        '',
        '[휴리스틱 1차 스캔 결과]',
        '판정: ' + result.verdict + ' — ' + result.total + '/100',
        axisLines,
        '검증할 결함:',
        gapLines,
        '',
        '[루브릭 — 각 축을 점수화하고 배점과 산수를 밝히세요]',
        '1. 수요 증거·고객 정의 (25)',
        '2. 단위 경제·수익 모델 (20)',
        '3. 실행 가능성·운영 (20)',
        '4. 해자·리스크·법률 하방 (15)',
        '5. 검증 지표·킬 기준 (20)',
        '',
        '[규칙]',
        '- 모든 수치에 표시: 문서값 [F], 원문 출처를 직접 열어 확인한 값 [V](출처와 날짜), 근거 있는 가정 [A], 누락 [X]. 출처를 열지 않았으면 [V]를 쓰지 마세요.',
        '- 핵심 예측을 사람 행동까지 역산하고 산수를 그대로 보여주세요.',
        '- 단위 경제를 원시 입력(수수료, 환불, 지원, 노동)으로 다시 세우세요. 제시된 마진을 그대로 받지 마세요.',
        '- 상한 규칙 적용: 유료 고객·서명 LOI·선결제 없음 -> 수요 55% 이하; 단위 경제 계산 불가 -> 35% 이하; 치명 발견 1건 이상과 총점 45 미만 -> 현 형태 KILL.',
        '- 정확히 다음을 내세요: (1) VERDICT: GO / PIVOT / KILL + 100점 점수, (2) 결정적 이유 한 문장, (3) 핵심 가정 3개, (4) 돈·시간을 가장 많이 잃게 할 발견 3개와 심각도(치명/중대/경미), 해결책 또는 가장 싼 테스트, (5) 가장 싼 테스트 3개(비용·통과 기준·중단 기준), (6) 판정을 가장 빨리 바꿀 누락 수치 5개, (7) 다음 행동. 요약으로 끝내지 마세요.',
        '- 본문이 뒷받침하지 못하는 것을 밝히고 다음 행동으로 끝내세요.',
        '',
        '[검토할 텍스트' + (truncated ? ' (앞 6000자)' : '') + ']',
        '"""',
        text,
        '"""'
      ].join('\n');
    }

    return [
      'Act as a hostile reviewer whose signature costs money if this plan is wrong. Do not coach, praise, or summarize. Review the text below with the Graper Labs Orchestra 100-point rubric.',
      '',
      '[Heuristic first-pass screen]',
      'Verdict: ' + result.verdict + ' — ' + result.total + '/100',
      axisLines,
      'Gaps to interrogate:',
      gapLines,
      '',
      '[Rubric — score each axis, state the weight and the arithmetic]',
      '1. Demand evidence & customer definition (25)',
      '2. Unit economics & revenue model (20)',
      '3. Execution feasibility & operations (20)',
      '4. Moat, risk & legal downside (15)',
      '5. Validation metrics & kill criteria (20)',
      '',
      '[Rules]',
      '- Tag every number: [F] from the document, [V] verified with an opened source and date, [A] assumption with basis, [X] missing. Never write [V] without opening the source.',
      '- Reverse-engineer the main projection down to human behaviour and show the arithmetic.',
      '- Rebuild unit economics from raw inputs (fees, refunds, support, labour). Do not accept the stated margin.',
      '- Apply hard caps: no paying customer / signed LOI / prepayment -> demand <= 55% of its weight; unit economics not computable -> <= 35% of its weight; total < 45 with >= 1 fatal finding -> KILL in the current form.',
      '- Return exactly: (1) VERDICT: GO / PIVOT / KILL + score/100, (2) one decisive sentence, (3) 3 load-bearing assumptions, (4) the 3 findings that cost the most with severity (Fatal / Major / Minor) and the fix or cheapest test, (5) 3 cheapest tests with cost, pass threshold and kill threshold, (6) the 5 missing numbers that would change the verdict fastest, (7) the next action. Do not end with a summary.',
      '- Say what the text cannot support. End with the next action.',
      '',
      '[Text to review' + (truncated ? ' (first 6000 characters)' : '') + ']',
      '"""',
      text,
      '"""'
    ].join('\n');
  }

  /* ---------- Markdown report ---------- */

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function formatDate(lang) {
    var d = new Date();
    var iso = d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    return iso;
  }

  function buildReport(result) {
    var L = I18N[result.lang];
    var lines = [];
    lines.push('# ' + L.reportTitle);
    lines.push('');
    lines.push('- **' + L.reportGenerated + ':** ' + formatDate(result.lang));
    lines.push('- **' + L.reportInput + ':** ' + L.count(result.wordCount, result.charCount));
    lines.push('');
    lines.push('## ' + L.reportVerdict + ': ' + result.verdict + ' — ' + result.total + '/100');
    lines.push('');
    lines.push('**' + L.reportDecisive + ':** ' + result.decisiveReason);
    lines.push('');
    lines.push('| ' + L.tableAxis + ' | ' + L.tableWeight + ' | ' + L.tableScore + ' | ' + L.tablePoints + ' |');
    lines.push('|---|---:|---:|---:|');
    AXES.forEach(function (a) {
      lines.push('| ' + L.axisNames[a.id] + ' | ' + a.weight + ' | ' + result.final[a.id] + ' | ' + result.weighted[a.id] + '/' + a.weight + ' |');
    });
    lines.push('| **Total** | **100** |  | **' + result.total + '/100** |');
    lines.push('');
    lines.push('### ' + L.capsTitle);
    lines.push('');
    if (result.caps.length === 0) lines.push('- ' + L.noCaps);
    else result.caps.forEach(function (c) { lines.push('- ' + c.note); });
    lines.push('');
    lines.push('## ' + L.reportSignals);
    lines.push('');
    var m = result.metrics;
    var map = [
      ['numbers', m.number], ['currency', m.currency], ['percents', m.percent], ['duration', m.duration],
      ['customer', m.customer], ['pain', m.pain], ['demandEvidence', m.demandEvidence],
      ['paying', m.paying], ['moneyTerm', m.moneyTerm], ['unitCost', m.unitCost],
      ['conversion', m.conversion], ['risk', m.risk], ['legal', m.legal], ['competition', m.competition],
      ['metrics', m.metrics], ['stopRule', m.stopRule], ['test', m.test], ['source', m.source], ['hype', m.hype]
    ];
    lines.push('| Signal | Count |');
    lines.push('|---|---:|');
    map.forEach(function (row) {
      var label = L.scanLabels[row[0]] || row[0];
      lines.push('| ' + label + ' | ' + row[1] + ' |');
    });
    lines.push('');
    lines.push('## ' + L.reportFinding);
    lines.push('');
    if (result.findings.length === 0) {
      lines.push('- ' + L.noneFindings);
    } else {
      var groups = ['fatal', 'major', 'minor'];
      groups.forEach(function (sev) {
        var arr = result.findings.filter(function (f) { return f.severity === sev; });
        if (!arr.length) return;
        lines.push('### ' + L.severity[sev]);
        lines.push('');
        arr.forEach(function (f, i) {
          lines.push((i + 1) + '. **' + f.title + '** — ' + f.body);
          lines.push('   - ' + L.fixLabel + ': ' + f.fix);
          lines.push('   - ' + L.testLabel + ': ' + f.test);
        });
        lines.push('');
      });
    }
    if (result.strengths.length) {
      lines.push('### ' + L.strengthsTitle);
      lines.push('');
      result.strengths.forEach(function (st) { lines.push('- ' + st); });
      lines.push('');
    }
    lines.push('## ' + L.reportPrompt);
    lines.push('');
    lines.push('```text');
    lines.push(buildPrompt(result));
    lines.push('```');
    lines.push('');
    lines.push('## ' + L.reportMethod);
    lines.push('');
    lines.push(L.methodBody);
    lines.push('');
    lines.push('---');
    lines.push('');
    lines.push('* ' + L.reportFooter);
    lines.push('');
    return lines.join('\n');
  }

  return {
    AXES: AXES,
    SAMPLES: SAMPLES,
    I18N: I18N,
    scan: scan,
    evaluate: evaluate,
    buildPrompt: buildPrompt,
    buildReport: buildReport
  };
});
