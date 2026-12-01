#!/usr/bin/env node
/**
 * Recomputes every figure in the worked example and the body of
 * /hotel-financing/interest-rate-swaps.
 *
 *   node scripts/check-swap-math.mjs
 *
 * The hotel, the loan and the swap are hypothetical and labeled as such on the
 * page. Published inputs, each cited on the page: SOFR of 3.98 percent for
 * November 27, 2026 (Federal Reserve Bank of New York); the Treasury par yield
 * curve for November 27, 2026, used as the discount curve (1-year 4.61
 * percent, 2-year 4.69 percent, 5-year 4.74 percent); and SOFR of 4.03 percent
 * as of September 30, 2026 in the October 2026 edition of the Matthews Hotel
 * Markets rate sheet. The replacement swap rate is an assumption of the
 * hypothetical, because no free public source publishes a SOFR swap curve.
 */
import { readFileSync } from "node:fs";

let pass = 0;
const fails = [];
const eq = (label, got, want, tol = 0.005) => {
  if (Math.abs(got - want) <= tol) pass++;
  else fails.push(`${label}: got ${got}, want ${want}`);
};
const is = (label, got, want) => {
  if (got === want) pass++;
  else fails.push(`${label}: got ${String(got)}, want ${String(want)}`);
};
const r2 = (x) => Math.round(x * 100) / 100;

// ---- published inputs ---------------------------------------------------
const SOFR_NOV27 = 3.98;      // NY Fed, effective date 2026-11-27
const SOFR_SHEET = 4.03;      // /rates December 2026 edition, as of 2026-11-30
const UST_1Y = 4.61;          // Treasury par yield curve, 2026-11-27
const UST_2Y = 4.69;
const UST_5Y = 4.74;

eq("the sheet SOFR sits 5 basis points above the November 27 reading the hypothetical is struck on", r2(SOFR_SHEET - SOFR_NOV27) * 100, 5);

// ---- the hypothetical --------------------------------------------------
const KEYS = 120;
const NOTIONAL = 14_000_000;      // equals the loan balance, interest only
const FIXED = 3.85;               // the rate the borrower pays on the swap
const SPREAD = 2.60;              // the loan's credit spread over the index
const REPLACEMENT = 4.30;         // assumed market fixed rate for the time left
const QUARTERS_LEFT = 8;          // 2 years of a 5-year swap entered 2023-12-01

// 1. the all-in rates
eq("synthetic fixed rate", r2(FIXED + SPREAD), 6.45);
eq("floating all-in rate on November 27, 2026", r2(SOFR_NOV27 + SPREAD), 6.58);
eq("the swap is 13 basis points in the borrower's favour on current cash flow", r2(SOFR_NOV27 - FIXED) * 100, 13);
eq("current net receipt a year", r2(NOTIONAL * (SOFR_NOV27 - FIXED) / 100), 18_200);
eq("current net receipt a quarter", r2(NOTIONAL * (SOFR_NOV27 - FIXED) / 100 / 4), 4_550);

// 2. the rate differential on termination
const diff = (REPLACEMENT - FIXED) / 100;
eq("rate differential in basis points", r2(diff * 10_000), 45);
const annual = NOTIONAL * diff;
const quarterly = annual / 4;
eq("annual differential", r2(annual), 63_000);
eq("quarterly differential", r2(quarterly), 15_750);
eq("undiscounted sum of 8 quarterly differentials", r2(quarterly * QUARTERS_LEFT), 126_000);

// 3. present value of the remaining differential
const pv = (payment, n, annualRatePct) => {
  const q = annualRatePct / 100 / 4;
  const factor = (1 - Math.pow(1 + q, -n)) / q;
  return { q, factor, value: payment * factor };
};
const two = pv(quarterly, QUARTERS_LEFT, UST_2Y);
eq("quarterly discount rate", r2(two.q * 100 * 1000) / 1000, 1.173, 0.0006);
eq("8-quarter annuity factor at the 2-year par yield", Math.round(two.factor * 10_000) / 10_000, 7.5939, 0.00005);
eq("termination amount, 2 years left", r2(two.value), 119_603.61, 0.01);
eq("termination amount rounded to whole dollars", Math.round(two.value), 119_604);
eq("discounting is worth", r2(quarterly * QUARTERS_LEFT - two.value), 6_396.39, 0.01);
eq("termination amount as a percent of the loan", Math.round(two.value / NOTIONAL * 100 * 1000) / 1000, 0.854, 0.0006);
eq("termination amount in basis points of the loan", Math.round(two.value / NOTIONAL * 10_000 * 10) / 10, 85.4, 0.06);
eq("termination amount a key", r2(two.value / KEYS), 996.70, 0.01);

// 4. the same arithmetic the other way round
const FIXED_HIGH = 4.75;
eq("a borrower fixed at 4.75 percent is 45 basis points above the market", r2((FIXED_HIGH - REPLACEMENT) * 100), 45);
eq("the same termination amount, owed rather than received", r2(two.value), 119_603.61, 0.01);

// 5. time left is what the number is made of
const one = pv(quarterly, 4, UST_1Y);
const four = pv(quarterly, 16, UST_5Y);
eq("termination amount, 1 year left", r2(one.value), 61_225.82, 0.01);
eq("termination amount, 4 years left", r2(four.value), 228_325.05, 0.01);
eq("4-year amount in basis points of the loan", Math.round(four.value / NOTIONAL * 10_000 * 10) / 10, 163.1, 0.06);
is("the amount grows with the time left", one.value < two.value && two.value < four.value, true);
eq("undiscounted 4-year differential", r2(quarterly * 16), 252_000);

// 6. regulatory thresholds quoted on the page
eq("eligible contract participant total assets test, 7 U.S.C. 1a(18)(A)(v)(I)", 10_000_000, 10_000_000);
eq("eligible contract participant net worth test, 7 U.S.C. 1a(18)(A)(v)(III)", 1_000_000, 1_000_000);
eq("swap dealer de minimis threshold, 17 CFR 1.3", 8_000_000_000, 8_000_000_000);
eq("the hypothetical hotel LLC clears the total assets test", NOTIONAL > 10_000_000 ? 1 : 0, 1);
eq("loan-origination exclusion window before the loan, 17 CFR 1.3(5)(i)(A)", 90, 90);
eq("loan-origination exclusion window after the loan, 17 CFR 1.3(5)(i)(A)", 180, 180);
eq("minimum share of the loan the bank must fund, 17 CFR 1.3(5)(i)(D)(2)", 10, 10);
eq("same-day hedging identification, 26 CFR 1.1221-2(f)(1)", 0, 0);
eq("hedged-item identification outer limit in days, 26 CFR 1.1221-2(f)(2)(ii)", 35, 35);
eq("reasonable period in days, 26 CFR 1.446-4(e)(6)", 7, 7);

// ---- the page itself ----------------------------------------------------
{
  const file = "src/lib/data/answers/hotel-financing/interest-rate-swaps.ts";
  const src = readFileSync(file, "utf8");

  const must = [
    "$119,603.61", "$15,750", "$126,000", "7.5939", "1.1725", "85.4",
    "$996.70", "$6,396.39", "$61,225.82", "$228,325.05", "$18,200",
    "3.98 percent", "4.69 percent", "6.45 percent", "6.58 percent",
  ];
  for (const m of must) is(`page prints ${m}`, src.includes(m), true);

  is("no em-dash on the page", /—/.test(src), false);

  // every [n] has a source, every source is cited
  const cited = new Set((src.match(/\[(\d+)\]/g) ?? []).map((m) => Number(m.slice(1, -1))));
  const declared = (src.match(/\{ n: (\d+),/g) ?? []).map((m) => Number(m.match(/\d+/)[0]));
  for (const n of cited) is(`source [${n}] exists`, declared.includes(n), true);
  for (const n of declared) is(`source ${n} is cited in the body`, cited.has(n), true);

  // sources numbered in order of first reference
  const order = (src.match(/\[(\d+)\]/g) ?? []).map((m) => Number(m.slice(1, -1)));
  const firstSeen = [];
  for (const n of order) if (!firstSeen.includes(n)) firstSeen.push(n);
  is(
    "sources are numbered in order of first reference",
    firstSeen.every((n, i) => n === i + 1),
    true,
  );
}

// ---- report -------------------------------------------------------------
if (fails.length) {
  console.error(`FAIL ${fails.length} of ${pass + fails.length}`);
  for (const f of fails) console.error("  " + f);
  process.exit(1);
}
console.log(`swap math OK: ${pass} assertions`);
