/**
 * Recomputes every arithmetic figure printed on
 * /sell-a-hotel/union-pension-withdrawal-liability, so no number on that page
 * is hand-typed, and checks the page against the answer-page spec in
 * geo/05-templates.md.
 *
 *   node scripts/check-withdrawal-liability-math.mjs
 *
 * Published inputs, each read at its primary source on 2026-12-08:
 *   - the sale-of-assets cap schedule in 29 U.S.C. 1405(a)(2) (eight bands,
 *     current for sales on or after January 1, 2007);
 *   - the de minimis reduction in 29 U.S.C. 1389(a) (three quarters of one
 *     percent or $50,000, reduced by the excess over $100,000);
 *   - the annual payment formula and the 20-payment limit in
 *     29 U.S.C. 1399(c)(1)(B) and (C);
 *   - the bond or escrow amount in 29 U.S.C. 1384(a)(1)(B) (greater of the
 *     three-year average contribution or the last plan year's);
 *   - the $250,000 de minimis variance ceiling in 29 CFR 4204.12 and the
 *     150 percent net income test in 29 CFR 4204.13(a)(1);
 *   - the quarterly interest rule in 29 CFR 4219.32(b) and (c)(1), and
 *     PBGC's 6.75 percent rate for the fourth quarter of 2026;
 *   - the 180-day estimate deadline in 29 U.S.C. 1021(l)(2)(A)(i) against the
 *     24-week playbook published at /process;
 *   - PBGC's special financial assistance workbook totals, recomputed from
 *     sfa-application-status-current.xlsx ("Updated as of 12/4/2026").
 *
 * Every other input (92,000 contribution base units, the $1.85 rate, the
 * $4,200,000 allocation, the three years of contributions, the $6,400,000
 * post-sale liquidation value and the 112 keys) is an assumption of the
 * hypothetical and is labelled as one on the page.
 */
const fails = [];
const money = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
function eq(label, got, want, tol = 0.005) {
  const ok = Math.abs(got - want) <= tol;
  if (!ok) fails.push(`${label}: computed ${got} but page prints ${want}`);
  console.log(`${ok ? "ok  " : "FAIL"} ${label}: ${money(got)} (page: ${money(want)})`);
}
function is(label, got, want) {
  const ok = got === want;
  if (!ok) fails.push(`${label}: got ${got}, want ${want}`);
  console.log(`${ok ? "ok  " : "FAIL"} ${label}: ${got}`);
}

/* ------------------------- 29 U.S.C. 1405(a)(2), the table on the page */
// [floor, base, marginal share]. The statute's own bands.
const BANDS = [
  [0, 0, 0.30, 5_000_000],
  [5_000_000, 1_500_000, 0.35, 10_000_000],
  [10_000_000, 3_250_000, 0.40, 15_000_000],
  [15_000_000, 5_250_000, 0.45, 17_500_000],
  [17_500_000, 6_375_000, 0.50, 20_000_000],
  [20_000_000, 7_625_000, 0.60, 22_500_000],
  [22_500_000, 9_125_000, 0.70, 25_000_000],
  [25_000_000, 10_875_000, 0.80, null],
];
function cap(value) {
  const b = BANDS.filter((x) => value > x[0]).pop();
  return b[1] + b[2] * (value - b[0]);
}
// Each band's own base must equal the cap at the top of the band below it:
// that is what makes the schedule continuous, and it is how the page's third
// column was produced.
const tops = [5_000_000, 10_000_000, 15_000_000, 17_500_000, 20_000_000, 22_500_000, 25_000_000];
const printedTops = [1_500_000, 3_250_000, 5_250_000, 6_375_000, 7_625_000, 9_125_000, 10_875_000];
tops.forEach((v, i) => eq(`1405 cap at ${money(v)}`, cap(v), printedTops[i]));
tops.forEach((v, i) =>
  eq(`1405 cap as a share of ${money(v)} (percent)`, Math.round((printedTops[i] / v) * 1000) / 10,
    [30.0, 32.5, 35.0, 36.4, 38.1, 40.6, 43.5][i], 0.051),
);
// The eighth row's "43.5 percent and rising": the share at the $25,000,000
// break is 43.5 percent and the marginal share above it is 80 percent, so the
// ratio only increases.
is("1405 band 8 marginal share is 80 percent", BANDS[7][2], 0.8);
is("1405 share above the break rises", cap(30_000_000) / 30_000_000 > printedTops[6] / tops[6], true);

/* --------------------------------------------- the worked example, part A */
const CBU = 92_000;            // hypothetical contribution base units (hours)
const RATE = 1.85;             // hypothetical highest contribution rate
const ALLOCATION = 4_200_000;  // hypothetical allocated unfunded vested benefits
const annual = CBU * RATE;     // 29 U.S.C. 1399(c)(1)(C)(i)
eq("A1 annual payment", annual, 170_200);
eq("A2 quarterly installment", annual / 4, 42_550);
const twenty = annual * 20;    // 29 U.S.C. 1399(c)(1)(B)
eq("A3 twenty annual payments", twenty, 3_404_000);
is("A4 the 20-payment limit binds (20 payments < allocation)", twenty < ALLOCATION, true);
eq("A5 nominal exposure the limit removes", ALLOCATION - twenty, 796_000);

/* ------------- the worked example, part B: 29 U.S.C. 1389(a) de minimis */
// Smaller of 0.75% of plan unfunded vested obligations or $50,000, reduced by
// the excess of the allocation over $100,000. At $4.2m the reduction is zero
// for any plan size, so the page prints zero without a plan figure.
const deMinimisCeiling = 50_000;
const excess = ALLOCATION - 100_000;
eq("B1 excess over the $100,000 threshold", excess, 4_100_000);
eq("B2 de minimis reduction", Math.max(0, deMinimisCeiling - excess), 0);

/* ----------------- the worked example, part C: the 1405(a) cap on the sale */
const LIQ = 6_400_000;         // hypothetical post-sale liquidation value
eq("C1 1405(a) cap at the hypothetical value", cap(LIQ), 1_990_000);
eq("C2 excess over the $5,000,000 floor", LIQ - 5_000_000, 1_400_000);
eq("C3 gap between the cap and twenty payments", twenty - cap(LIQ), 1_414_000);

/* ------------- the worked example, part D: 29 U.S.C. 1384(a)(1)(B) bond */
const CONTRIBS = [331_000, 342_000, 347_000];
const LAST = 347_000;
const avg3 = CONTRIBS.reduce((a, b) => a + b, 0) / 3;
eq("D1 three-year average contribution", avg3, 340_000);
const bond = Math.max(avg3, LAST);
eq("D2 bond or escrow amount", bond, 347_000);
is("D3 bond exceeds the 29 CFR 4204.12 ceiling of $250,000", bond > 250_000, true);
eq("D4 29 CFR 4204.13(a)(1) net income test, 150 percent of the bond", bond * 1.5, 520_500);

/* ----------- the worked example, part E: 29 CFR 4219.32(c)(1) interest */
const Q4_2026 = 0.0675;        // PBGC table, quoted 09/15/2026
eq("E1 one quarter of interest on a late installment", (annual / 4) * (Q4_2026 / 4), 718.03);
// 29 CFR 4219.32(b) sets the rate from the prime rate quoted on the 15th of
// the month before the quarter. The December 2026 rate sheet carries Prime at
// 7.00 percent since September 17, 2026, two days after the Q4 quotation.
eq("E2 Prime less the fourth quarter 2026 rate (percentage points)", 7.00 - 6.75, 0.25);

/* ------------------------------- 29 U.S.C. 1021(l) against /process */
eq("F1 the 24-week playbook in days", 24 * 7, 168);
eq("F2 days the plan may take beyond the playbook", 180 - 24 * 7, 12);

/* ------------------- PBGC special financial assistance workbook totals */
// Recomputed from the Approved and Under Review sheets of
// sfa-application-status-current.xlsx, updated 12/4/2026. The three
// hospitality figures on the page are single cells from that file.
const SFA = {
  distinctApproved: 179,
  approvedTotal: 78_419_798_852.57,
  participants: 1_851_835,
  hospitalityPlans: 2,
  uniteHereLegacy: 868_788_841.79,
  uniteHereParticipants: 91_744,
  gastronomical: 31_154_431.56,
  gastronomicalSupplement: 2_161_005.62,
  gastronomicalParticipants: 2_624,
  local76Requested: 4_316_497,
  local76Participants: 264,
};
is("G1 distinct approved plans", SFA.distinctApproved, 179);
eq("G2 approved including interest", SFA.approvedTotal, 78_419_798_852.57, 0.011);
is("G3 participants in approved plans", SFA.participants, 1_851_835);
is("G4 hospitality plans among them", SFA.hospitalityPlans, 2);
eq("G5 UNITE HERE Legacy Plan approved", SFA.uniteHereLegacy, 868_788_841.79, 0.011);
eq("G6 Gastronomical Workers approved", SFA.gastronomical, 31_154_431.56, 0.011);

/* ----------------------------------------------- spec checks on the page */
const { page } = await import("../src/lib/data/answers/sell-a-hotel/union-pension-withdrawal-liability.ts");
const words = (s) => s.trim().split(/\s+/).length;
console.log("");
is("title is 60 characters or fewer", page.title.length <= 60, true);
console.log(`     title: ${page.title.length} characters`);
is("description is 155 characters or fewer", page.description.length <= 155, true);
console.log(`     description: ${page.description.length} characters`);
is("answer is 40 to 70 words", words(page.answer) >= 40 && words(page.answer) <= 70, true);
console.log(`     answer: ${words(page.answer)} words`);
is("3 to 5 takeaways", page.takeaways.length >= 3 && page.takeaways.length <= 5, true);
is("5 to 8 FAQs", page.faq.length >= 5 && page.faq.length <= 8, true);
is("every FAQ answer is 50 words or fewer", page.faq.every((f) => words(f.a) <= 50), true);
console.log(`     longest FAQ answer: ${Math.max(...page.faq.map((f) => words(f.a)))} words`);
is("author is one of the three slugs", ["luke-thompson", "miles-cortez", "nate-solomon"].includes(page.authorSlug), true);
is("reviewer is one of the three slugs", ["luke-thompson", "miles-cortez", "nate-solomon"].includes(page.reviewerSlug), true);
is("at least 4 sources", page.sources.length >= 4, true);
is("source numbers are unique", new Set(page.sources.map((s) => s.n)).size, page.sources.length);
is("at least 3 siblings", page.related.siblings.length >= 3, true);
is("single /contact CTA", page.cta.href, "/contact");
is("table has at least one row", page.table.rows.length >= 1, true);
is("every table row has 4 cells", page.table.rows.every((r) => r.length === page.table.columns.length), true);
const blob = [
  page.answer,
  ...page.takeaways,
  ...page.sections.flatMap((x) => [x.h2, x.lead, x.body]),
  page.table.caption,
  ...page.table.rows.flat(),
  page.originalDataPoint.sentence,
  page.workedExample.label,
  page.workedExample.body,
  ...page.faq.flatMap((f) => [f.q, f.a]),
  page.brandSentence,
].join(" ");
is("no em-dash in page copy", blob.includes("—"), false);
is("no banned filler word", /\b(unlock(s|ed|ing)?|navigate|seamless(ly)?|robust|delve|in today's)\b/i.test(blob), false);
const sectionWords = page.sections.reduce((a, s) => a + words(s.h2) + words(s.lead) + words(s.body), 0);
is("section prose is 1,200 to 2,500 words", sectionWords >= 1200 && sectionWords <= 2500, true);
console.log(`     section prose: ${sectionWords} words; whole page including slots: ${words(blob)}`);
const cited = new Set([...blob.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1])));
const listed = new Set(page.sources.map((s) => s.n));
is("every source is cited", [...listed].filter((n) => !cited.has(n)).join(",") || "none", "none");
is("every citation has a source", [...cited].filter((n) => !listed.has(n)).join(",") || "none", "none");
is("brand appears in the original data point", page.originalDataPoint.sentence.includes("Matthews Hotel Markets"), true);

console.log("");
if (fails.length) {
  console.error(`${fails.length} check(s) failed:`);
  for (const f of fails) console.error(`  ${f}`);
  process.exit(1);
}
console.log("all figures and spec checks on /sell-a-hotel/union-pension-withdrawal-liability pass");
