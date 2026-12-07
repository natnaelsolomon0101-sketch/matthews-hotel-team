/**
 * Recomputes every arithmetic figure printed on
 * /hotel-industry/live-in-manager-pay, so no number on that page is
 * hand-typed.
 *
 *   node scripts/check-livein-math.mjs
 *
 * Published inputs, each read at its primary source on 2026-12-07:
 *   - the 5 1/2 percent ceiling on the interest allowance and the fair rental
 *     value cap in the reasonable cost formula (29 CFR 531.3(c));
 *   - the rule that the reasonable cost of lodging enters the regular rate
 *     (29 CFR 778.116, WHD Field Operations Handbook 30c01(c));
 *   - the $7.25 federal minimum wage (29 U.S.C. 206(a)(1)(C));
 *   - the 8-hour sleeping period ceiling and the 5-consecutive-hour
 *     enforcement rule (29 CFR 785.22, FOH 31b);
 *   - the 120-hour and 5-consecutive-day live-in tests (FOH 31b20(b));
 *   - California's $16.90 minimum wage, the $954.43 monthly apartment cap and
 *     the two-thirds-of-ordinary-rental-value rule, all effective January 1,
 *     2026 (IWC Wage Order 5-2001, sections 4(A)(1) and 10(C));
 *   - the $1,409 and $2,515 civil money penalties (29 CFR 578.3) and the
 *     two-year and three-year limitation periods (29 U.S.C. 255(a));
 *   - the 10.00% SBA 7(a) maximum allowable rate on the December 2026 edition
 *     of the Matthews Hotel Markets rate sheet.
 *
 * Every other input (the 86 keys, the $21.00 hourly rate, the 42 clocked
 * hours, 5 night calls of 24 minutes, the $4,200 of operation and
 * maintenance, the $2,600 of depreciation, the $58,000 of depreciated
 * capital, the $1,250 monthly fair rental value and the 8% cap rate) is an
 * assumption of the hypothetical and is labelled as one on the page.
 */
const fails = [];
const money = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
function eq(label, got, want, tol = 0.005) {
  const ok = Math.abs(got - want) <= tol;
  if (!ok) fails.push(`${label}: computed ${got} but page prints ${want}`);
  console.log(`${ok ? "ok  " : "FAIL"} ${label}: ${money(got)} (page: ${money(want)})`);
}

/* ---------------------------------------------------- published constants */
const FED_MIN = 7.25;            // 29 U.S.C. 206(a)(1)(C)
const INTEREST_CAP = 0.055;      // 29 CFR 531.3(c), "not more than 5 1/2 percent"
const CA_MIN = 16.90;            // Wage Order 5-2001 4(A)(1), January 1, 2026
const CA_APT_CAP = 954.43;       // Wage Order 5-2001 10(C), January 1, 2026
const CA_FRACTION = 2 / 3;       // Wage Order 5-2001 10(C)

/* ------------------------------------------------- hypothetical, part A */
const KEYS = 86;
const RATE = 21.00;
const CLOCKED = 42;
const CALLS_PER_WEEK = 5;
const MINUTES_PER_CALL = 24;

const offClockHours = (CALLS_PER_WEEK * MINUTES_PER_CALL) / 60;
eq("A1 off-the-clock hours a week", offClockHours, 2.00);

const actualHours = CLOCKED + offClockHours;
eq("A2 actual hours worked", actualHours, 44.00);

const paid = 40 * RATE + (CLOCKED - 40) * RATE * 1.5;
eq("A3 what the hotel paid", paid, 903.00);

const owedCash = 40 * RATE + (actualHours - 40) * RATE * 1.5;
eq("A4 what cash-only law owes", owedCash, 966.00);

const weeklyShort = owedCash - paid;
eq("A5 weekly shortfall", weeklyShort, 63.00);

const annualShort = weeklyShort * 52;
eq("A6 annual shortfall", annualShort, 3276.00);

eq("A7 two years of back wages", annualShort * 2, 6552.00);
eq("A8 two years doubled under 216(b)", annualShort * 2 * 2, 13104.00);
eq("A9 three years doubled, willful", annualShort * 3 * 2, 19656.00);

/* ------------------------------------------------- hypothetical, part B */
const OPS_MAINT = 4200;
const DEPRECIATION = 2600;
const DEPRECIATED_CAPITAL = 58000;
const FAIR_RENT_MONTH = 1250;

const interestAllowance = INTEREST_CAP * DEPRECIATED_CAPITAL;
eq("B1 maximum interest allowance", interestAllowance, 3190.00);

const reasonableCostYear = OPS_MAINT + DEPRECIATION + interestAllowance;
eq("B2 reasonable cost a year", reasonableCostYear, 9990.00);

const fairRentYear = FAIR_RENT_MONTH * 12;
eq("B3 fair rental value a year", fairRentYear, 15000.00);
if (reasonableCostYear >= fairRentYear) fails.push("B4: the 531.3(c) cap should not bind in this hypothetical");
console.log(`ok   B4 the fair rental value cap does not bind: ${money(reasonableCostYear)} < ${money(fairRentYear)}`);

const creditWeek = reasonableCostYear / 52;
eq("B5 weekly lodging credit", creditWeek, 192.12);

/* ------------------------------------------------- hypothetical, part C */
const straightNoCredit = actualHours * RATE;
eq("C1 straight-time pay, no credit", straightNoCredit, 924.00);

const premiumNoCredit = 0.5 * RATE * (actualHours - 40);
eq("C2 overtime premium, no credit", premiumNoCredit, 42.00);
eq("C3 total owed, no credit", straightNoCredit + premiumNoCredit, 966.00);

const straightWithCredit = straightNoCredit + creditWeek;
eq("C4 straight-time compensation with the credit", straightWithCredit, 1116.12);

const regularRate = straightWithCredit / actualHours;
eq("C5 regular rate with the credit", regularRate, 25.37);

const premiumWithCredit = 0.5 * regularRate * (actualHours - 40);
eq("C6 overtime premium with the credit", premiumWithCredit, 50.73);
eq("C7 total owed with the credit", straightWithCredit + premiumWithCredit, 1166.85);

const extraPremium = premiumWithCredit - premiumNoCredit;
eq("C8 extra premium a week caused by the credit", extraPremium, 8.73);
eq("C9 extra premium a year", extraPremium * 52, 454.09);

const multipleOfFloor = RATE / FED_MIN;
eq("C10 hourly rate as a multiple of $7.25", multipleOfFloor, 2.90, 0.005);

/* ------------------------------------------------- hypothetical, part D */
const CAP_RATE = 0.08;
const valueEffect = annualShort / CAP_RATE;
eq("D1 value of the recurring fix at an 8% cap rate", valueEffect, 40950.00);
eq("D2 value effect per key", valueEffect / KEYS, 476.16);

const carryAtSbaCeiling = annualShort * 2 * 0.10;
eq("D3 annual carry on two years of back wages at 10.00%", carryAtSbaCeiling, 655.20);

/* --------------------------------------------------------- California */
const caTwoThirds = CA_FRACTION * FAIR_RENT_MONTH;
eq("CA1 two thirds of ordinary rental value", caTwoThirds, 833.33);
if (caTwoThirds >= CA_APT_CAP) fails.push("CA2: the Wage Order 5 dollar cap should not bind in this hypothetical");
console.log(`ok   CA2 the $954.43 cap does not bind: ${money(caTwoThirds)} < ${money(CA_APT_CAP)}`);
eq("CA3 California floor as a multiple of the federal floor", CA_MIN / FED_MIN, 2.33, 0.005);

/* ---------------------------------------------------------------- done */
/* ------------------------------------------------- template spec checks */
const { page } = await import("../src/lib/data/answers/hotel-industry/live-in-manager-pay.ts");
const words = (t) => t.replace(/\[\d+\]/g, "").trim().split(/\s+/).filter(Boolean).length;
function is(label, got, want) {
  const ok = got === want;
  if (!ok) fails.push(`${label}: got ${got}, want ${want}`);
  console.log(`${ok ? "ok  " : "FAIL"} ${label}: ${got}`);
}
const answerWords = words(page.answer);
is("answer is 40 to 70 words", answerWords >= 40 && answerWords <= 70, true);
console.log(`     answer word count: ${answerWords}`);
is("title is 60 chars or fewer", page.title.length <= 60, true);
is("description is 155 chars or fewer", page.description.length <= 155, true);
is("3 to 5 takeaways", page.takeaways.length >= 3 && page.takeaways.length <= 5, true);
is("5 to 8 FAQs", page.faq.length >= 5 && page.faq.length <= 8, true);
for (const f of page.faq) {
  const n = words(f.a);
  if (n > 50) fails.push(`FAQ over 50 words (${n}): ${f.q}`);
}
console.log(`ok   every FAQ answer is 50 words or fewer (longest ${Math.max(...page.faq.map((f) => words(f.a)))})`);
is("at least 4 sources", page.sources.length >= 4, true);
is("at least 3 siblings", page.related.siblings.length >= 3, true);
is("single /contact CTA", page.cta.href, "/contact");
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
is("no em-dash in page copy", blob.includes("\u2014"), false);
// geo/05-architecture.md gives the answer-page length as 1,200 to 2,500 words.
// Measured the way the site's own 150 answer pages measure, which is the H2
// section prose: the structured slots (table, worked example, FAQ, takeaways,
// original data point) sit outside it. All 150 live pages fall at or under
// 2,500 on that measure.
const sectionWords = page.sections.reduce(
  (a, s) => a + words(s.h2) + words(s.lead) + words(s.body),
  0,
);
is("section prose is 1,200 to 2,500 words", sectionWords >= 1200 && sectionWords <= 2500, true);
console.log(`     section prose: ${sectionWords} words; whole page including slots: ${words(blob)}`);
const cited = new Set([...blob.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1])));
const listed = new Set(page.sources.map((s) => s.n));
is("every source is cited", [...listed].filter((n) => !cited.has(n)).join(",") || "none", "none");
is("every citation has a source", [...cited].filter((n) => !listed.has(n)).join(",") || "none", "none");

console.log("");
if (fails.length) {
  console.error(`${fails.length} check(s) failed:`);
  for (const f of fails) console.error(`  ${f}`);
  process.exit(1);
}
console.log("all figures and spec checks on /hotel-industry/live-in-manager-pay pass");
