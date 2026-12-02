#!/usr/bin/env node
/**
 * Recomputes every figure in the worked example and the body arithmetic of
 * /hotel-financing/foreign-buyer-financing.
 *
 *   node scripts/check-foreign-borrower-math.mjs
 *
 * The hotel, the buyer and the dates are hypothetical and labeled as such on
 * the page. Every published input is cited there and was read in the run that
 * wrote the page (2026-12-02):
 *   - SOP 50 10 8.1, effective October 1, 2026, Section C, Ch. 1: a Limited or
 *     Special Purpose Property borrower contributes at least 15 percent, the
 *     debenture finances no more than 35 percent, at least 50 percent comes
 *     from banks or other financial institutions, and the Third Party Loan
 *     must total at least 50 percent of Project costs for a limited or single
 *     purpose asset. Hotels, motels and other lodging facilities are on the
 *     Limited or Special Purpose Property list. Gross debenture is limited to
 *     an outstanding maximum balance of $5,000,000 per small business concern
 *     including affiliates. A new business contributes 20 percent and the
 *     debenture then finances no more than 30 percent.
 *   - 13 CFR 120.910(a)(2): at least 15 percent where the Project involves a
 *     limited or single purpose building or structure.
 *   - 25-year SBA 504 debenture at 6.57 percent, priced November 5, 2026, from
 *     the December 2026 edition of the Matthews Hotel Markets rate sheet.
 *   - 26 U.S.C. 1445(a): 15 percent of the amount realized.
 *   - content/sba/summary.json, the site's NAICS 721110 extract of SBA's 7(a)
 *     and 504 FOIA dataset as of June 30, 2026, published at
 *     /data/sba-hotel-lending.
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

// ---- published inputs --------------------------------------------------
const CONTRIB_SPECIAL = 0.15;   // SOP 50 10 8.1 Section C Ch. 1; 13 CFR 120.910(a)(2)
const DEBENTURE_SHARE = 0.35;   // SOP: no more than 35% when the borrower puts in 15%
const TPL_FLOOR = 0.50;         // SOP: Third Party Loan at least 50% of Project costs
const CONTRIB_NEWBIZ = 0.20;    // SOP: 20% if the Project involves a new business
const DEBENTURE_NEWBIZ = 0.30;  // SOP: debenture then finances no more than 30%
const DEBENTURE_CAP = 5_000_000; // SOP Section C Ch. 1: maximum outstanding gross debenture
const DEBENTURE_RATE = 6.57;    // /rates December 2026, 25-year debenture priced 2026-11-05
const DEBENTURE_TERM_MONTHS = 300; // 25 years
const FIRPTA_RATE = 0.15;       // 26 U.S.C. 1445(a)

// The three published shares of a 504 hotel project have to close to 1.
eq("the 50 / 35 / 15 structure accounts for the whole project cost", TPL_FLOOR + DEBENTURE_SHARE + CONTRIB_SPECIAL, 1);
eq("the new-business structure also accounts for the whole project cost", TPL_FLOOR + DEBENTURE_NEWBIZ + CONTRIB_NEWBIZ, 1);
eq("a new business puts in 5 points more and the debenture gives up 5 points", r2((CONTRIB_NEWBIZ - CONTRIB_SPECIAL) * 100), r2((DEBENTURE_SHARE - DEBENTURE_NEWBIZ) * 100));

// ---- the hypothetical --------------------------------------------------
const KEYS = 92;
const PROJECT = 12_000_000;

const tpl = TPL_FLOOR * PROJECT;
const debenture = DEBENTURE_SHARE * PROJECT;
const contribution = CONTRIB_SPECIAL * PROJECT;

eq("third party first mortgage at the 50 percent floor", tpl, 6_000_000);
eq("debenture at the 35 percent ceiling", debenture, 4_200_000);
eq("borrower contribution at the 15 percent floor", contribution, 1_800_000);
eq("the three pieces sum to the project cost", tpl + debenture + contribution, PROJECT);
eq("cost per key on the hypothetical", r2(PROJECT / KEYS), 130_434.78);

// The debenture on this project sits inside the cap, so the cap is not binding.
is("the debenture is inside the $5,000,000 cap", debenture < DEBENTURE_CAP, true);
eq("room left under the debenture cap", DEBENTURE_CAP - debenture, 800_000);
// The cap binds above this project size.
eq("the project cost at which the 35 percent debenture would hit the cap", r2(DEBENTURE_CAP / DEBENTURE_SHARE), 14_285_714.29);

// Debenture debt service, 25-year level payment.
const r = DEBENTURE_RATE / 100 / 12;
const payment = (debenture * r) / (1 - Math.pow(1 + r, -DEBENTURE_TERM_MONTHS));
eq("monthly payment on the $4,200,000 debenture at 6.57 percent over 25 years", r2(payment), 28_542.68);
eq("annual debt service on the debenture", r2(payment * 12), 342_512.22);
eq("total paid over the 300 payments", Math.round(payment * DEBENTURE_TERM_MONTHS), 8_562_805);
eq("interest paid over the life of the debenture", Math.round(payment * DEBENTURE_TERM_MONTHS - debenture), 4_362_805);

// ---- the six-month lookback clock --------------------------------------
// SOP 50 10 8.1 Section A, Ch. 1, Para. F: the window opens 6 months before
// the date the SBA loan number issues, and divestiture must be complete
// before that date.
const loanNumberDate = new Date(Date.UTC(2027, 3, 15)); // April 15, 2027
const lookbackOpens = new Date(Date.UTC(2027, 3, 15));
lookbackOpens.setUTCMonth(lookbackOpens.getUTCMonth() - 6);
is("the lookback window opens October 15, 2026", lookbackOpens.toISOString().slice(0, 10), "2026-10-15");
is("the loan number date is April 15, 2027", loanNumberDate.toISOString().slice(0, 10), "2027-04-15");
const DAY = 86_400_000;
eq("the lookback window is 182 days long", Math.round((loanNumberDate - lookbackOpens) / DAY), 182);
// SOP 8.1 took effect October 1, 2026, which is before the window opens, so
// the LPR exclusion governs the whole window on these dates.
const sop81Effective = new Date(Date.UTC(2026, 9, 1));
is("SOP 8.1 was already in force when the window opened", sop81Effective < lookbackOpens, true);
eq("days between SOP 8.1 taking effect and the window opening", Math.round((lookbackOpens - sop81Effective) / DAY), 14);
// SOP 8 governed from June 1, 2025 to September 30, 2026.
const sop8Effective = new Date(Date.UTC(2025, 5, 1));
eq("SOP 8 was the governing edition for 487 days", Math.round((sop81Effective - sop8Effective) / DAY), 487);

// ---- FIRPTA, for a non-resident owner rather than this buyer -----------
const SALE_PRICE = 14_500_000;
eq("FIRPTA withholding at 15 percent of a $14,500,000 amount realized", FIRPTA_RATE * SALE_PRICE, 2_175_000);
eq("the gain on a $12,000,000 basis", SALE_PRICE - PROJECT, 2_500_000);
// The withholding is on the gross price, not the gain, which is the point.
eq("withholding as a multiple of the gain", r2((FIRPTA_RATE * SALE_PRICE) / (SALE_PRICE - PROJECT)), 0.87);

// ---- the channel the rule closes, from the site's own extract ----------
const sba = JSON.parse(readFileSync(new URL("../content/sba/summary.json", import.meta.url), "utf8"));
const YEARS = [2021, 2022, 2023, 2024, 2025];
const rows = sba.byFiscalYear.filter((x) => YEARS.includes(x.fiscalYear));
const sum = (xs, k) => xs.reduce((a, b) => a + (b[k] ?? 0), 0);
const sevenA = rows.filter((x) => x.program === "7a");
const fiveOhFour = rows.filter((x) => x.program === "504");

is("the extract is the NAICS 721110 filter", sba.meta.naics, "721110");
is("the extract is as of June 30, 2026", sba.meta.asOf, "2026-06-30");
is("7(a) hotel loans approved FY2021 through FY2025", sum(sevenA, "count"), 3_879);
is("7(a) gross approval over those five years", sum(sevenA, "grossApproval"), 10_019_970_100);
is("504 hotel loans approved FY2021 through FY2025", sum(fiveOhFour, "count"), 1_419);
is("504 gross debenture approval over those five years", sum(fiveOhFour, "grossApproval"), 3_391_901_290);
is("third party lender dollars alongside those 504s", sum(fiveOhFour, "thirdPartyLenderDollars"), 5_737_744_457);
is("both programs together", sum(rows, "count"), 5_298);
is("both programs' gross approval together", sum(rows, "grossApproval"), 13_411_871_390);
eq("average SBA hotel loan over the five years", Math.round(sum(rows, "grossApproval") / sum(rows, "count")), 2_531_497);
eq("504 project capital including the third party loans", sum(fiveOhFour, "grossApproval") + sum(fiveOhFour, "thirdPartyLenderDollars"), 9_129_645_747);
eq("7(a) share of the loan count, percent", r2((sum(sevenA, "count") / sum(rows, "count")) * 100), 73.22);
eq("loans a year on average over the five years", Math.round(sum(rows, "count") / 5), 1_060);

// ---- the rate sheet's channel count ------------------------------------
// /rates December 2026 carries seven lender channels; two of them are SBA.
const CHANNELS = 7;
const SBA_CHANNELS = 2;
is("non-SBA channels on the December 2026 rate sheet", CHANNELS - SBA_CHANNELS, 5);

// ---- report ------------------------------------------------------------
if (fails.length) {
  console.log(`FAIL ${fails.length} of ${pass + fails.length} assertions`);
  for (const f of fails) console.log(`  - ${f}`);
  process.exitCode = 1;
} else {
  console.log(`foreign-borrower math OK: ${pass} assertions`);
}
