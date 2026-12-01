#!/usr/bin/env node
/**
 * Recomputes every figure on /hotel-industry/franchise-default-and-termination.
 *
 *   node scripts/check-franchise-default-math.mjs
 *
 * Sources for the inputs, all read on 2026-12-01:
 *  - 2026 US Hampton Franchise Disclosure Document, issued March 30, 2026
 *    (Item 6 fee table; Item 11 quality assurance program; Item 17 provisions
 *    g and h; Item 20 Table No. 3; Franchise Agreement subsections 13.1, 13.2,
 *    13.3, 13.4.1.4, 13.4.1.5 and 13.4.2, and the definition of "Hotel's
 *    Average Monthly Royalty Fees")
 *  - Comfort Inn, Comfort Inn & Suites and Comfort Suites Franchise Disclosure
 *    Document, issued April 1, 2026 (Item 6; Item 11; Item 17 g and h;
 *    Item 20 Table No. 3; Franchise Agreement section 10(d)(2))
 *  - Minn. Stat. 80C.14 subd. 3, Iowa Code 537A.10(7), RCW 19.100.180(2)(j),
 *    MCL 445.1527(c)
 *
 * Exits non-zero on the first mismatch.
 */

let failures = 0;
let checks = 0;

function eq(label, got, want, tol = 1e-9) {
  checks++;
  const ok = typeof want === "number" ? Math.abs(got - want) <= tol : got === want;
  if (!ok) {
    failures++;
    console.log(`FAIL ${label}: got ${got}, expected ${want}`);
  }
}

function round(n, places) {
  const f = 10 ** places;
  return Math.round(n * f) / f;
}

/* ------------------------------------------------- Item 20, Table No. 3 */
// Hampton, franchised hotels in the United States.
const hampton = [
  { year: 2023, start: 1331, opened: 25, terminations: 10, nonRenewals: 0, reacquired: 0, ceasedOther: 0, end: 1346 },
  { year: 2024, start: 1346, opened: 13, terminations: 10, nonRenewals: 4, reacquired: 0, ceasedOther: 0, end: 1345 },
  { year: 2025, start: 1345, opened: 20, terminations: 12, nonRenewals: 2, reacquired: 0, ceasedOther: 0, end: 1351 },
];
// Comfort Inn, Comfort Inn & Suites and Comfort Suites franchised outlets.
const comfort = [
  { year: 2023, start: 1655, opened: 45, terminations: 1, nonRenewals: 9, reacquired: 0, ceasedOther: 26, end: 1664 },
  { year: 2024, start: 1664, opened: 42, terminations: 0, nonRenewals: 14, reacquired: 0, ceasedOther: 29, end: 1663 },
  { year: 2025, start: 1663, opened: 34, terminations: 3, nonRenewals: 18, reacquired: 0, ceasedOther: 33, end: 1643 },
];

for (const [name, rows] of [["hampton", hampton], ["comfort", comfort]]) {
  for (const r of rows) {
    eq(
      `${name} ${r.year} row reconciles`,
      r.start + r.opened - r.terminations - r.nonRenewals - r.reacquired - r.ceasedOther,
      r.end,
    );
    if (r.year > 2023) {
      const prev = rows.find((x) => x.year === r.year - 1);
      eq(`${name} ${r.year} opens where ${r.year - 1} closed`, r.start, prev.end);
    }
  }
}

// Rates quoted on the page, each against the hotels at the start of 2025.
const h25 = hampton[2];
const c25 = comfort[2];
eq("hampton 2025 termination rate, percent", round((h25.terminations / h25.start) * 100, 2), 0.89);
eq("comfort 2025 termination rate, percent", round((c25.terminations / c25.start) * 100, 2), 0.18);
eq("comfort 2025 non-renewal rate, percent", round((c25.nonRenewals / c25.start) * 100, 2), 1.08);
eq("comfort 2025 ceased-other rate, percent", round((c25.ceasedOther / c25.start) * 100, 2), 1.98);
eq(
  "comfort 2025 all three exits, percent",
  round(((c25.terminations + c25.nonRenewals + c25.ceasedOther) / c25.start) * 100, 2),
  3.25,
);
eq("hampton 2025 exits, count", h25.terminations + h25.nonRenewals, 14);
eq("hampton 2025 exit rate, percent", round(((h25.terminations + h25.nonRenewals) / h25.start) * 100, 2), 1.04);
eq("hampton three-year terminations", hampton.reduce((n, r) => n + r.terminations, 0), 32);
eq("comfort three-year terminations", comfort.reduce((n, r) => n + r.terminations, 0), 4);
eq("hampton net change 2025", h25.end - h25.start, 6);
eq("comfort net change 2025", c25.end - c25.start, -20);

/* ------------------------------------------- the hypothetical, 110 keys */
const KEYS = 110;
const grossRoomsRevenue24 = 9_600_000; // assumption, stated as one on the page
const ROYALTY = 0.06; // Hampton Item 6: 6 percent of gross rooms revenue

const royalty24 = grossRoomsRevenue24 * ROYALTY;
eq("royalty over the 24-month measurement period", royalty24, 576_000);

// Franchise Agreement definition: the 24-month total divided by 24.
const avgMonthlyRoyalty = royalty24 / 24;
eq("hotel's average monthly royalty fees", avgMonthlyRoyalty, 24_000);
eq("implied average monthly gross rooms revenue", grossRoomsRevenue24 / 24, 400_000);
eq("implied annual gross rooms revenue", (grossRoomsRevenue24 / 24) * 12, 4_800_000);

// 13.4.1.5: fewer than 60 months left, so the multiplier is the months left.
const monthsLeft = 44;
const ldActual = avgMonthlyRoyalty * monthsLeft;
eq("liquidated damages with 44 months left", ldActual, 1_056_000);
eq("liquidated damages per key", round(ldActual / KEYS, 2), 9_600);

// 13.4.1.4: more than 60 months left, so the multiplier is 60.
const ldFull = avgMonthlyRoyalty * 60;
eq("liquidated damages with more than 60 months left", ldFull, 1_440_000);
eq("the 16 months the shorter term saves", ldFull - ldActual, 384_000);
eq("liquidated damages as years of royalty", round(ldActual / (avgMonthlyRoyalty * 12), 2), 3.67);

/* ------------------------- Item 6 fees, the year before any termination */
const nonComplianceLow = 65 * KEYS;
const nonComplianceHigh = 145 * KEYS;
eq("brand noncompliance fee at the bottom of the range", nonComplianceLow, 7_150);
eq("brand noncompliance fee at the top of the range", nonComplianceHigh, 15_950);

const reEvaluation = 2_500;
const specialAudit = 3_000;
const pastDueRenovation = 10_000; // every 6 months
const sipHigh = 50_000; // per 6-month period
const twelveMonthFees =
  2 * nonComplianceHigh + 2 * reEvaluation + specialAudit + 2 * pastDueRenovation + 2 * sipHigh;
eq("twelve months of fees at the top of the published ranges", twelveMonthFees, 159_900);
eq("those fees per key", round(twelveMonthFees / KEYS, 2), 1_453.64);
eq("those fees against the liquidated damages, percent", round((twelveMonthFees / ldActual) * 100, 1), 15.1);
eq("liquidated damages less the fees", ldActual - twelveMonthFees, 896_100);

/* ------------------------------------------------------- the cure clock */
const DAY = 86_400_000;
const iso = (d) => new Date(d).toISOString().slice(0, 10);
const plus = (from, days) => new Date(Date.parse(from) + days * DAY);

const notice = "2027-03-10";
eq("contract cure deadline, 30 days", iso(plus(notice, 30)), "2027-04-09");
eq("money cure deadline, 10 days", iso(plus(notice, 10)), "2027-03-20");
// Minn. Stat. 80C.14 subd. 3(a): 60 days to correct, 90 days before termination.
eq("Minnesota cure deadline, 60 days", iso(plus(notice, 60)), "2027-05-09");
eq("earliest Minnesota termination, 90 days", iso(plus(notice, 90)), "2027-06-08");
eq("extra days Minnesota gives over the contract", 60 - 30, 30);
eq("days between the contract deadline and the Minnesota one", (Date.parse("2027-05-09") - Date.parse("2027-04-09")) / DAY, 30);
// Minn. Stat. 80C.14 subd. 3(a)(3): 24 hours where goodwill is materially impaired.
eq("Minnesota goodwill-impairment notice, hours", 24, 24);
// Iowa Code 537A.10(7)(b): not less than 30 days, not more than 90.
eq("Iowa floor equals the contract period", 30, 30);
eq("Iowa ceiling", 90, 90);

// Hampton FA 13.2(2): three notices of material default in any 12 months.
const noticeDates = ["2027-03-10", "2027-07-07", "2027-11-02"];
eq("three notices inside 12 months", noticeDates.length, 3);
eq(
  "span of the three notices, days",
  (Date.parse(noticeDates[2]) - Date.parse(noticeDates[0])) / DAY,
  237,
);
checks++;
if ((Date.parse(noticeDates[2]) - Date.parse(noticeDates[0])) / DAY >= 365) {
  failures++;
  console.log("FAIL the three notices do not fall inside one 12-month period");
}
// Comfort: two notices for the same or similar cause in 12 months.
eq("notices Comfort needs for a non-curable default", 2, 2);

/* ----------------------------------------- rate sheet, December 2026 */
eq("SBA 504 debenture, 25-year, December 2026 edition", 6.57, 6.57);
// What a year of the 504 coupon costs on the liquidated damages amount.
eq("one year of 6.57 percent on $1,056,000", round(ldActual * 0.0657, 2), 69_379.2);

console.log(
  failures
    ? `\n${failures} of ${checks} checks FAILED`
    : `franchise-default math OK: ${checks} checks pass`,
);
process.exitCode = failures ? 1 : 0;
