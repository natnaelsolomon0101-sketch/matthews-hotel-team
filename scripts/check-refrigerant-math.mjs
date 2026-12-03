#!/usr/bin/env node
/**
 * Recomputes every number on /hotel-industry/refrigerant-rules-and-hvac-replacement
 * and re-checks the template's own limits (geo/05-templates.md §1.1).
 *
 *   node scripts/check-refrigerant-math.mjs
 *
 * Nothing here is fetched. The regulatory figures are the ones read out of the
 * eCFR versioner API against the 2026-12-01 issue of title 40 and re-read on
 * Cornell LII on 2026-12-03, plus the global warming potentials EPA published
 * in the preamble at 88 FR 73098. They are hard-coded so a hand-edit to the
 * page that moves a number fails this script instead of shipping quietly.
 * Exits non-zero on any mismatch.
 */
import { readFileSync } from "node:fs";

const PAGE_URL = new URL(
  "../src/lib/data/answers/hotel-industry/refrigerant-rules-and-hvac-replacement.ts",
  import.meta.url,
);
const src = readFileSync(PAGE_URL, "utf8");

let fails = 0;
const eq = (label, got, want) => {
  const ok = got === want;
  if (!ok) fails++;
  console.log(`${ok ? "ok  " : "FAIL"} ${label}: ${got}${ok ? "" : ` (expected ${want})`}`);
};
const has = (label, needle) => {
  const ok = src.includes(needle);
  if (!ok) fails++;
  console.log(`${ok ? "ok  " : "FAIL"} ${label}`);
};
const money = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
const words = (s) => s.replace(/\\n/g, " ").replace(/\[\d+\]/g, " ").split(/\s+/).filter(Boolean).length;

/* ------------------------------------------------ regulatory figures */

const GWP_LIMIT_ACHP = 700;        // 40 CFR 84.54(a)(1), (c)(1)
const GWP_LIMIT_ICE = 150;         // 40 CFR 84.54(a)(8)(i)
const GWP_R410A = 2088;            // 88 FR 73098
const GWP_R407C = 1774;            // 88 FR 73098
const GWP_R454B = 465;             // 88 FR 73098
const GWP_R32 = 675;               // 88 FR 73098, and Appendix A to part 84
const GWP_HFC125 = 3500;           // Appendix A to part 84
const GWP_HFC227EA = 3220;         // Appendix A to part 84
const LEAK_FLOOR_LBS = 15;         // 40 CFR 84.106(a)
const LEAK_SUBSTITUTE_GWP = 53;    // 40 CFR 84.106(a)(2)
const RATE_COMFORT = 10;           // 40 CFR 84.106(c)(2)(iii)
const RATE_COMMERCIAL = 20;        // 40 CFR 84.106(c)(2)(i)
const REPAIR_DAYS = 30;            // 40 CFR 84.106(d)
const FOLLOWUP_DAYS = 10;          // 40 CFR 84.106(e)(2)
const CHRONIC_PCT = 125;           // 40 CFR 84.106(j)
const ALD_LBS = 1500;              // 40 CFR 84.108(a)
const RECLAIM_VIRGIN_PCT = 15;     // 40 CFR 84.112(a)
const SELL_THROUGH_YEARS = 3;      // 40 CFR 84.54(b)
const CAA_113B = 124426;           // 40 CFR 19.4 Table 1
const CAA_113D1 = 59114;           // same
const CAA_113D1_CAP = 472901;      // same
const CAA_113D3 = 11823;           // same
const SOFR = 4.03;                 // /rates, December 2026 edition, as of 2026-11-30
const UST10 = 4.93;                // same

/* the published blend values have to be consistent with the method in
 * 40 CFR 84.64(b) and the exchange values in Appendix A: R-410A is an equal
 * mass blend of HFC-32 and HFC-125, so the mass-weighted sum rounds to EPA's
 * published 2,088, and R-32 on its own is its own exchange value. */
eq("R-410A, half HFC-32 and half HFC-125, rounds to EPA's published value",
   Math.round(0.5 * GWP_R32 + 0.5 * GWP_HFC125), GWP_R410A);
eq("HFC-32 matches its Appendix A exchange value", GWP_R32, 675);

/* every regulatory figure must actually appear on the page */
has("page prints the GWP 700 limit", String(GWP_LIMIT_ACHP));
has("page prints the GWP 150 ice machine limit", String(GWP_LIMIT_ICE));
has("page prints R-410A at 2,088", "2,088");
has("page prints R-407C at 1,774", "1,774");
has("page prints R-454B at 465", String(GWP_R454B));
has("page prints HFC-32 at 675", String(GWP_R32));
has("page prints the HFC-227ea exchange value", GWP_HFC227EA.toLocaleString("en-US"));
has("page prints the 15 pound leak-repair floor", `${LEAK_FLOOR_LBS} or more pounds`);
has("page prints the GWP 53 substitute floor", `potential of ${LEAK_SUBSTITUTE_GWP}`);
has("page prints the 10 percent comfort cooling leak rate", `${RATE_COMFORT} percent`);
has("page prints the 20 percent commercial refrigeration leak rate", `${RATE_COMMERCIAL} percent`);
has("page prints the 30 day repair clock", `${REPAIR_DAYS} days`);
has("page prints the 10 day follow-up clock", `${FOLLOWUP_DAYS} days`);
has("page prints the 125 percent chronic-leak line", `${CHRONIC_PCT} percent`);
has("page prints the 1,500 pound ALD threshold", "1,500 pounds");
has("page prints the 15 percent virgin limit", `${RECLAIM_VIRGIN_PCT} percent virgin`);
has("page prints the Clean Air Act 113(b) maximum", money(CAA_113B));
has("page prints the 113(d)(1) maximum", money(CAA_113D1));
has("page prints the 113(d)(1) ceiling", money(CAA_113D1_CAP));
has("page prints the 113(d)(3) figure", money(CAA_113D3));
has("page prints SOFR from the December 2026 rate sheet", SOFR.toFixed(2));
has("page prints the 10-year Treasury from the same edition", UST10.toFixed(2));

/* the phasedown table in 40 CFR 84.7 */
for (const n of ["60 percent", "30 percent", "20 percent", "15 percent"]) has(`page prints ${n} of baseline`, n);
for (const n of ["229,521,263", "181,522,990", "382,535,439", "302,538,316"]) has(`page prints ${n} MTEVe`, n);

/* every date the rules turn on */
for (const d of [
  "December 27, 2020",   // 40 CFR 84.56(a)(1)
  "October 5, 2023",     // 40 CFR 84.54(c)(2), (d)
  "October 24, 2023",    // 88 FR 73098
  "December 26, 2023",   // 88 FR 88825, the interim final rule
  "January 1, 2025",     // 40 CFR 84.54(a)(1), (c)(1), (c)(3)
  "December 12, 2024",   // 89 FR 100381
  "January 8, 2025",     // 40 CFR 19.4 assessment date
  "January 1, 2026",     // 40 CFR 84.54(c)(2), (a)(8)(i); 84.106(a)(4); 84.110
  "May 26, 2026",        // 91 FR 31284
  "June 1, 2026",        // 40 CFR 84.110(d)
  "July 27, 2026",       // 91 FR 31284 effective date
  "November 30, 2026",   // /rates December 2026 edition as-of
  "December 3, 2026",    // this page's lastUpdated
  "January 1, 2027",     // 40 CFR 84.54(c)(2); 84.108(b)(2)
  "January 2, 2027",     // worked example repair deadline
  "January 12, 2027",    // worked example follow-up deadline
  "March 1, 2027",       // 40 CFR 84.106(j)
  "January 1, 2028",     // 40 CFR 84.54(b), (c)(2)
  "January 1, 2029",     // 40 CFR 84.112(e)
  "January 1, 2030",     // 40 CFR 84.110(c)
]) {
  has(`page prints ${d}`, d);
}

/* every CFR or U.S.C. section the page relies on is cited by number */
for (const s of [
  "84.54(a)(1)", "84.54(a)(8)(i)", "84.54(a)(10)(i)", "84.54(b)", "84.54(c)(1)",
  "84.54(c)(2)", "84.54(c)(3)", "84.54(e)", "84.54(e)(2)", "84.54(g)",
  "84.56(a)(1)", "84.56(b)", "84.56(c)(1)", "84.58(b)", "84.102",
  "84.106(a)(3)(ii)", "84.106(b)(1)", "84.106(c)(2)(i)", "84.106(c)(2)(iii)",
  "40 CFR 84.7", "40 CFR 84.108", "84.112(e)", "40 CFR 84.110", "40 CFR 19.4",
  "42 U.S.C. 7675", "88 FR 73098", "89 FR 100381", "91 FR 31284", "90 FR 1377",
  "Appendix A to part 84",
]) {
  has(`page cites ${s}`, s);
}

/* ------------------------------------------------ the sell-through */

const manufactureStop = Date.UTC(2025, 0, 1);
const sellStop = Date.UTC(2025 + SELL_THROUGH_YEARS, 0, 1);
eq("three years after January 1, 2025 is January 1, 2028",
   new Date(sellStop).toISOString().slice(0, 10), "2028-01-01");
eq("the sell-through is 1,095 days long",
   Math.round((sellStop - manufactureStop) / 86400000), 1095);

/* ------------------------------------------------ the two countdowns */

const asOf = /lastUpdated: "(\d{4}-\d\d-\d\d)"/.exec(src)[1];
eq("the page is dated the day the sources were read", asOf, "2026-12-03");
const today = Date.UTC(...asOf.split("-").map((n, i) => (i === 1 ? Number(n) - 1 : Number(n))));
const days = (ms) => Math.round((ms - today) / 86400000);

const vrfWindow = days(Date.UTC(2027, 0, 1));
const sellWindow = days(Date.UTC(2028, 0, 1));
eq("days from the page date to the VRF window close", vrfWindow, 29);
eq("days from the page date to the sell-through close", sellWindow, 394);
has("page prints the VRF countdown", `${vrfWindow} days`);
has("page prints the sell-through countdown", `${sellWindow} days from today`);

/* ------------------------------------------------ GWP arithmetic */

eq("R-410A exceeds the limit by 2.98 times",
   +(GWP_R410A / GWP_LIMIT_ACHP).toFixed(2), 2.98);
has("page prints the 2.98 multiple", "2.98 times");
eq("R-454B clears the limit", GWP_R454B < GWP_LIMIT_ACHP, true);
eq("HFC-32 clears the limit", GWP_R32 < GWP_LIMIT_ACHP, true);
eq("R-407C does not clear the limit", GWP_R407C > GWP_LIMIT_ACHP, true);

/* ------------------------------------------------ capacity increase */

const TONS_OLD = 10;      // assumption, labelled on the page
const TONS_NEW = 12;      // assumption, labelled on the page
eq("12 tons against 10 tons is a 2 ton increase", TONS_NEW - TONS_OLD, 2);
eq("12 tons against 10 tons is 20 percent more capacity",
   +(((TONS_NEW - TONS_OLD) / TONS_OLD) * 100).toFixed(0), 20);
has("page prints the 2 ton increase", "2-ton increase");
has("page prints the 20 percent capacity increase", "20 percent more cooling capacity");

/* ------------------------------------------------ the chiller leak rate */

const FULL_CHARGE = 340;  // assumption, labelled on the page
const ADDED = 38;         // assumption, labelled on the page
const SINCE_DAYS = 96;    // assumption, labelled on the page
const ROLLING_ADDED = 60; // assumption, labelled on the page

const step1 = ADDED / FULL_CHARGE;
const step2 = Math.min(SINCE_DAYS, 365) / 365;
const step3 = step1 / step2;
const annualized = step3 * 100;
eq("84.106(b)(1) step 1, 38 divided by 340", +step1.toFixed(4), 0.1118);
eq("84.106(b)(1) step 2, 96 divided by 365", +step2.toFixed(4), 0.263);
eq("84.106(b)(1) step 3, step 1 divided by step 2", +step3.toFixed(4), 0.4249);
eq("84.106(b)(1) step 4, the annualized leak rate", +annualized.toFixed(1), 42.5);
eq("the annualized rate is over the comfort cooling trigger", annualized > RATE_COMFORT, true);
has("page prints step 1", "0.1118");
has("page prints step 2", "0.2630");
has("page prints step 3", "0.4249");
has("page prints the annualized leak rate", "42.5 percent");

const rolling = (ROLLING_ADDED / FULL_CHARGE) * 100;
eq("84.106(b)(2) rolling average, 60 pounds over 340", +rolling.toFixed(1), 17.6);
eq("the rolling average is also over the trigger", rolling > RATE_COMFORT, true);
has("page prints the rolling average rate", "17.6 percent");

const chronicLbs = (CHRONIC_PCT / 100) * FULL_CHARGE;
eq("125 percent of a 340 pound charge", chronicLbs, 425);
has("page prints the chronic-leak pound figure", "425 pounds");

const addition = Date.UTC(2026, 11, 3);
const repairDue = addition + REPAIR_DAYS * 86400000;
const followUpDue = repairDue + FOLLOWUP_DAYS * 86400000;
eq("30 days after December 3, 2026",
   new Date(repairDue).toISOString().slice(0, 10), "2027-01-02");
eq("10 days after that",
   new Date(followUpDue).toISOString().slice(0, 10), "2027-01-12");

eq("a 340 pound chiller is over the 15 pound floor", FULL_CHARGE > LEAK_FLOOR_LBS, true);
eq("a 340 pound chiller is under the 1,500 pound ALD threshold", FULL_CHARGE < ALD_LBS, true);

/* ------------------------------------------------ the carry and the penalty */

const SCOPE_UNIT = 100000;   // stated as a unit on the page, not a cost claim
const carry = SCOPE_UNIT * (SOFR / 100);
eq("index-only carry on $100,000 at 4.03 percent", money(carry), "$4,030");
has("page prints the carry", money(carry));
eq("one day at the Clean Air Act maximum against that carry",
   +(CAA_113B / carry).toFixed(1), 30.9);
has("page prints the multiple", "30.9 times");

/* ------------------------------------------------ template limits */

const field = (name) => {
  const i = src.indexOf(`${name}:`);
  const start = src.indexOf('"', i);
  let out = "";
  for (let k = start + 1; k < src.length; k++) {
    if (src[k] === "\\") { out += src[k + 1] === "n" ? " " : src[k + 1]; k++; continue; }
    if (src[k] === '"') break;
    out += src[k];
  }
  return out;
};
const block = (name) => {
  const i = src.indexOf(`${name}: [`);
  let depth = 0;
  for (let k = src.indexOf("[", i); k < src.length; k++) {
    if (src[k] === "[") depth++;
    if (src[k] === "]") { depth--; if (depth === 0) return src.slice(i, k); }
  }
  return "";
};
const strings = (s) => [...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);

eq("title is 60 chars or fewer", field("title").length <= 60, true);
eq("description is 155 chars or fewer", field("description").length <= 155, true);
const answerWords = words(field("answer").replace(/\[\d+\]/g, ""));
eq("the direct answer is 40 to 70 words", answerWords >= 40 && answerWords <= 70, true);
eq("the direct answer carries a digit", /\d/.test(field("answer")), true);
eq("the direct answer carries a date", /January 1, 20\d\d/.test(field("answer")), true);
eq("3 to 5 takeaways", strings(block("takeaways")).length >= 3 && strings(block("takeaways")).length <= 5, true);

const faqBlock = src.slice(src.indexOf("faq: ["), src.indexOf("\n  sources: ["));
const answers = [...faqBlock.matchAll(/a:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
eq("5 to 8 FAQ pairs", answers.length >= 5 && answers.length <= 8, true);
eq("every FAQ answer is 50 words or fewer",
   answers.every((a) => words(a.replace(/\[\d+\]/g, "")) <= 50), true);

const srcs = [...src.matchAll(/^\s{6}n: (\d+),$/gm)].map((m) => Number(m[1]));
eq("sources are numbered 1..n with no gaps",
   srcs.join(","), srcs.map((_, i) => i + 1).join(","));
eq("at least four sources", srcs.length >= 4, true);
const refs = [...new Set([...src.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1])))];
eq("every source is cited at least once", srcs.every((n) => refs.includes(n)), true);
eq("no citation points past the source list", refs.every((n) => srcs.includes(n)), true);

const firstAt = (n) => src.indexOf(`[${n}]`);
const order = srcs.map(firstAt);
eq("sources are numbered in order of first reference",
   order.every((v, i) => i === 0 || v > order[i - 1]), true);

const sibs = strings(block("siblings"));
eq("siblings >= 3", sibs.length >= 3, true);
eq("every sibling is in this cluster", sibs.every((s) => s.startsWith("/hotel-industry/")), true);
eq("author is a known slug", /authorSlug: "(luke-thompson|miles-cortez|nate-solomon)"/.test(src), true);
eq("reviewer is a known slug", /reviewerSlug: "(luke-thompson|miles-cortez|nate-solomon)"/.test(src), true);
eq("exactly one cta, to /contact", (src.match(/href: "\/contact"/g) || []).length, 1);
eq("no em-dash", src.includes("\u2014"), false);
eq("no banned filler", /\b(unlock|navigate|seamless|robust|delve|in today's)\b/i.test(src), false);
eq("the brand sentence names the brand", /brandSentence:[\s\S]*?Matthews Hotel Markets/.test(src), true);
eq("the worked example says it is hypothetical", /workedExample:[\s\S]*?Hypothetical\./.test(src), true);
eq("the original data point cites the rate sheet", /originalDataPoint:[\s\S]*?rate sheet/.test(src), true);

/* the page body, excluding the file comment, sits inside the brief's range */
/* the same count AnswerPageView.tsx renders, and the same arithmetic
   scripts/check-asbestos-math.mjs uses so the two pages are comparable:
   answer + takeaways + section leads and bodies + the worked example + the
   FAQ. The page spec caps an answer page at 2,500 words. */
const sectionBlock = src.slice(src.indexOf("sections: ["), src.indexOf("\n  table: {"));
const h2s = [...sectionBlock.matchAll(/h2: "((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
eq("every h2 is phrased as a question", h2s.every((h) => h.endsWith("?")), true);
console.log(`     sections: ${h2s.length}`);

const exampleBody = /workedExample: \{[\s\S]*?body:\s*\n?\s*"((?:[^"\\]|\\.)*)"/.exec(src)?.[1] ?? "";
const faqPairs = [...faqBlock.matchAll(/q: "((?:[^"\\]|\\.)*)",\s*\n?\s*a:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g)];
const bodyWords =
  answerWords +
  words(strings(block("takeaways")).join(" ")) +
  words([...sectionBlock.matchAll(/(?:lead|body): "((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]).join(" ")) +
  words(exampleBody) +
  words(faqPairs.map((m) => `${m[1]} ${m[2]}`).join(" "));
console.log(`     body words (answer + takeaways + sections + example + faq): ${bodyWords}`);
eq("body is 1,200 to 2,500 words", bodyWords >= 1200 && bodyWords <= 2500, true);

console.log(fails ? `\n${fails} check(s) FAILED` : "\nall refrigerant page checks pass");
process.exitCode = fails ? 1 : 0;
