/**
 * What happens to the union pension when I sell my hotel?
 * Answer page: /sell-a-hotel/union-pension-withdrawal-liability
 *
 * The gap this fills was total. Before this file, "withdrawal liability",
 * "multiemployer", "unfunded vested benefits", "PBGC", "controlled group" and
 * "contribution base unit" appeared in zero files under src/lib/data/, and
 * "pension" only ever as a buyer type on /hotel-industry/who-buys-hotels and
 * as an institutional lender on the financing pages. Nothing on the site
 * addressed the one closing-table number on a union hotel that can exceed the
 * broker fee, the transfer tax and the PIP combined, and that never appears in
 * a trailing twelve-month statement.
 *
 * Every figure here was read at its primary source in the run that wrote this
 * file (2026-12-08):
 *   - 29 U.S.C. 1383, 1385, 1389, 1391, 1392, 1393, 1398, 1399, 1401, 1405,
 *     1384, 1451, 1301 and 1321, and 29 U.S.C. 1021(l), read at
 *     law.cornell.edu, for the complete and partial withdrawal tests, the
 *     allocation and assumption rules, the payment formula and the 20-payment
 *     limit, the sale-of-assets exception, the liquidation-value cap, the
 *     de minimis reduction, common control, title IV coverage and the
 *     180-day estimate;
 *   - 29 CFR 4204.11, 4204.12, 4204.13, 4211.11, 4219.32, 4219.33, 4044.54
 *     and 4262.16, read at law.cornell.edu, for the bond variance tests, the
 *     plan's freedom to change allocation methods, the default interest rate
 *     on a late payment and the two special financial assistance conditions;
 *   - PBGC's "Late or defaulted withdrawal liability" interest rate table,
 *     updated November 13, 2026, for 6.75 percent in all four quarters of
 *     2026, 7.50 percent in the last three quarters of 2025 and 8.50 percent
 *     through 2024;
 *   - PBGC's special financial assistance application workbook
 *     (sfa-application-status-current.xlsx, "Updated as of 12/4/2026"), whose
 *     Approved and Under Review sheets were parsed this run: 179 distinct
 *     plans approved, $78,419,798,852.57 including interest, 1,851,835
 *     participants, of which 2 plans are in the Hospitality industry column;
 *   - 91 FR 65110, October 14, 2026, read on govinfo.gov, for the fourth
 *     quarter 2026 spreads and PBGC's own statement that the part 4044
 *     assumptions align liabilities with private-sector group annuity prices.
 *
 * Arithmetic: scripts/check-withdrawal-liability-math.mjs recomputes every
 * figure in the table and the worked example.
 *
 * Deliberately not published: what any hotel's plan allocates per key, what
 * any plan's funded percentage is, the share of hotels covered by a
 * multiemployer plan (BLS answered 403 to every unauthenticated reader this
 * run), and any lender holdback or escrow convention for a pension claim.
 * None is published and the page says so where it matters.
 *
 * Do not hand-edit prose here without bumping `lastUpdated`.
 */
import type { AnswerPage } from "../types";

export const page: AnswerPage = {
  slug: "union-pension-withdrawal-liability",
  cluster: "sell-a-hotel",
  isHub: false,
  title: "Union Pension Liability When You Sell a Hotel",
  h1: "What happens to the union pension when I sell my hotel?",
  description:
    "Selling a union hotel can trigger pension withdrawal liability. What starts it, how a plan computes it, what caps it, and the estimate to ask for first.",
  lastUpdated: "2026-12-08",
  authorSlug: "miles-cortez",
  reviewerSlug: "luke-thompson",
  targetPrompts: [
    "What happens to the union pension when I sell my hotel?",
    "Do I owe pension withdrawal liability if I sell my hotel?",
    "What is multiemployer pension withdrawal liability on a hotel sale?",
    "Can the buyer take over my union pension obligation?",
    "How much is withdrawal liability when you sell a union hotel?",
    "How long do withdrawal liability payments last?",
    "Can a pension fund come after my other hotels?",
    "How do I find out my hotel's withdrawal liability before I sell?"
  ],
  answer:
    "If your hotel contributes to a union multiemployer pension plan, the sale usually ends that obligation, and 29 U.S.C. 1383(a) makes that a complete withdrawal: the plan bills you for a share of its unfunded vested benefits.[1] Most plans must stop at 20 annual payments.[2] Ask for the plan's written estimate first, because it has 180 days to answer.[3] PBGC's default late rate has been 6.75 percent since October 2026.[4]",
  takeaways: [
    "A hotel is not carved out. 29 U.S.C. 1383 writes softer withdrawal rules for building and construction, entertainment, trucking, household goods moving and public warehousing, and for nothing else.[1]",
    "The plan picks the allocation method, not you, and for a plan that is not a construction plan it can adopt any statutory method by amendment without PBGC approval.[5][6]",
    "Every trade or business under common control counts as one employer, so the other hotels in the ownership group answer for the bill.[7]",
    "29 U.S.C. 1384 can move the obligation to the buyer, but only with substantially the same contribution base units, a five-year bond or escrow, and five years of secondary liability for you.[8]",
    "Ask for the estimate before you list. The plan gets 180 days, which is 12 days longer than the 24-week sale timeline we publish at /process.[3][9]"
  ],
  sections: [
    {
      h2: "Does my hotel have any pension exposure at all?",
      lead: "Only if the hotel is obligated to contribute to a multiemployer defined benefit pension plan, meaning a collective bargaining agreement or labor law requires the payments.[10][11]",
      body: "Withdrawal liability lives in title IV of ERISA, and 29 U.S.C. 1321(b)(1) puts an individual account plan outside title IV.[11] A union 401(k) or annuity fund, where each participant has a balance, produces no unfunded vested benefits and no withdrawal liability. A defined benefit fund produces both, because the benefit is a promise the plan either has the assets to keep or does not.\n\nThe test is the obligation, not the union. 29 U.S.C. 1392(a) defines an obligation to contribute as one arising under one or more collective bargaining agreements, or as a result of a duty under applicable labor-management relations law.[10] The remittance report settles it: if the hotel pays a pension fund per hour worked or per shift, the exposure is live, and 29 U.S.C. 1301(a)(11) calls that measure a contribution base unit.[7]\n\nA hotel with no union contract, or one whose contract funds health and welfare only, has nothing to read here. Where there is a pension article, read it first. The contributions sit in the P&L as payroll expense; the liability behind them appears nowhere in a trailing twelve-month statement."
    },
    {
      h2: "What exactly triggers withdrawal liability when I sell?",
      lead: "A complete withdrawal under 29 U.S.C. 1383(a) is permanently ceasing to have an obligation to contribute, or permanently ceasing all covered operations, and an asset sale that ends the contract does both.[1]",
      body: "There is no hotel exception. 29 U.S.C. 1383 softens the test for three groups and no others: building and construction, entertainment, and long and short haul trucking with household goods moving and public warehousing.[1] A hotel is in none of the three, so subsection (a) governs.\n\nDeal form decides the rest. 29 U.S.C. 1398 says an employer is not treated as withdrawing solely because it ceases to exist through a change in corporate structure or to an unincorporated form, if contributions are uninterrupted, and treats the resulting entity as the original employer.[12] Sell the membership interests in the entity that signs the labor agreement and the obligation continues inside the entity the buyer now owns: no cessation, no withdrawal, and the buyer takes the plan with it. Sell the assets and end the employment, and the obligation stops at closing. `/sell-a-hotel/asset-sale-vs-entity-sale` carries that comparison and `/sell-a-hotel/employees-when-you-sell` covers the employment side.\n\nSelling one hotel out of several can be enough on its own. 29 U.S.C. 1385 creates a partial withdrawal on a 70-percent contribution decline, which happens when contribution base units in each of the three testing-period plan years are 30 percent or less of the high base year.[13]"
    },
    {
      h2: "How does the plan work out the number?",
      lead: "It allocates a share of its unfunded vested benefits to you, using a method the plan selects and assumptions its own actuary sets.[5][14]",
      body: "Unfunded vested benefits are the subtraction in 29 U.S.C. 1393(c): nonforfeitable benefits less plan assets.[14] Your bill is a share of a pool you never controlled, including benefits promised by employers that left years ago.\n\nThe method is the plan's choice. 29 U.S.C. 1391 sets the presumptive rule and lets a plan that does not primarily cover building and construction employees adopt a different statutory method by amendment, and 29 CFR 4211.11(a) confirms the sponsor may adopt any statutory method, and the regulation's simplified ones, without PBGC approval.[5][6] Two hotels with identical contribution histories in two plans can get different bills, and the plan can change method before you sell.\n\nThe assumptions are the actuary's. 29 U.S.C. 1393(a) requires assumptions and methods that are reasonable in the aggregate and offer the actuary's best estimate of anticipated experience.[14] Disagreeing is hard: 29 U.S.C. 1401(a)(3) presumes the sponsor's determination correct unless you show by a preponderance of the evidence that it was unreasonable or clearly erroneous, and as to the unfunded vested benefits figure, that the assumptions were unreasonable in the aggregate or misapplied.[15]\n\nOne trap is worth a lawyer's hour. Under 29 U.S.C. 1391(d)(2), in a plan to which section 404(c) of the Internal Revenue Code applies, sections 1384, 1389, 1399(c)(1)(B) and 1405 do not apply unless the plan is amended to apply them.[5] The sale-of-assets exception, the de minimis reduction, the 20-payment limit and the liquidation-value cap can be missing at once."
    },
    {
      h2: "What will I actually pay, and for how long?",
      lead: "Level annual payments set by your own contribution history, billed quarterly, and in most plans no more than 20 of them.[2]",
      body: "The annual payment does not depend on the size of the allocation. 29 U.S.C. 1399(c)(1)(C)(i) multiplies two of your own numbers: the average annual contribution base units for the three consecutive plan years, within the ten before the withdrawal, in which they were highest, times the highest contribution rate you owed in those ten years.[2] Both terms look back at your best years, so cutting hours before a sale does not cut the payment.\n\nThe allocation decides how many payments there are, not how big each one is. 29 U.S.C. 1399(c)(1)(A) amortizes it in level annual payments on the plan's most recent valuation assumptions, and 1399(c)(1)(B) limits you to the first 20 annual payments whenever that period runs past 20 years.[2] That limit is the most valuable provision in the statute for a seller, and 29 U.S.C. 1399(c)(1)(D) takes it away in a mass withdrawal, which allocates the plan's whole unfunded vested benefits among the withdrawn employers.[2]\n\nThe schedule does not wait for the argument. You have 90 days to ask for review, but under 29 U.S.C. 1399(c)(2) payment begins no later than 60 days after the demand whatever you have appealed, and under 29 U.S.C. 1401(d) you keep paying while an arbitrator works.[2][15] Default is failing to pay and not curing within 60 days of written notice, and the plan may then demand the whole outstanding liability at once.[2] Unless the plan adopted its own rule under 29 CFR 4219.33, 29 CFR 4219.32(b) charges interest at the prime rate quoted on the fifteenth of the month before each quarter.[16][17] One option is free: 29 U.S.C. 1399(c)(4) allows prepayment without penalty.[2]"
    },
    {
      h2: "Can the buyer take over the pension instead?",
      lead: "Yes, under 29 U.S.C. 1384, but all three of its conditions have to be met and you stay secondarily liable for five plan years.[8]",
      body: "29 U.S.C. 1384(a)(1) says a complete or partial withdrawal does not occur solely because a bona fide, arm's-length sale of assets to an unrelated party ends the seller's contribution obligation, if three things are true. The purchaser contributes for substantially the same number of contribution base units. The purchaser gives the plan, for the five plan years after the sale, a corporate surety bond or a bank escrow in the amount 29 U.S.C. 1384(a)(1)(B) sets. And the contract makes the seller secondarily liable, for those five years, for the withdrawal liability it would have had.[8]\n\nThe secondary liability has teeth: if the purchaser withdraws inside those five years and misses a payment, 29 U.S.C. 1384(a)(2) makes the seller pay what would have been due from it, and a seller that liquidates inside the window must bond the present value of its own would-be liability.[8]\n\nThe bond can be waived on published tests. 29 CFR 4204.11(a) drops the bond and the contract provision if the parties notify the plan in writing and satisfy one criterion, and the plan may not require a bond while a timely request is pending.[18] The criteria are the de minimis transaction test in 29 CFR 4204.12, where the bond does not exceed the lesser of $250,000 or two percent of average total annual contributions by all employers over the three most recent plan years,[19] and the two in 29 CFR 4204.13: average net income after taxes over three fiscal years at 150 percent or more of the bond, or net tangible assets measured against the unfunded vested benefits allocable to the purchased operations. A purchaser in bankruptcy can use neither.[20]"
    },
    {
      h2: "What caps the number, and who else is on the hook?",
      lead: "29 U.S.C. 1405(a) caps the allocation at a share of the employer's liquidation value measured after the sale, and 29 U.S.C. 1301(b)(1) decides who counts as the employer.[7][21]",
      body: "The cap applies to a bona fide sale of all or substantially all of the employer's assets, arm's length, to an unrelated party, and it comes last: 29 U.S.C. 1381(b)(1) runs the de minimis reduction first, then the partial withdrawal adjustment, then the 20-payment limit, then section 1405.[21] The brackets have not moved since the Pension Protection Act of 2006 rewrote them for sales occurring on or after January 1, 2007.[21] Above $25,000,000 of post-sale liquidation value the share is 80 percent of every additional dollar, which is a cap in name only.\n\nTwo other reductions rarely help a hotel. The de minimis reduction in 29 U.S.C. 1389(a) subtracts the smaller of three quarters of one percent of the plan's unfunded vested obligations or $50,000, then cuts that by the amount your allocation exceeds $100,000, so it is gone at $150,000.[22] For an insolvent employer in liquidation, 29 U.S.C. 1405(b) limits the allocation to 50 percent of it plus so much of the rest as the liquidation value covers.[21]\n\nThe trap is the word employer. 29 U.S.C. 1301(b)(1) directs that all trades or businesses under common control be treated as a single employer, under regulations coextensive with the Treasury's under 26 U.S.C. 414(c).[7] So the plan's claim is not confined to the entity that signed the labor agreement: the other hotels, the management company and the entity that owns the dirt can be reached from inside the controlled group, with no guaranty needed. It also means an owner holding five hotels in five single-asset entities is one employer here, so selling one is not a sale of all or substantially all of that employer's assets, and the 1405(a) cap that looks available on the face of the statute may not be.\n\nRestructuring to escape fails on its own terms. 29 U.S.C. 1392(c) is one sentence: if a principal purpose of any transaction is to evade or avoid liability under this part, the liability is determined and collected without regard to that transaction.[10] And the clock is long. Under 29 U.S.C. 1451(f) an action must be brought within the later of six years after the cause of action arose or three years after the plaintiff acquired or should have acquired actual knowledge of it, and within six years of discovery in the case of fraud or concealment.[23] A seller who closed and dissolved the entity two years ago is still inside that window, which is why the escrow and indemnity language deserves the attention the title work gets."
    },
    {
      h2: "The plan took federal rescue money. Doesn't that help me?",
      lead: "It helps the participants. For withdrawal liability it usually makes the number larger, because PBGC attached two conditions that both push the calculation up.[24]",
      body: "The American Rescue Plan Act created special financial assistance, and PBGC's application workbook, updated December 4, 2026, shows the scale: 179 plans approved, $78,419,798,852.57 including interest and loan repayments, 1,851,835 participants.[25] Two of the 179 carry Hospitality in the industry column. The Legacy Plan of the UNITE HERE Retirement Fund, White Plains, New York, was approved for $868,788,841.79 for 91,744 participants and paid on February 13, 2025. The Gastronomical Workers Union Local 610 and Metropolitan Hotel Association Pension Fund, San Juan, was approved for $31,154,431.56 for 2,624 participants, then $2,161,005.62 more on a supplemented application. The Local 76 Resort Hotel Industry Pension Plan, Liberty, New York, applied on November 23, 2026 for $4,316,497 for 264 participants and is under review.[25]\n\nThe first condition changes the discount rate. 29 CFR 4262.16(g)(1) requires a plan that receives the assistance to use the interest assumptions in 29 CFR 4044.54 for unfunded vested benefits and for the amortization schedule, from the first plan year it is paid until at least the end of the tenth plan year after that.[24] That rate is not a plan's expected investment return. 29 CFR 4044.54 blends Treasury's TNC and HQM corporate yield curves, one third and two thirds, and adjusts them by spreads PBGC sets quarterly,[26] and PBGC's rule of October 14, 2026 says those assumptions are used where it is appropriate for liabilities to align with private sector group annuity prices. That rule set the fourth quarter 2026 spreads, effective October 31, 2026, from plus 0.78 percent at the half-year maturity point to minus 0.13 percent at 30 years.[27] A lower discount rate raises the present value of the benefits, and so every employer's allocation.\n\nThe second condition changes the assets. 29 CFR 4262.16(g)(2) phases the assistance in, and during the phase-in the plan values its assets for withdrawal liability after subtracting the part not yet phased in.[24] For an employer withdrawing now from a plan paid in 2025, the rescue money is in the trust but not yet in the subtraction that produces the bill."
    },
    {
      h2: "What should I do before I list a union hotel?",
      lead: "Ask the plan in writing for its withdrawal liability estimate, because 29 U.S.C. 1021(l) gives it 180 days and that is longer than the sale itself takes.[3]",
      body: "29 U.S.C. 1021(l)(1) requires the plan sponsor or administrator, on written request from any employer obligated to contribute, to furnish the estimated amount of that employer's withdrawal liability as if it had withdrawn on the last day of the preceding plan year, with an explanation of how it was determined: the assumptions and methods, the contribution data, the unfunded vested benefits and their annual changes, and any limitations applied.[3] The plan gets 180 days, longer where it uses a method in 29 U.S.C. 1391(c)(4) or (5), one notice per 12 months, and a reasonable charge.[3][5]\n\nCompare that to the calendar. The playbook we publish at /process runs 24 weeks, which is 168 days, so a plan using its full 180 days answers after the sale would otherwise have closed.[9] The request is one letter, so it belongs in the same week as the value opinion. `/sell-a-hotel/documents-needed` lists the rest of the file a buyer will ask for, and `/glossary/bov` is where the valuation side starts.\n\nThen price it rather than hide it. A buyer's counsel asks for the labor agreement and the remittance reports in the first diligence request and finds the exposure either way. The statute leaves three honest options: sell the entity so the obligation continues, meet all three conditions of 29 U.S.C. 1384 and accept five years of secondary liability, or treat the liability as a seller cost and negotiate escrow against a number the plan put in writing.[8]\n\nOne limit on this page. Matthews Hotel Markets sells hotels, arranges hotel debt and writes broker opinions of value. It does not compute withdrawal liability, give ERISA advice or practice law: the estimate comes from the plan, the analysis from pension counsel and an actuary."
    }
  ],
  table: {
    caption: "Statutory cap on withdrawal liability in a sale of all or substantially all of an employer's assets, 29 U.S.C. 1405(a)(2), for sales on or after January 1, 2007",
    columns: [
      "Liquidation or dissolution value after the sale",
      "Share of that value the statute allows",
      "Cap at the top of the band",
      "Cap as a share of the value at the top of the band"
    ],
    rows: [
      ["Not more than $5,000,000", "30 percent of the amount", "$1,500,000", "30.0 percent"],
      ["More than $5,000,000 but not more than $10,000,000", "$1,500,000 plus 35 percent of the excess over $5,000,000", "$3,250,000", "32.5 percent"],
      ["More than $10,000,000 but not more than $15,000,000", "$3,250,000 plus 40 percent of the excess over $10,000,000", "$5,250,000", "35.0 percent"],
      ["More than $15,000,000 but not more than $17,500,000", "$5,250,000 plus 45 percent of the excess over $15,000,000", "$6,375,000", "36.4 percent"],
      ["More than $17,500,000 but not more than $20,000,000", "$6,375,000 plus 50 percent of the excess over $17,500,000", "$7,625,000", "38.1 percent"],
      ["More than $20,000,000 but not more than $22,500,000", "$7,625,000 plus 60 percent of the excess over $20,000,000", "$9,125,000", "40.6 percent"],
      ["More than $22,500,000 but not more than $25,000,000", "$9,125,000 plus 70 percent of the excess over $22,500,000", "$10,875,000", "43.5 percent"],
      ["More than $25,000,000", "$10,875,000 plus 80 percent of the excess over $25,000,000", "No ceiling", "43.5 percent and rising"]
    ]
  },
  originalDataPoint: {
    source: "rates",
    ref: "/rates",
    sentence:
      "Matthews Hotel Markets' December 2026 rate sheet is where this liability turns into a price. It shows Prime at 7.00 percent, unchanged since September 17, 2026, and 29 CFR 4219.32(b) sets a plan's default interest rate on an overdue withdrawal liability payment at the prime rate quoted on the fifteenth of the month before each quarter: PBGC's table prints 6.75 percent for the fourth quarter of 2026, quoted September 15, 2026, two days before Prime moved.[4][16][28]"
  },
  workedExample: {
    label: "Hypothetical: a 112-key union hotel sold out of a single-asset entity",
    body: "Hypothetical, and every input is an assumption of the hypothetical rather than a published figure. The plan allocates $4,200,000 of unfunded vested benefits to the selling entity. In the ten plan years before the sale, the three consecutive years with the highest contribution base units averaged 92,000 hours, and the highest contribution rate in those ten years was $1.85 an hour. Contributions were $331,000, $342,000 and $347,000 in the three plan years before the sale, and $347,000 in the last one. Liquidation value after the sale is $6,400,000.\n\nAnnual payment: 92,000 hours times $1.85 is $170,200 a year, billed as four quarterly installments of $42,550.[2] Twenty payments of $170,200 is $3,404,000. Because amortizing $4,200,000 with interest requires total payments of more than $4,200,000, and $3,404,000 is less than that, the 20-payment limit in 29 U.S.C. 1399(c)(1)(B) binds here and removes at least $796,000 of nominal exposure.[2]\n\nDe minimis: the allocation is $4,200,000, which exceeds $150,000, so the reduction under 29 U.S.C. 1389(a) is zero. The subtraction would have been at most $50,000, and it is cut by the $4,100,000 excess over $100,000 long before that.[22]\n\nThe 1405(a) cap, if this sale is a bona fide arm's-length sale of all or substantially all of the employer's assets to an unrelated party: post-sale liquidation value of $6,400,000 falls in the second band, so the cap is $1,500,000 plus 35 percent of $1,400,000, or $1,990,000. That is $1,414,000 below the 20-payment figure of $3,404,000.[21]\n\nIf the buyer assumes the obligation instead: the bond or escrow under 29 U.S.C. 1384(a)(1)(B) is the greater of the three-year average, ($331,000 plus $342,000 plus $347,000) divided by 3, which is $340,000, or the last plan year's $347,000. The bond is $347,000 for five plan years.[8] At $347,000 it is above the $250,000 ceiling in 29 CFR 4204.12, so a variance would have to come from 29 CFR 4204.13 instead, where the net income test asks for average net income after taxes of at least 150 percent of $347,000, or $520,500.[19][20]\n\nAnd if a quarterly installment is one full quarter late at the fourth quarter 2026 rate: $42,550 times one fourth of 6.75 percent is $718.03 of interest, computed the way 29 CFR 4219.32(c)(1) says to compute it.[4][16]"
  },
  faq: [
    {
      q: "Does selling my hotel trigger union pension withdrawal liability?",
      a: "If the hotel contributes to a multiemployer defined benefit plan and the sale ends that obligation, yes: 29 U.S.C. 1383(a) treats permanently ceasing to contribute, or ceasing all covered operations, as a complete withdrawal.[1] Hotels get no industry exception."
    },
    {
      q: "Can the buyer take over the pension so I avoid the liability?",
      a: "Yes, under 29 U.S.C. 1384, if the buyer contributes for substantially the same contribution base units, posts a five-year bond or escrow, and the contract makes you secondarily liable for five plan years.[8] All three conditions are required."
    },
    {
      q: "How long do withdrawal liability payments last?",
      a: "The allocation is amortized in level annual payments, billed quarterly. Where that amortization would run past 20 years, 29 U.S.C. 1399(c)(1)(B) limits you to the first 20 annual payments.[2] A mass withdrawal removes that limit."
    },
    {
      q: "Can the pension fund come after my other hotels?",
      a: "Yes. 29 U.S.C. 1301(b)(1) treats all trades or businesses under common control as one employer, so entities in the controlled group can be reached.[7] Single-asset LLCs do not change that analysis."
    },
    {
      q: "How do I find out the number before I sign anything?",
      a: "Ask the plan in writing. 29 U.S.C. 1021(l) requires an estimate of your withdrawal liability, with the assumptions and data behind it, within 180 days, once in any 12-month period, for a reasonable charge.[3]"
    },
    {
      q: "Does selling the LLC instead of the hotel avoid it?",
      a: "Often, because the obligation continues rather than ceasing. 29 U.S.C. 1398 says a change in business form is not a withdrawal if contributions are uninterrupted.[12] The buyer then inherits the plan and the exposure, and will price that."
    },
    {
      q: "The plan took federal rescue money. Is it funded now?",
      a: "For participants, largely. For your bill, PBGC's conditions cut the other way: the plan must use the lower 29 CFR 4044.54 interest assumptions for at least ten plan years and must exclude the assistance from assets during the phase-in.[24]"
    },
    {
      q: "What interest does the plan charge if I pay late?",
      a: "Unless its own rules say otherwise, 29 CFR 4219.32(b) uses the prime rate quoted on the fifteenth of the month before each quarter. PBGC's table shows 6.75 percent for all four quarters of 2026 and 8.50 percent through 2024.[4][16][17]"
    }
  ],
  sources: [
    {
      n: 1,
      label: "29 U.S.C. 1383 (ERISA 4203), complete withdrawal, including the building and construction, entertainment, trucking, household goods moving and public warehousing rules",
      url: "https://www.law.cornell.edu/uscode/text/29/1383",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 2,
      label: "29 U.S.C. 1399 (ERISA 4219), notification, demand, the annual payment formula, the 20-payment limit, mass withdrawal, default and prepayment",
      url: "https://www.law.cornell.edu/uscode/text/29/1399",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 3,
      label: "29 U.S.C. 1021(l) (ERISA 101(l)), notice of potential withdrawal liability within 180 days",
      url: "https://www.law.cornell.edu/uscode/text/29/1021",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 4,
      label: "Late or defaulted withdrawal liability interest rates, 2000 to 2027, updated November 13, 2026",
      url: "https://www.pbgc.gov/employers-practitioners/interest-rates/late-defaulted-withdrawal-liability",
      publisher: "Pension Benefit Guaranty Corporation",
      accessed: "2026-12-08"
    },
    {
      n: 5,
      label: "29 U.S.C. 1391 (ERISA 4211), methods for computing withdrawal liability, including subsection (c) and the section 404(c) plan rule in subsection (d)(2)",
      url: "https://www.law.cornell.edu/uscode/text/29/1391",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 6,
      label: "29 CFR 4211.11, plan sponsor adoption of modifications and simplified methods without PBGC approval",
      url: "https://www.law.cornell.edu/cfr/text/29/4211.11",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 7,
      label: "29 U.S.C. 1301, definitions, including contribution base unit in (a)(11) and the common control rule in (b)(1)",
      url: "https://www.law.cornell.edu/uscode/text/29/1301",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 8,
      label: "29 U.S.C. 1384 (ERISA 4204), sale of assets, the bond or escrow amount, five-year secondary liability and the unrelated party definition",
      url: "https://www.law.cornell.edu/uscode/text/29/1384",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 9,
      label: "How to sell a hotel: the 24-week transaction process",
      url: "/process",
      publisher: "Matthews Hotel Markets (first-party)",
      accessed: "2026-12-08"
    },
    {
      n: 10,
      label: "29 U.S.C. 1392 (ERISA 4212), obligation to contribute, and transactions to evade or avoid liability in subsection (c)",
      url: "https://www.law.cornell.edu/uscode/text/29/1392",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 11,
      label: "29 U.S.C. 1321(b)(1) (ERISA 4021), plans excluded from title IV coverage, including individual account plans",
      url: "https://www.law.cornell.edu/uscode/text/29/1321",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 12,
      label: "29 U.S.C. 1398 (ERISA 4218), withdrawal not to occur because of a change in business form",
      url: "https://www.law.cornell.edu/uscode/text/29/1398",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 13,
      label: "29 U.S.C. 1385 (ERISA 4205), partial withdrawal, the 70-percent contribution decline and partial cessation tests",
      url: "https://www.law.cornell.edu/uscode/text/29/1385",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 14,
      label: "29 U.S.C. 1393 (ERISA 4213), actuarial assumptions and the definition of unfunded vested benefits",
      url: "https://www.law.cornell.edu/uscode/text/29/1393",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 15,
      label: "29 U.S.C. 1401 (ERISA 4221), arbitration, the presumption that the plan sponsor's determination is correct, and payment during arbitration",
      url: "https://www.law.cornell.edu/uscode/text/29/1401",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 16,
      label: "29 CFR 4219.32, interest on overdue, defaulted and overpaid withdrawal liability, including the prime rate quotation rule and the calculation method",
      url: "https://www.law.cornell.edu/cfr/text/29/4219.32",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 17,
      label: "29 CFR 4219.33, plan rules concerning overdue and defaulted withdrawal liability",
      url: "https://www.law.cornell.edu/cfr/text/29/4219.33",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 18,
      label: "29 CFR 4204.11, variance of the bond, escrow and sale-contract requirements",
      url: "https://www.law.cornell.edu/cfr/text/29/4204.11",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 19,
      label: "29 CFR 4204.12, de minimis transactions, the lesser of $250,000 or two percent test",
      url: "https://www.law.cornell.edu/cfr/text/29/4204.12",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 20,
      label: "29 CFR 4204.13, net income and net tangible assets tests, including the 150 percent net income test",
      url: "https://www.law.cornell.edu/cfr/text/29/4204.13",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 21,
      label: "29 U.S.C. 1405 (ERISA 4225), limitation on withdrawal liability, the sale-of-assets schedule in (a)(2), the insolvency rule in (b), and the 2006 amendment note applying the current schedule to sales on or after January 1, 2007; sequence of adjustments at 29 U.S.C. 1381(b)(1)",
      url: "https://www.law.cornell.edu/uscode/text/29/1405",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 22,
      label: "29 U.S.C. 1389 (ERISA 4209), de minimis reduction",
      url: "https://www.law.cornell.edu/uscode/text/29/1389",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 23,
      label: "29 U.S.C. 1451(f) (ERISA 4301(f)), limitation period for actions",
      url: "https://www.law.cornell.edu/uscode/text/29/1451",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 24,
      label: "29 CFR 4262.16(g), special financial assistance conditions on withdrawal liability: the 4044.54 interest assumption and the phase-in of assistance",
      url: "https://www.law.cornell.edu/cfr/text/29/4262.16",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 25,
      label: "Special financial assistance application status workbook, Approved and Under Review sheets, updated December 4, 2026",
      url: "https://www.pbgc.gov/sites/default/files/documents/sfa-application-status-current.xlsx",
      publisher: "Pension Benefit Guaranty Corporation",
      accessed: "2026-12-08"
    },
    {
      n: 26,
      label: "29 CFR 4044.54, interest assumptions and the construction of the 4044 yield curve",
      url: "https://www.law.cornell.edu/cfr/text/29/4044.54",
      publisher: "Cornell Law School, Legal Information Institute",
      accessed: "2026-12-08"
    },
    {
      n: 27,
      label: "Allocation of Assets in Single-Employer Plans; Interest Assumptions for Valuing Benefits, 91 FR 65110, October 14, 2026, effective October 31, 2026",
      url: "https://www.govinfo.gov/content/pkg/FR-2026-10-14/html/2026-21019.htm",
      publisher: "U.S. Government Publishing Office",
      accessed: "2026-12-08"
    },
    {
      n: 28,
      label: "Hotel loan rate sheet, December 2026 edition",
      url: "/rates",
      publisher: "Matthews Hotel Markets (first-party)",
      accessed: "2026-12-08"
    }
  ],
  related: {
    hub: "/sell-a-hotel",
    siblings: [
      "/sell-a-hotel/asset-sale-vs-entity-sale",
      "/sell-a-hotel/employees-when-you-sell",
      "/sell-a-hotel/documents-needed",
      "/sell-a-hotel/taxes-when-selling-a-hotel",
      "/sell-a-hotel/how-long-it-takes"
    ],
    glossary: [
      "/glossary/bov",
      "/glossary/noi",
      "/glossary/dscr"
    ],
    data: [
      "/rates"
    ]
  },
  cta: {
    label: "Talk through a union hotel sale",
    href: "/contact"
  },
  brandSentence: "Matthews Hotel Markets prices a pension claim into the deal rather than around it, and writes the broker opinion of value that the escrow gets negotiated against."
};

export default page;
