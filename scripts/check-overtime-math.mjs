/**
 * Recomputes every arithmetic figure printed on
 * /hotel-industry/overtime-and-tipped-pay, so no number on that page is
 * hand-typed.
 *
 *   node scripts/check-overtime-math.mjs
 *
 * Published inputs, each read at its primary source on 2026-12-04:
 *   - the $684-per-week and $107,432 part 541 earnings thresholds
 *     (29 CFR 541.600(a), 541.601(a)(1));
 *   - the $844 / $1,128 and $132,964 / $151,164 thresholds the vacated 2024
 *     rule would have imposed (91 FR 27833, May 15, 2026, at 27834);
 *   - the $7.25 federal minimum wage, the $2.13 minimum cash wage and the
 *     $5.12 maximum tip credit (WHD Fact Sheet #15);
 *   - the Wage and Hour Division's "Hotels and Motels" row in Low Wage, High
 *     Violation Industries, fiscal years 2013 to 2025;
 *   - the Prime + 3.00% SBA 7(a) ceiling of 10.00% on the December 2026
 *     edition of the Matthews Hotel Markets rate sheet.
 *
 * Every other input (the 140 keys, the $44,000 salary, the 48-hour week, the
 * $12.00 banquet wage, the 46-hour banquet week, the $180 service charge
 * distribution, 14 banquet employees, 30 banquet weeks and the 8% cap rate)
 * is an assumption of the hypothetical and is labelled as one on the page.
 */
const fails = [];
const money = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
function eq(label, got, want, tol = 0.005) {
  const ok = Math.abs(got - want) <= tol;
  if (!ok) fails.push(`${label}: computed ${got} but page prints ${want}`);
  console.log(`${ok ? "ok  " : "FAIL"} ${label}: ${typeof want === "number" && want > 1000 ? money(got) : got}`);
}

console.log("\n-- the salary level, published and vacated --");
const WEEK = 684, HCE = 107432;
eq("$684 a week annualised", WEEK * 52, 35568);
eq("the vacated $1,128 a week annualised", 1128 * 52, 58656);
eq("gap between the two annual floors", 1128 * 52 - WEEK * 52, 23088);
eq("gap between the HCE thresholds", 151164 - HCE, 43732);
eq("ten percent of the salary level, per week", WEEK * 0.1, 68.4);

console.log("\n-- the tip credit --");
eq("maximum tip credit", 7.25 - 2.13, 5.12);

console.log("\n-- WHD enforcement in hotels and motels --");
const whd = {
  2025: { actions: 427, back: 1188123, employees: 1687, cmps: 436917 },
  2024: { actions: 431, back: 1102230, employees: 1783, cmps: 402075 },
  2023: { actions: 544, back: 2494921, employees: 3256, cmps: 797097 },
  2022: { actions: 595, back: 4636891, employees: 3018, cmps: 474954 },
  2021: { actions: 602, back: 2445609, employees: 3099, cmps: 694543 },
  2020: { actions: 661, back: 2468209, employees: 3798, cmps: 697889 },
  2019: { actions: 971, back: 3677439, employees: 6400, cmps: 891022 },
  2018: { actions: 1296, back: 9346636, employees: 24432, cmps: 589679 },
  2013: { actions: 1245, back: 4524391, employees: 8115, cmps: 339591 },
};
for (const [y, r] of Object.entries(whd)) {
  console.log(`     FY${y}: ${money(r.back / r.employees)} per employee, ${money(r.back / r.actions)} per action, ${money(r.cmps / r.actions)} of penalties per action`);
}
eq("FY2025 back wages per employee", whd[2025].back / whd[2025].employees, 704.28);
eq("FY2025 back wages per compliance action", whd[2025].back / whd[2025].actions, 2782.49);
eq("FY2025 penalties per compliance action", whd[2025].cmps / whd[2025].actions, 1023.22);
eq("FY2013 penalties per compliance action", whd[2013].cmps / whd[2013].actions, 272.76);
eq("FY2018 back wages per employee", whd[2018].back / whd[2018].employees, 382.56);
eq("fall in compliance actions, FY2013 to FY2025, percent",
  ((whd[2013].actions - whd[2025].actions) / whd[2013].actions) * 100, 65.7, 0.05);
eq("penalties per action, FY2025 over FY2013",
  (whd[2025].cmps / whd[2025].actions) / (whd[2013].cmps / whd[2013].actions), 3.75, 0.005);

console.log("\n-- worked example, part A: the misclassified assistant general manager --");
const SALARY = 44000, HOURS_A = 48;
const weekly = SALARY / 52;
eq("weekly salary", weekly, 846.15);
eq("weekly salary clears the $684 level", weekly - WEEK, 162.15);
const rrA = weekly / 40;                      // 29 CFR 778.113(a)
eq("regular rate on a 40-hour understanding", rrA, 21.15);
const otWeekA = (HOURS_A - 40) * 1.5 * rrA;
eq("overtime due for one 48-hour week", otWeekA, 253.85);
const otYearA = otWeekA * 52;
eq("overtime due for a year", otYearA, 13200);
eq("two-year lookback", otYearA * 2, 26400);
eq("two years with liquidated damages", otYearA * 2 * 2, 52800);
eq("three years willful with liquidated damages", otYearA * 3 * 2, 79200);

console.log("\n-- worked example, part B: the banquet service charge in the regular rate --");
const WAGE = 12, HOURS_B = 46, SC = 180;
const straight = HOURS_B * WAGE;
eq("straight-time pay for 46 hours", straight, 552);
const total = straight + SC;
eq("total straight-time compensation including the distribution", total, 732);
const rrB = total / HOURS_B;
eq("regular rate including the service charge", rrB, 15.91);
const premium = (HOURS_B - 40) * (rrB / 2);
eq("half-time premium owed on 6 overtime hours", premium, 47.74);
eq("correct total for the week", total + premium, 779.74);
const paid = 40 * WAGE + (HOURS_B - 40) * WAGE * 1.5 + SC;
eq("what the hotel paid ignoring the distribution", paid, 768);
const shortWeek = total + premium - paid;
eq("shortfall for one employee for one week", shortWeek, 11.74);
const weeksB = 14 * 30;
eq("employee-weeks a year", weeksB, 420);
const shortYearB = shortWeek * weeksB;
eq("shortfall for a year", shortYearB, 4930.43);
eq("two years with liquidated damages", shortYearB * 2 * 2, 19721.74);

console.log("\n-- worked example, part C: what it costs to carry and what it costs in value --");
const exposure = otYearA * 2 * 2 + shortYearB * 2 * 2;
eq("combined two-year exposure with liquidated damages", exposure, 72521.74);
eq("a year of interest at the 10.00% SBA 7(a) ceiling", exposure * 0.1, 7252.17);
const recurring = otYearA + shortYearB;
eq("recurring annual cost once both are fixed", recurring, 18130.43);
const value = recurring / 0.08;
eq("value at an 8% cap rate", value, 226630.43);
eq("value per key on 140 keys", value / 140, 1619, 0.5);

console.log(fails.length ? `\n${fails.length} FAILURE(S)\n${fails.join("\n")}` : "\nall figures reconcile");
process.exitCode = fails.length ? 1 : 0;
