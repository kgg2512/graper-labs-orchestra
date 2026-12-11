# Our own marketing plan scored 35/100 and got KILL

**A worked example from Graper Labs Orchestra. Our plan, our review kit, published without the repair.**

No client work is described here. No customer data, no sales, no testimonials — there were none.
What follows is a marketing plan we wrote for our own products, the review our kit returned when we
ran it on that plan, and the plan we replaced it with. Scores and quotes are from the actual review
document, which is published with this case study.

Reviewed: 2026-12-11 · Kit: Adversarial Plan Re-Teamer v1.0 · Plan length: 9 sections, 130 lines
Verdict: **KILL** · Score: **35/100** · Fatal findings: 3

---

## 1. What we submitted

We had four products live on Gumroad (three audit kits and a bundle, $0–$29.99), zero sales, zero
reviews, and a 14-day marketing plan written with AI help in one sitting. The plan said:

| The plan claimed | The number it rested on |
|---|---|
| 14 days, 6 channels, 5 brand-new accounts | 60–90 minutes a day, alongside a full-time job |
| 1,500 landing visits | 6 channels × 250 visits each |
| 180 free downloads | 12% of visitors |
| 8 paid sales, ~$124 net | 4.5% of free downloads |
| Discover unlocked by then | "5 sales + 1 review" |
| If we miss, double the channels | no threshold, no stop rule |

It read well. That is the problem with plans written with a model that wants to be helpful: the
arithmetic is never asked to survive contact with a calendar.

## 2. The verdict

| # | Dimension | Weight | Score | What decided it |
|---|---|---:|---:|---|
| 1 | Demand evidence / problem definition | 15 | 30 | 0 paid, 0 interviews, 0 waitlist. Three segments defined ≠ evidence |
| 2 | Unit economics | 20 | 45 | Fees are computable; CAC exists only as "the founder's time"; 4.5% conversion is an assumption |
| 3 | Feasibility / operations | 15 | 20 | The 14-day, 6-channel arithmetic below |
| 4 | Competition / substitutes | 15 | 35 | Zero lines on substitutes: ChatGPT itself, free prompt packs, a consultant, free GitHub skills |
| 5 | Legal / regulatory / tax | 10 | 35 | Income attribution, freelance permission at a salaried job, disclosure wording, real-name exposure — all unchecked |
| 6 | Downside / survival | 15 | 45 | Spend is zero and reversible; accounts, public posts and a legal name are not |
| 7 | Validation plan / capital efficiency | 10 | 25 | Zero-budget tests exist, but in the wrong order: distribution before evidence |

**Weighted total: 34.5 → 35/100.** Under 45 with three fatal findings = KILL in the current form.

Caps applied: dimension 1 capped at 55 (no paying customer); no dimension was unscorable, so the
PIVOT-instead-of-KILL rule did not apply.

## 3. The three fatal findings

### F1 — "14 days, 6 channels, 5 new accounts" does not fit in 14 days

The review refused the schedule on arithmetic, not on vibes:

- **Reddit's showcase feed has a karma gate.** A subreddit announcement dated 2026-11-14 puts the
  showcase feed at **total karma ≥ 50**; below that, posts go to a megathread. Third-party rule
  trackers dated 2026-11-28 quote "OP karma > 100". Either number means a brand-new account cannot
  post to the feed it was assigned.
- **One of the five subreddits only allows promotion in a weekly thread or on Tuesdays.**
- So of 14 days, roughly 10 would have been spent creating accounts and not being able to use them.

The fix the review ordered: separate account creation from posting — open accounts on day 1, spend
two weeks in comments, and post only after the gate is met; until then, one subreddit with no
showcase gate.

### F2 — The success metric was factually wrong

The plan's unlock condition for Gumroad Discover was "5 sales + 1 review". The review opened the
platform's own documentation (2026-12-11) and found two different conditions:

- **Account level:** a **$100 net balance from genuine sales** plus a risk review averaging about
  **3 weeks**.
- **Product level:** one non-refunded sale, a category selected, and ratings switched on.
- **A $0 download does not count toward the $100.**

With the platform's fees (10% + $0.50 per sale, card 2.9% + $0.30), $100 net needs **four bundles**
(4 × $25.32 = $101.29) or **nine single kits** (9 × $12.26 = $110.31). The plan's own goal of
"8 sales" would have landed near $100 — by accident, not by design.

Why this mattered more than a corrected number: the plan's failure response was "if we miss, double
the channels". A plan that measures itself against an impossible target does not learn; it spends
twice as much time learning nothing.

### F3 — The funnel assumed 3–4× the normal conversion rate

The plan's chain was 1,500 visits → 12% free downloads → **4.5% paid**. For a product with no
reviews, no case studies and no audience, the review judged 4.5% to be 1.5–4.5× the commonly cited
1–3% range (and marked that range as an assumption, not a verified figure — the honest tag was `[A]`,
not `[V]`).

It also found an unaccounted mismatch: a large share of the planned traffic was domestic, while the
checkout is USD on a foreign platform, and the plan contained no estimate for how many domestic
visitors abandon at that page.

Realistic expectation the review substituted: **2–3 sales, $25–$75 net.** The plan needed $124.

## 4. Five major findings we also had to accept

1. **"Free AI directories" were not free.** The biggest one charges $49 for a review (or $437 for a
   package); another has no public submission form at all. Neither accepts a ZIP skill pack. Deleted
   from the plan; replaced with an agent-skill directory where a public repository *is* the listing.
2. **The one Korean channel with real reach had a rule the plan violated.** Its showcase rules
   require the product to be usable **without sign-up or email** and forbid landing pages as the
   subject. Our free tier was a $0 checkout that asks for email, name and country before the download.
   First post would have been removed, with a no-repost rule on top.
3. **Our own product copy described a fictional test case in a way that read like a paying
   customer.** "In testing, a plan with a real paid beta still scored 45/100" — the 45-point case is a
   fictional case, labeled as such inside the kit. A review that catches this in someone else's plan
   has to catch it in its own store. Every such sentence now says **worked example**, including in
   drafts that had not been published.
4. **The brand promise "we don't expose the founder's name" was false on the live page.** The store
   profile displayed a legal name, and the product page's structured data repeated it, where search
   engines collect it. Fixed at the store level (display name changed to the brand; payout details
   untouched).
5. **There was no way to tell the six channels apart.** No analytics, no per-channel landing paths,
   no numeric stop thresholds. Two weeks later the only finding would have been "no reaction".

## 5. Before / after

| | Draft (scored 35) | Rebuilt plan |
|---|---|---|
| Window and channels | 14 days, 6 channels, 5 new accounts | 28 days, 2 channels at a time (1 domestic, 1 English) |
| First action | Build a landing page, then distribute | Run the kit on our own plan; publish the result |
| Success | 8 paid sales, Discover unlocked | 5 real documents reviewed, 1 paid sale, 1 rating |
| Free tier | $0 checkout (email, name, country) | Hosted release download, no email |
| Revenue target | ~$124 net in 14 days | $12–$100 net in 28 days; $100+ is a bonus |
| Discover | A 14-day goal | A D+30 outcome, after the $100 balance and the review |
| Stop rules | "If we miss, double the channels" | Six numeric gates fixed before the first post (0 downloads in 3 clicks = stop everything) |
| Founder time | 60–90 min/day | 5.5 h/week |

What survived the KILL: the four live products, the prices, the free tier, and the review document
itself. The review said so explicitly — "the product is the only asymmetric advantage; the plan is
what dies."

## 6. The test the review left us with

The kit's last section is never a summary; it is the cheapest test that could prove the plan wrong.
For this plan it was: **before any distribution, put the kit on five real documents and count how
many owners say "that found something I have to fix".** Three out of five, or the product gets
redefined before another channel opens. Cost: zero. Time: one weekend. That is the plan we are
running now.

## 7. What this case study does not prove

- It is **our plan reviewed by our kit**. That is a self-test. It shows the method can kill a plan
  written by the person who made the method; it is not evidence that it finds every flaw, and it is
  not a customer result.
- The scores are one reviewer's application of a rubric, not a measurement. A different reviewer
  with the same rubric could land a few points away; the verdict would not move, because the three
  fatal findings are arithmetic and platform rules.
- The verified platform facts below were checked on **2026-12-11**. Rules change; the dates are
  printed so you can re-check them rather than trust them.

## 8. Reproduce it on your own plan

The free Lite version is the same rubric's first pass: one triage prompt, one page of rubric, one
sample review. Ten minutes, no email, no account:

- Plan review Lite — `LITE_PROMPT.md` + `lite-rubric.md` + `SAMPLE_REVIEW.md` (release download)
- Agent-ops and citation kits have the same free tier in their own releases.

If your plan comes back at 35 with three fatal findings, the useful next move is not to rewrite the
plan. It is to run the cheapest test it names.

---

## Sources checked for this review (2026-12-11)

| Fact used | Source |
|---|---|
| Gumroad fees: 10% + $0.50; card 2.9% + $0.30; Discover 30% | gumroad.com/help/article/66 |
| Discover: $100 net balance + ~3-week risk review; product needs a non-refunded sale, a category, ratings | gumroad.com/help/article/79 |
| Reddit showcase karma gate (≥50 announced 2026-11-14; ">100" in a 2026-11-28 rule tracker); weekly-thread-only promotion in one subreddit | subreddit announcement summaries; rule trackers, 2026-11-28 |
| Showcase rules: usable without sign-up/email, no landing pages, title format, no re-posting, no upvote requests | news.hada.io/blog/show (Korean developer forum) |
| Product Hunt: personal real-name account, no company accounts, 12:01 AM PT launch | help.producthunt.com |
| Paid AI directories ($49 review / $437 package; no public form at another) | theresanaiforthat.com/get-featured; directory reviews, 2026-11-27 ~ 2026-12-05 |

---

# 한국어 — 우리 마케팅 계획서가 35점 KILL을 받은 기록

**Graper Labs Orchestra의 실제 사례입니다. 우리가 쓴 계획, 우리가 만든 검토 킷, 고친 뒤의 모습까지 그대로 공개합니다.**

고객 사례가 아닙니다. 판매 0건, 후기 0건, 인터뷰 0건이라 쓸 고객 데이터가 없습니다. 우리 제품의
마케팅 계획서를 우리 킷에 넣은 결과와, 그 결과로 계획을 어떻게 바꿨는지입니다.

검토일 2026-12-11 · 대상: 9개 절짜리 14일 마케팅 계획 · 판정 **KILL**, **35/100**, 치명 3건.

## 무엇을 넣었나

Gumroad에 제품 4종(감사 킷 3종 + 번들, $0~$29.99)이 라이브였고, 판매·후기·대기자는 모두 0이었습니다.
계획은 이렇게 적혀 있었습니다.

| 계획이 주장한 것 | 그 숫자가 기댄 가정 |
|---|---|
| 14일, 채널 6개, 신규 계정 5개 | 본업과 병행하며 하루 60~90분 |
| 랜딩 방문 1,500 | 채널 6 × 250 |
| 무료 다운로드 180 | 방문의 12% |
| 유료 8건, 순수령 약 $124 | 무료의 4.5% |
| 그때 Discover 해금 | "판매 5건 + 리뷰 1건" |
| 미달이면 채널 2배 | 임계값도 중단 기준도 없음 |

문장은 좋았습니다. 문제가 그것입니다. 도움을 주고 싶어 하는 모델과 함께 쓴 계획은 산수에게
달력을 만나보라고 요구하지 않습니다.

## 판정

| # | 항목 | 배점 | 점수 | 결정한 것 |
|---|---|---:|---:|---|
| 1 | 수요 증거·문제 정의 | 15 | 30 | 유료 0·인터뷰 0·대기자 0. 세그먼트 3개 정의 ≠ 증거 |
| 2 | 유닛 이코노믹스 | 20 | 45 | 수수료는 계산되지만 CAC가 "대표의 시간"뿐, 4.5%는 가정 |
| 3 | 실행 가능성 | 15 | 20 | 아래 산수 |
| 4 | 경쟁·대체재 | 15 | 35 | ChatGPT·무료 프롬프트·컨설턴트·무료 깃허브 스킬이 0줄 |
| 5 | 법·규제·세무 | 10 | 35 | 수입 귀속, 겸업, 표시 문구, 실명 노출 전부 미확인 |
| 6 | 리스크·하방 | 15 | 45 | 지출은 0원·되돌릴 수 있음. 계정·공개 글·실명은 아님 |
| 7 | 검증 설계 | 10 | 25 | 0원 테스트는 있으나 순서가 반대 — 증거 전에 배포 |

**가중 합계 34.5 → 35/100.** 치명 3건과 함께 45점 미만은 현 형태 KILL입니다.
항목1은 유료 고객 0이라 상한 55가 적용됐고, 평가 불가 항목이 없어 PIVOT으로 내리지 않았습니다.

## 치명 3건

**F1. "14일·6채널·신규 계정 5개"는 14일에 들어가지 않습니다.**
Reddit 쇼케이스 피드는 카르마 게이트가 있습니다. 2026-11-14 공지는 총 카르마 **50 이상**, 11-28
기준 규칙 추적 사이트는 "OP 카르마 100 초과"로 적습니다. 어느 쪽이든 새 계정은 글을 못 씁니다.
5곳 중 한 곳은 홍보를 주간 스레드나 화요일에만 허용합니다. 14일 중 10일이 "계정 만들고 글 못 쓰는"
시간이 됩니다. 검토가 지시한 수정: 계정 생성과 게시를 분리하고, 게이트 전에는 게이트 없는 한 곳만.

**F2. 성공 지표가 사실과 달랐습니다.**
계획은 Discover 해금 조건을 "판매 5건 + 리뷰 1건"으로 적었습니다. 플랫폼 문서(2026-12-11 확인)는
계정 레벨 **순수령 $100 + 평균 3주 리스크 심사**, 상품 레벨 **환불되지 않은 판매 1건 + 카테고리 +
평점 표시**입니다. **$0 다운로드는 $100에 포함되지 않습니다.** 수수료(10%+$0.50, 카드 2.9%+$0.30)
기준으로 $100은 번들 4건(4 × $25.32 = $101.29) 또는 단품 9건(9 × $12.26 = $110.31).
계획의 "8건"은 설계가 아니라 우연히 $100 근처였습니다. 이 숫자가 중요했던 이유는 실패 시 처방이
"채널 2배"였기 때문입니다. 도달 불가능한 지표로 측정한 계획은 배우지 않고, 두 배로 씁니다.

**F3. 퍼널이 통상 전환의 3~4배를 가정했습니다.**
방문 1,500 → 무료 12% → 유료 **4.5%**. 리뷰·사례·팔로워가 0인 제품에서는 통상 인용되는 1~3%의
1.5~4.5배입니다(그 1~3%조차 이번 검토에서 출처를 확인하지 못해 `[A]`로 표시했습니다). 게다가
방문 상당 부분이 국내인데 결제는 USD 해외 페이지이고, 이탈률 추정이 계획에 없었습니다.
검토가 대신 넣은 현실적 기대: **2~3건, 순수령 $25~$75.** 계획은 $124를 필요로 했습니다.

## 중대 5건 (요약)

1. **"무료 AI 디렉토리"는 무료가 아니었습니다.** 최대 디렉토리는 리뷰비 $49(패키지 $437), 다른 곳은
   공개 제출 폼이 없고, 둘 다 ZIP 스킬팩을 받지 않습니다. 계획에서 삭제하고 공개 저장소가 곧 등재인
   에이전트 스킬 디렉토리로 바꿨습니다.
2. **국내에서 가장 큰 채널의 규칙을 어길 뻔했습니다.** 그 채널은 "가입·이메일 없이 바로 사용"과
   "랜딩 페이지를 대상으로 삼지 않음"을 요구합니다. 우리 무료판은 이메일·이름·국가를 받는 $0 결제였고,
   재등록 제한까지 있어 첫 글이 삭제되면 재시도 카드가 없었습니다.
3. **우리 상품 문구가 가상 테스트 케이스를 실제 유료 고객처럼 읽히게 썼습니다.**
   "In testing, a plan with a real paid beta still scored 45/100" — 그 45점은 킷 내부에서 가상 사례로
   명시된 케이스입니다. 남의 계획서에서 잡아야 하는 문장은 우리 상품 페이지에서도 잡아야 합니다.
   모든 문장을 **worked example(가상 사례)**로 고쳤습니다. 아직 게시하지 않은 초안까지 포함해서.
4. **"대표 실명을 노출하지 않는다"는 원칙이 라이브 페이지에서 거짓이었습니다.** 스토어 프로필에 법적
   이름이 표시됐고, 상품 페이지 구조화 데이터에도 반복되어 검색엔진이 수집하고 있었습니다. 표시명을
   브랜드로 바꾸고 정산 정보는 그대로 두었습니다.
5. **채널 6곳을 구분할 방법이 없었습니다.** 분석 도구도, 채널별 착지 경로도, 숫자로 된 중단 기준도
   없었습니다. 2주 뒤 남는 것은 "반응이 없었다" 한 줄입니다.

## 전 / 후

| | 초안 (35점) | 다시 세운 계획 |
|---|---|---|
| 기간·채널 | 14일·6채널·신규 계정 5개 | 28일·동시 2채널(국내 1, 영어 1) |
| 첫 행동 | 랜딩 만들어 배포 | 내 계획서에 킷을 돌려 결과를 공개 |
| 성공 | 유료 8건, Discover 해금 | 실제 문서 5건 검토, 유료 1건, 평점 1건 |
| 무료 제공 | $0 결제(이메일·이름·국가) | 릴리스 다운로드, 이메일 없음 |
| 매출 목표 | 14일에 순수령 $124 | 28일에 $12~$100, $100 초과는 보너스 |
| Discover | 14일 목표 | D+30 결과로 내림 |
| 중단 기준 | "미달이면 채널 2배" | 게시 전 숫자 게이트 6개 확정 |
| 대표 시간 | 하루 60~90분 | 주 5.5시간 |

KILL에서 살아남은 것은 라이브 제품 4종, 가격, 무료판, 그리고 이 검토 문서입니다. 검토도 그렇게
적었습니다 — "제품이 유일한 비대칭 우위이고, 죽는 것은 계획이다."

## 남겨진 테스트

킷의 마지막 절은 요약이 아니라 "돈을 쓰기 전에 이 계획을 깨뜨릴 가장 싼 테스트"입니다. 이 계획의
경우는 이것이었습니다. **배포 전에 실제 문서 5건에 킷을 돌리고, 그중 몇 명이 "고쳐야 할 것을 찾았다"고
말하는지 세라. 5명 중 3명이 안 되면 채널을 열기 전에 제품을 재정의하라.** 비용 0원, 시간 한 주말.
지금 우리가 돌리는 계획이 이것입니다.

## 이 사례가 증명하지 않는 것

- **우리 계획을 우리 킷으로 검토한 자기 테스트**입니다. 방법이 만든 사람의 계획을 죽일 수 있다는
  증거이지, 모든 결함을 찾는다는 증거가 아니고, 고객 결과도 아닙니다.
- 점수는 같은 루브릭을 한 검토자가 적용한 결과입니다. 몇 점은 달라질 수 있지만, 치명 3건이 산수와
  플랫폼 규칙이라 판정은 바뀌지 않습니다.
- 확인한 플랫폼 사실은 **2026-12-11** 기준입니다. 규칙은 바뀌므로 날짜를 함께 적었습니다. 믿지 말고
  다시 확인하세요.

## 직접 돌려보기

무료 Lite는 같은 루브릭의 1차 통과입니다. 프롬프트 1장 + 루브릭 1장 + 샘플 1건, 10분, 이메일 없음.
계획서를 붙이면 판정과 가장 큰 구멍 하나가 나옵니다. 35점에 치명 3건이 나온다면, 다음 할 일은
계획서를 고치는 것이 아니라 킷이 지목한 가장 싼 테스트를 돌리는 것입니다.

---

### 검토에 쓴 출처 (2026-12-11 확인)

| 사실 | 출처 |
|---|---|
| Gumroad 수수료 10%+$0.50, 카드 2.9%+$0.30, Discover 30% | gumroad.com/help/article/66 |
| Discover: 순수령 $100 + 약 3주 심사, 상품은 환불 불가 판매 1건·카테고리·평점 | gumroad.com/help/article/79 |
| Reddit 쇼케이스 카르마 게이트(2026-11-14 공지 ≥50, 2026-11-28 규칙 추적 "100 초과"), 일부 서브레딧 주간 스레드 한정 | 서브레딧 공지 요약·규칙 추적 사이트 |
| Show GN: 가입·이메일 없이 사용, 랜딩 페이지 금지, 제목 형식, 재등록 제한, upvote 요청 금지 | news.hada.io/blog/show |
| Product Hunt: 개인 실명 계정, 회사 계정 불가, 12:01 AM PT | help.producthunt.com |
| AI 툴 디렉토리 유료($49 리뷰비/$437 패키지, 공개 폼 없음) | theresanaiforthat.com/get-featured 외 |

*법률·세무·투자 자문이 아닙니다. 이 문서의 점수는 루브릭을 적용한 검토 결과이며, 실제 고객·매출·후기 수치가 아닙니다.*
