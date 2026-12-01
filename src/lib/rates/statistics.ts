/**
 * Hotel financing statistics, for /data/hotel-financing-statistics.
 *
 * RULE: one sentence, one number, one link, two dates. `asOf` is the date the
 * source itself carries. `verified` is the date a person on this team opened
 * the link and read the number off the page. If a number cannot get all five
 * of those, it does not go in this file.
 *
 * Every entry below was opened and read on 2026-09-17. The SOFR, Prime,
 * FOMC, target-range and SBA 7(a) entries were re-read on 2026-09-18 for the
 * correction that followed the September 16 FOMC decision, and the Prime, FOMC,
 * target-range and SBA 7(a) maximum entries again on 2026-09-21. Where the reading was
 * taken from a trade publication quoting a primary research house rather than
 * from the research house directly, `note` says so, because a reader deserves
 * to know how many hands the number passed through.
 *
 * For the December 2026 rate sheet edition, every entry in the rates-and-spreads
 * and SBA groups was re-read at its publisher on 2026-12-01: the Treasury par
 * yield curve, the NY Fed SOFR series, FRED DPRIME, the H.15 release dated
 * November 30, 2026, the FOMC calendar and the October 28, 2026 statement, both
 * SBA program pages, 13 CFR 120.160 and 120.910, SOP 50 10 8.1 in the document
 * itself, and the November 504 debenture pricing at SomerCor and CDC Small
 * Business Finance.
 *
 * Three widely repeated figures are deliberately ABSENT and are listed in
 * REMOVED_FIGURES below, which renders on the page. They were carried on this
 * site before and could not be verified.
 */

export type StatGroup =
  | "rates-and-spreads"
  | "sba"
  | "lending-volume"
  | "maturities-and-distress"
  | "transactions-and-cap-rates"
  | "operating-fundamentals";

export type Stat = {
  id: string;
  group: StatGroup;
  text: string;
  sourceName: string;
  publisher: string;
  url: string;
  /** Date the source carries. */
  asOf: string;
  /** Date a person here last opened the link. */
  verified: string;
  note?: string;
};

export const STAT_GROUPS: { key: StatGroup; label: string; blurb: string }[] = [
  {
    key: "rates-and-spreads",
    label: "Rates and spreads",
    blurb:
      "The indexes every hotel loan is priced off. All read directly from the institution that publishes them.",
  },
  {
    key: "sba",
    label: "SBA",
    blurb:
      "SBA is the only lender type whose maximum rates and leverage rules are published in writing. This is the most checkable section on the page.",
  },
  {
    key: "lending-volume",
    label: "Lending volume",
    blurb: "How much commercial mortgage debt is being written.",
  },
  {
    key: "maturities-and-distress",
    label: "Maturities and distress",
    blurb:
      "What is coming due and what is not performing. Every figure here names the research house behind it.",
  },
  {
    key: "transactions-and-cap-rates",
    label: "Transaction volume and cap rates",
    blurb: "What hotels are trading and at what pricing.",
  },
  {
    key: "operating-fundamentals",
    label: "Operating fundamentals",
    blurb:
      "Demand, rate and profit. Two credible houses disagree about 2026, and both forecasts are below.",
  },
];

const V = "2026-09-17";
/** Re-verified 2026-09-21, when the Fed's H.15 and FRED DPRIME printed the post-hike Prime. */
const V3 = "2026-09-21";
/** Re-verified 2026-10-01 for the October 2026 edition. */
const V4 = "2026-10-01";
/** Re-verified 2026-10-26: the Trepp distress readings against their newest public coverage. */
const V5 = "2026-10-26";
/**
 * Re-verified 2026-12-01 for the December 2026 rate sheet edition: the Treasury
 * par yield curve CSV for 2026, the NY Fed SOFR series, FRED DPRIME, the H.15
 * release dated November 30, 2026, the FOMC calendar and the October 28, 2026
 * statement, both SBA program pages, 13 CFR 120.160 and 120.910, SOP 50 10 8.1
 * read in the document itself, and the November 504 debenture pricing at
 * SomerCor and CDC Small Business Finance.
 */
const V7 = "2026-12-01";

const TREASURY = {
  sourceName: "Daily Treasury Par Yield Curve Rates",
  publisher: "U.S. Department of the Treasury",
  url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve",
};

export const STATS: Stat[] = [
  /* ------------------------------------------------- rates and spreads */
  {
    id: "ust10",
    group: "rates-and-spreads",
    text: "The 10-year Treasury yield was 4.93% on November 30, 2026.",
    ...TREASURY,
    asOf: "2026-11-30",
    verified: V7,
  },
  {
    id: "ust7",
    group: "rates-and-spreads",
    text: "The 7-year Treasury yield was 4.83% on November 30, 2026.",
    ...TREASURY,
    asOf: "2026-11-30",
    verified: V7,
  },
  {
    id: "ust5",
    group: "rates-and-spreads",
    text: "The 5-year Treasury yield was 4.76% on November 30, 2026.",
    ...TREASURY,
    asOf: "2026-11-30",
    verified: V7,
  },
  {
    id: "ust2",
    group: "rates-and-spreads",
    text: "The 2-year Treasury yield was 4.74% on November 30, 2026.",
    ...TREASURY,
    asOf: "2026-11-30",
    verified: V7,
  },
  {
    id: "ust30",
    group: "rates-and-spreads",
    text: "The 30-year Treasury yield was 5.31% on November 30, 2026, and the 20-year was higher at 5.35%.",
    ...TREASURY,
    asOf: "2026-11-30",
    verified: V7,
  },
  {
    id: "curve-5s10s",
    group: "rates-and-spreads",
    text: "The gap between the 5-year and 10-year Treasury was 17 basis points on November 30, 2026, so a borrower choosing a 10-year fixed term over a 5-year paid about 17 basis points for the extra five years of certainty.",
    ...TREASURY,
    asOf: "2026-11-30",
    verified: V7,
    note: "Arithmetic on the two published yields, 4.93% less 4.76%. The same gap was 20 basis points on September 30, 2026, so the curve flattened 3 basis points over the two months.",
  },
  {
    id: "ust10-month",
    group: "rates-and-spreads",
    text: "The 10-year Treasury fell 36 basis points between September 30 and November 30, 2026, from 5.29% to 4.93%, unwinding the 54 basis point rise of September.",
    ...TREASURY,
    asOf: "2026-11-30",
    verified: V7,
    note: "It did not move in a line. The same series reads 4.94% on October 30 and 5.15% on November 13 before ending November at 4.93%.",
  },
  {
    id: "ust5-month",
    group: "rates-and-spreads",
    text: "The 5-year Treasury fell 33 basis points over the same stretch, from 5.09% to 4.76%, flattening the 5s10s curve by 3 basis points.",
    ...TREASURY,
    asOf: "2026-11-30",
    verified: V7,
  },
  {
    id: "sofr",
    group: "rates-and-spreads",
    text: "SOFR, the index under almost every floating-rate hotel bridge loan, was 4.03% for November 30, 2026.",
    sourceName: "Secured Overnight Financing Rate",
    publisher: "Federal Reserve Bank of New York",
    url: "https://www.newyorkfed.org/markets/reference-rates/sofr",
    asOf: "2026-11-30",
    verified: V7,
  },
  {
    id: "sofr-month",
    group: "rates-and-spreads",
    text: "SOFR rose 13 basis points between September 30 and November 30, 2026, from 3.90% to 4.03%. Fixed-rate term debt got cheaper over the same two months, so floating and fixed moved in opposite directions.",
    sourceName: "Secured Overnight Financing Rate",
    publisher: "Federal Reserve Bank of New York",
    url: "https://www.newyorkfed.org/markets/reference-rates/sofr",
    asOf: "2026-11-30",
    verified: V7,
  },
  {
    id: "prime",
    group: "rates-and-spreads",
    text: "The prime rate moved from 6.75% to 7.00% effective September 17, 2026, as BNY and PNC announced after the Fed's September 16 increase.",
    sourceName: "BNY Increases Prime Lending Rate to 7.00%",
    publisher: "The Bank of New York Mellon Corporation, via PR Newswire",
    url: "https://www.prnewswire.com/news-releases/bny-increases-prime-lending-rate-to-7-00-302881066.html",
    asOf: "2026-09-16",
    verified: V4,
    note: "PNC announced the same 7.00% rate, also effective September 17. The Federal Reserve's H.15 release and the FRED DPRIME series have since printed 7.00% for September 17, 2026, confirming the announcements. Re-checked October 1, 2026: Prime is still 7.00%, with H.15 printing it for September 23 through 29 and DPRIME for September 28, and the FOMC has not met since September 16. Re-checked November 30, 2026: Prime is still 7.00%, with the H.15 release of November 27, 2026 printing it for November 20 through 25, and the October 27 and 28 FOMC meeting held the target range. Re-checked December 1, 2026: still 7.00%, with the H.15 release dated November 30, 2026 printing it for November 23 through 27 and DPRIME printing it through November 23. Corrected September 18, 2026: this entry first read 6.75%.",
  },
  {
    id: "fomc",
    group: "rates-and-spreads",
    text: "The FOMC raised the target range for the federal funds rate by 25 basis points to 3-3/4 to 4 percent on September 16, 2026, on a 12 to 0 vote.",
    sourceName: "FOMC statement, September 16, 2026",
    publisher: "Board of Governors of the Federal Reserve System",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm",
    asOf: "2026-09-16",
    verified: V3,
  },
  {
    id: "fedtaru",
    group: "rates-and-spreads",
    text: "The upper limit of the federal funds target range moved to 4.00% effective September 17, 2026.",
    sourceName: "Federal Funds Target Range, Upper Limit (DFEDTARU)",
    publisher: "Federal Reserve Bank of St. Louis (FRED)",
    url: "https://fred.stlouisfed.org/series/DFEDTARU",
    asOf: "2026-09-17",
    verified: V3,
  },
  {
    id: "fomc-2026-10-hold",
    group: "rates-and-spreads",
    text: "The FOMC voted 10 to 2 to maintain the target range at 3-3/4 to 4 percent on October 28, 2026, with Lisa D. Cook and Beth M. Hammack preferring a quarter-point increase.",
    sourceName: "FOMC statement, October 28, 2026",
    publisher: "Board of Governors of the Federal Reserve System",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm",
    asOf: "2026-10-28",
    verified: V7,
    note: "Because the target range did not move, neither Prime nor the SBA 7(a) maximum allowable rate moved on this decision.",
  },
  {
    id: "fomc-next",
    group: "rates-and-spreads",
    text: "The last FOMC meeting of 2026 is scheduled for December 8 and 9, so Prime and the SBA 7(a) maximum allowable rate cannot change on a policy move before then.",
    sourceName: "FOMC meeting calendar, 2026",
    publisher: "Board of Governors of the Federal Reserve System",
    url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
    asOf: "2026-11-18",
    verified: V7,
    note: "Re-read December 1, 2026; the calendar still carries a November 18, 2026 page date. This entry previously pointed at the October 27 and 28 meeting as the next one. That meeting held the target range at 3-3/4 to 4 percent, so neither Prime nor the SBA 7(a) maximum allowable rate moved on it, and the upper limit of the target range is still 4.00%.",
  },

  /* --------------------------------------------------------------- SBA */
  {
    id: "sba-7a-spread-large",
    group: "sba",
    text: "SBA caps the spread on a variable-rate 7(a) loan over $350,000 at the base rate plus 3.00%.",
    sourceName: "7(a) loan program: terms, conditions, and eligibility",
    publisher: "U.S. Small Business Administration",
    url: "https://www.sba.gov/sba-lenders/#7a-terms",
    asOf: "2026-12-01",
    verified: V7,
  },
  {
    id: "sba-7a-spread-tiers",
    group: "sba",
    text: "Below $350,000 the published caps step up: base plus 4.50% from $250,001 to $350,000, base plus 6.00% from $50,001 to $250,000, and base plus 6.50% at $50,000 or less.",
    sourceName: "7(a) loan program: terms, conditions, and eligibility",
    publisher: "U.S. Small Business Administration",
    url: "https://www.sba.gov/sba-lenders/#7a-terms",
    asOf: "2026-12-01",
    verified: V7,
  },
  {
    id: "sba-7a-max-today",
    group: "sba",
    text: "At Prime of 7.00%, unchanged since September 17, 2026, the maximum allowable rate on a variable-rate 7(a) hotel loan over $350,000 is 10.00%.",
    sourceName: "7(a) loan program: terms, conditions, and eligibility",
    publisher: "U.S. Small Business Administration",
    url: "https://www.sba.gov/sba-lenders/#7a-terms",
    asOf: "2026-12-01",
    verified: V7,
    note: "Prime plus the 3.00% cap SBA publishes. The 7.00% Prime is from the BNY and PNC announcements listed above, and is now also printed for September 17, 2026 in the Federal Reserve's H.15 release and the FRED DPRIME series. Re-read December 1, 2026: Prime is still 7.00%, so the ceiling is still 10.00%. Corrected September 18, 2026: this entry first read 9.75%, on the 6.75% Prime then last printed by FRED on September 15.",
  },
  {
    id: "sba-7a-max-loan",
    group: "sba",
    text: "The maximum 7(a) loan is $5 million, which is the binding constraint on most hotel acquisitions.",
    sourceName: "7(a) loan program: terms, conditions, and eligibility",
    publisher: "U.S. Small Business Administration",
    url: "https://www.sba.gov/sba-lenders/#7a-terms",
    asOf: "2026-12-01",
    verified: V7,
  },
  {
    id: "sba-7a-maturity",
    group: "sba",
    text: "SBA's maximum 7(a) maturity for real estate is 25 years, plus any additional period needed to complete construction or improvements.",
    sourceName: "7(a) loan program: terms, conditions, and eligibility",
    publisher: "U.S. Small Business Administration",
    url: "https://www.sba.gov/sba-lenders/#7a-terms",
    asOf: "2026-12-01",
    verified: V7,
  },
  {
    id: "sba-7a-guaranty",
    group: "sba",
    text: "SBA guarantees up to 85% of a 7(a) loan of $150,000 or less and up to 75% above $150,000, which is why a lender's credit box on a hotel loosens above the guaranty and not below it.",
    sourceName: "7(a) loan program: terms, conditions, and eligibility",
    publisher: "U.S. Small Business Administration",
    url: "https://www.sba.gov/sba-lenders/#7a-terms",
    asOf: "2026-12-01",
    verified: V7,
  },
  {
    id: "sba-504-debenture-25",
    group: "sba",
    text: "The 25-year SBA 504 debenture priced at an all-in effective rate of 6.57% on November 5, 2026, including CDC, SBA and central servicing agent fees.",
    sourceName: "November 2026 SBA 504 debenture pricing",
    publisher: "SomerCor (Certified Development Company), republishing NADCO pricing",
    url: "https://somercor.com/november-2026-sba-504-interest-rates/",
    asOf: "2026-11-05",
    verified: V7,
    note: "Corroborated independently by CDC Small Business Finance at 6.574% for the same November 5 funding. This is the latest published sale: December pricing had not happened when this page was last reviewed.",
  },
  {
    id: "sba-504-debenture-others",
    group: "sba",
    text: "The 20-year debenture priced at 6.58% in the same November 5, 2026 sale.",
    sourceName: "November 2026 SBA 504 debenture pricing",
    publisher: "SomerCor (Certified Development Company), republishing NADCO pricing",
    url: "https://somercor.com/november-2026-sba-504-interest-rates/",
    asOf: "2026-11-05",
    verified: V7,
    note: "The 10-year debenture is deliberately left out. SomerCor publishes 6.58% and CDC Small Business Finance 6.590% for the same sale, and rather than pick between two sources that disagree by a basis point this entry does not state it.",
  },
  {
    id: "sba-504-vs-ust",
    group: "sba",
    text: "At 6.57%, the 25-year 504 debenture priced 164 basis points above the 10-year Treasury of 4.93% on November 30, 2026, widening from 125 basis points in the October rate sheet edition because the Treasury fell 36 basis points while the debenture rose 3.",
    sourceName: "November 2026 SBA 504 debenture pricing",
    publisher: "SomerCor (Certified Development Company), republishing NADCO pricing",
    url: "https://somercor.com/november-2026-sba-504-interest-rates/",
    asOf: "2026-11-05",
    verified: V7,
    note: "Arithmetic on two published figures, the 6.57% debenture priced November 5 and the 4.93% 10-year Treasury of November 30, 2026. The comparison is fixed at those two dates, because the debenture reprices in a monthly sale and the Treasury reprices daily. Corrected October 1, 2026: this entry previously said the debenture priced inside the 10-year Treasury, which inverted the comparison. It is above it, and always was.",
  },
  {
    id: "sba-504-hotel-equity",
    group: "sba",
    text: "A hotel is a Limited or Special Purpose Property in SBA's SOP 50 10 8.1, effective October 1, 2026, so under 13 CFR 120.910 the borrower must contribute at least 15% of project cost, capping a 504 structure at 85% of cost.",
    sourceName: "SOP 50 10 8.1, Section C, Ch. 1, Para. E.1.c, Borrower's Contribution and the Limited or Special Purpose Property list, which names hotels, motels and other lodging facilities (p. 244), applying 13 CFR 120.910",
    publisher: "U.S. Small Business Administration",
    url: "https://legacy.sba.gov/document/sop-50-10-lender-development-company-loan-programs",
    asOf: "2026-10-01",
    verified: V7,
  },
  {
    id: "sba-504-newbiz-equity",
    group: "sba",
    text: "If the hotel is also a new business, meaning in operation two years or less, the required contribution rises to 20% and the ceiling falls to 80% of cost.",
    sourceName: "13 CFR 120.910, How much must the Borrower contribute?",
    publisher: "Code of Federal Regulations",
    url: "https://www.law.cornell.edu/cfr/text/13/120.910",
    asOf: "2026-12-01",
    verified: V7,
  },
  {
    id: "sba-504-standard-equity",
    group: "sba",
    text: "For an ordinary, non-special-purpose property with an established operator, the 504 contribution requirement is only 10%, which is why the hotel-specific 15% surprises first-time hotel buyers.",
    sourceName: "13 CFR 120.910, How much must the Borrower contribute?",
    publisher: "Code of Federal Regulations",
    url: "https://www.law.cornell.edu/cfr/text/13/120.910",
    asOf: "2026-12-01",
    verified: V7,
  },
  {
    id: "sba-504-max",
    group: "sba",
    text: "A 504 debenture on a hotel caps at $5 million (the $5.5 million limit applies only to small manufacturers and energy projects), and 10, 20 and 25 year maturities are available.",
    sourceName: "SOP 50 10 8.1, Section C, Ch. 1, Para. D.1, Debenture Limits (p. 243)",
    publisher: "U.S. Small Business Administration",
    url: "https://legacy.sba.gov/document/sop-50-10-lender-development-company-loan-programs",
    asOf: "2026-10-01",
    verified: V7,
  },
  {
    id: "sba-504-manufacturing",
    group: "sba",
    text: "The 25-year manufacturing debenture priced 23 basis points lower at 6.34% on November 5, 2026, a spread hotels do not get because the annual service fee waiver does not apply to them.",
    sourceName: "SBA 504 rates and rate history",
    publisher: "CDC Small Business Finance",
    url: "https://cdcloans.com/sba-504-rates/",
    asOf: "2026-11-05",
    verified: V7,
  },

  /* ---------------------------------------------------- lending volume */
  {
    id: "mba-2026-originations",
    group: "lending-volume",
    text: "The Mortgage Bankers Association forecasts total commercial mortgage originations of $805.5 billion in 2026, up 27% from the $633.7 billion expected for 2025.",
    sourceName:
      "MBA CREF Forecast: Total Commercial Mortgage Originations to Increase 27 Percent to $805 Billion in 2026",
    publisher: "Mortgage Bankers Association",
    url: "https://www.mba.org/news-and-research/newsroom/news/2026/02/09/mba-cref-forecast--total-commercial-mortgage-originations-to-increase-27-percent-to--805-billion-in-2026",
    asOf: "2026-02-09",
    verified: V,
  },
  {
    id: "mba-2026-multifamily",
    group: "lending-volume",
    text: "Multifamily accounts for $399.2 billion of that 2026 forecast, up from $330.6 billion expected in 2025, so roughly half of all commercial mortgage volume is apartments rather than the other property types.",
    sourceName:
      "MBA CREF Forecast: Total Commercial Mortgage Originations to Increase 27 Percent to $805 Billion in 2026",
    publisher: "Mortgage Bankers Association",
    url: "https://www.mba.org/news-and-research/newsroom/news/2026/02/09/mba-cref-forecast--total-commercial-mortgage-originations-to-increase-27-percent-to--805-billion-in-2026",
    asOf: "2026-02-09",
    verified: V,
  },
  {
    id: "mba-maturities-share",
    group: "lending-volume",
    text: "The MBA reports that 17% of outstanding commercial and multifamily mortgage balances mature in 2026.",
    sourceName:
      "MBA: 17% of Commercial and Multifamily Mortgage Balances to Mature in 2026",
    publisher: "Mortgage Bankers Association (via MBA Newslink)",
    url: "https://newslink.mba.org/cmf-newslinks/2026/february/mba-commercial-multifamily-newslink-thursday-feb-12-2026/mba-17-of-commercial-and-multifamily-mortgage-balances-to-mature-in-2026/",
    asOf: "2026-02-12",
    verified: V,
  },

  /* --------------------------------------------- maturities & distress */
  {
    id: "trepp-hotel-2026-maturities",
    group: "maturities-and-distress",
    text: "Trepp counts $18.7 billion of hotel CMBS debt maturing in 2026.",
    sourceName: "4 trends reshaping the 2026 hospitality investment market",
    publisher: "Hotel Dive, citing Trepp",
    url: "https://www.hoteldive.com/news/trends-reshaping-2026-hospitality-investment-market/826807/",
    asOf: "2026-08-03",
    verified: V,
    note: "Read from a trade publication quoting Trepp, not from Trepp directly. A larger 2026-plus-2027 figure circulates widely; we could not source it and do not publish it. See the removed figures below.",
  },
  {
    id: "trepp-hotel-floating",
    group: "maturities-and-distress",
    text: "Nearly 70% of that $18.7 billion of 2026 hotel CMBS maturities carries a floating rate, which is why SOFR rather than the 10-year Treasury is the number that decides whether those loans can extend.",
    sourceName: "4 trends reshaping the 2026 hospitality investment market",
    publisher: "Hotel Dive, citing Trepp",
    url: "https://www.hoteldive.com/news/trends-reshaping-2026-hospitality-investment-market/826807/",
    asOf: "2026-08-03",
    verified: V,
  },
  {
    id: "trepp-overall-delinquency",
    group: "maturities-and-distress",
    text: "The overall CMBS delinquency rate was 8.02% in September 2026, up 17 basis points from August.",
    sourceName: "Multifamily CMBS delinquency and servicing rates rose yet again",
    publisher: "Multifamily Dive, citing Trepp",
    url: "https://www.multifamilydive.com/news/cmbs-servicing-federal-reserve-apartment-deliquency/833363/",
    asOf: "2026-10-19",
    verified: V5,
    note: "The August reading of 7.85%, 1 basis point below July, stood here until October 26, 2026.",
  },
  {
    id: "trepp-special-servicing",
    group: "maturities-and-distress",
    text: "The overall CMBS special servicing rate rose 7 basis points in September 2026 to 11.49%, its highest level since February 2013.",
    sourceName: "CMBS Special Servicing Rate Climbs to New Post-2013 High",
    publisher: "Connect CRE, citing Trepp",
    url: "https://www.connectcre.com/stories/cmbs-special-servicing-rate-climbs-to-new-post-2013-high/",
    asOf: "2026-10-14",
    verified: V5,
    note: "Special servicing leads delinquency. A loan moves to special servicing before it misses a payment, so this is the forward-looking of the two rates. The 7 basis point rise in September followed a 33 basis point rise in August, which took the rate to 11.42%. The same release puts lodging special servicing at 8.95% in September, up 21 basis points.",
  },
  {
    id: "trepp-lodging-delinquency",
    group: "maturities-and-distress",
    text: "The lodging CMBS delinquency rate was 5.84% in August 2026, up 49 basis points on the month.",
    sourceName: "Trepp: CMBS Delinquency Rate Falls One Basis Point in August",
    publisher: "MBA Newslink, citing Trepp",
    url: "https://newslink.mba.org/mba-newslinks/2026/september/mba-commercial-multifamily-newslink-april-2/trepp-cmbs-delinquency-rate-falls-one-basis-point-in-august/",
    asOf: "2026-09-08",
    verified: V5,
    note: "This entry carried the July reading of 5.35% and the direction of travel until October 26, 2026, because no release we could open in September stated the August level. Connect CRE, citing the same Trepp report, prints the same 5.84% and the same 49 basis points. The September lodging delinquency rate is still not in any public release we could open on October 26, 2026.",
  },
  {
    id: "cmbs-late-balance",
    group: "maturities-and-distress",
    text: "Just over $47.42 billion of CMBS loans were more than 30 days late as of the August 2026 reading, with office accounting for just more than 42% of that balance.",
    sourceName: "CMBS Delinquency Rate Declines Slightly in August",
    publisher: "Connect CRE, citing Trepp",
    url: "https://www.connectcre.com/stories/cmbs-delinquency-rate-declines-slightly-in-august/",
    asOf: "2026-09-10",
    verified: V,
  },

  /* -------------------------------------- transactions and cap rates */
  {
    id: "jll-2025-volume",
    group: "transactions-and-cap-rates",
    text: "U.S. hotel transaction volume was $24 billion in 2025, up 17.5% year over year.",
    sourceName: "JLL releases 2025 US hotel investment trends report",
    publisher: "JLL",
    url: "https://www.jll.com/en-us/newsroom/jll-releases-2025-us-hotel-investment-trends-report",
    asOf: "2026-01-30",
    verified: V,
  },
  {
    id: "jll-q1-2026-volume",
    group: "transactions-and-cap-rates",
    text: "U.S. hotel transaction volume rose 14.4% year over year to $5.6 billion in the first quarter of 2026, across 227 transactions, up 35% by count.",
    sourceName: "Luxury trades drove US hotel transaction uptick in Q1: JLL",
    publisher: "Hotel Dive, citing JLL",
    url: "https://www.hoteldive.com/news/luxury-trades-drove-us-hotel-transaction-uptick-q1-jll/820221/",
    asOf: "2026-05-14",
    verified: V,
  },
  {
    id: "jll-q1-single-asset",
    group: "transactions-and-cap-rates",
    text: "Single-asset trades made up $5.4 billion of that first-quarter 2026 volume, up 33% year over year, with five single assets trading above $100 million.",
    sourceName: "Luxury trades drove US hotel transaction uptick in Q1: JLL",
    publisher: "Hotel Dive, citing JLL",
    url: "https://www.hoteldive.com/news/luxury-trades-drove-us-hotel-transaction-uptick-q1-jll/820221/",
    asOf: "2026-05-14",
    verified: V,
  },
  {
    id: "jll-q1-pe-share",
    group: "transactions-and-cap-rates",
    text: "Private equity accounted for 34% of first-quarter 2026 U.S. hotel transactions.",
    sourceName: "Luxury trades drove US hotel transaction uptick in Q1: JLL",
    publisher: "Hotel Dive, citing JLL",
    url: "https://www.hoteldive.com/news/luxury-trades-drove-us-hotel-transaction-uptick-q1-jll/820221/",
    asOf: "2026-05-14",
    verified: V,
  },
  {
    id: "jll-vs-peak",
    group: "transactions-and-cap-rates",
    text: "First-quarter 2026 U.S. hotel transaction volume remained 47% below the 2022 cyclical peak, which is the number that matters when someone calls the market recovered.",
    sourceName: "Luxury trades drove US hotel transaction uptick in Q1: JLL",
    publisher: "Hotel Dive, citing JLL",
    url: "https://www.hoteldive.com/news/luxury-trades-drove-us-hotel-transaction-uptick-q1-jll/820221/",
    asOf: "2026-05-14",
    verified: V,
  },
  {
    id: "jll-global-2025",
    group: "transactions-and-cap-rates",
    text: "Global hotel direct investment in 2025 was 22% above the 2023 trough, with the Americas up 27%, EMEA up 4%, and Asia Pacific down 20%.",
    sourceName: "2026 global hotel investment outlook report",
    publisher: "JLL",
    url: "https://www.jll.com/en-us/newsroom/2026-global-hotel-investment-outlook-report",
    asOf: "2026-02-10",
    verified: V,
  },
  {
    id: "mhi-select-service-cap",
    group: "transactions-and-cap-rates",
    text: "The Matthews Hotel Index puts stabilized, PIP-current select-service cap rates at 7.5% to 8.25% in Austin and 7.75% to 8.5% in Dallas for the first quarter of 2026.",
    sourceName: "Matthews Hotel Index, Q1 2026",
    publisher: "Matthews Hotel Markets",
    url: "https://matthewshotelmarkets.com/research/mhi/q1-2026",
    asOf: "2026-01-01",
    verified: V,
    note: "Our own dataset. The per-market table, the methodology and the public sources behind it are on that page.",
  },

  /* ---------------------------------------------- operating fundamentals */
  {
    id: "costar-2026-forecast",
    group: "operating-fundamentals",
    text: "CoStar and Tourism Economics forecast U.S. RevPAR growth of 4.4% for full-year 2026, on ADR growth of 3.1% and occupancy of 63.1%, and RevPAR growth of 2.1% for 2027. They raised the 2026 figure twice during the year, from 0.6% in February and 2.8% in June.",
    sourceName:
      "CoStar, Tourism Economics 'significantly' boost US hotel outlook",
    publisher: "Hotel Dive, citing CoStar and Tourism Economics",
    url: "https://www.hoteldive.com/news/costar-tourism-economics-raise-us-hotel-performance-outlook-2026/827318/",
    asOf: "2026-08-07",
    verified: V,
  },
  {
    id: "cbre-2026-forecast",
    group: "operating-fundamentals",
    text: "CBRE forecasts U.S. RevPAR growth of 2.5% in 2026 and 2.1% in 2027, having raised its 2026 number from 1.2% at the start of the year.",
    sourceName: "U.S. Real Estate Market Outlook Midyear Review 2026, Hotels",
    publisher: "CBRE",
    url: "https://www.cbre.com/insights/books/us-real-estate-market-outlook-midyear-review-2026/hotels",
    asOf: "2026-06-30",
    verified: V,
    note: "CBRE's midyear 2.5% and CoStar's August 4.4% are roughly 190 basis points apart on the same year, and the order flipped during 2026: in February CoStar was the lower of the two at 0.6%. Anyone underwriting to a single RevPAR forecast should know the two most-cited houses disagree, and that both revise.",
  },
  {
    id: "cbre-occupancy",
    group: "operating-fundamentals",
    text: "CBRE forecasts U.S. occupancy of 62.8% in 2026 and 63.0% in 2027, with ADR growth of 1.7% in both years.",
    sourceName: "U.S. Real Estate Market Outlook Midyear Review 2026, Hotels",
    publisher: "CBRE",
    url: "https://www.cbre.com/insights/books/us-real-estate-market-outlook-midyear-review-2026/hotels",
    asOf: "2026-06-30",
    verified: V,
  },
  {
    id: "cbre-segments",
    group: "operating-fundamentals",
    text: "CBRE forecasts 2026 luxury RevPAR growth of 5.2%, roughly double the national pace, against 0.7% for midscale and minus 0.6% for economy.",
    sourceName: "U.S. Real Estate Market Outlook Midyear Review 2026, Hotels",
    publisher: "CBRE",
    url: "https://www.cbre.com/insights/books/us-real-estate-market-outlook-midyear-review-2026/hotels",
    asOf: "2026-06-30",
    verified: V,
    note: "The segments most select-service hotels sit in are the two that are flat to negative.",
  },
  {
    id: "cbre-supply",
    group: "operating-fundamentals",
    text: "Hotel construction has declined for 15 consecutive months and CBRE projects U.S. inventory growth of just 0.7% a year over the next three years.",
    sourceName: "U.S. Real Estate Market Outlook Midyear Review 2026, Hotels",
    publisher: "CBRE",
    url: "https://www.cbre.com/insights/books/us-real-estate-market-outlook-midyear-review-2026/hotels",
    asOf: "2026-06-30",
    verified: V,
  },
  {
    id: "costar-2025-revpar",
    group: "operating-fundamentals",
    text: "U.S. RevPAR fell 0.3% in 2025, the first non-recessionary annual RevPAR decline ever recorded in the U.S. hotel industry.",
    sourceName:
      "2026 forecast shows modest RevPAR growth amid lingering industry headwinds",
    publisher: "Hotel Online, citing STR and Tourism Economics (CoStar Group)",
    url: "https://www.hotel-online.com/news/2026-forecast-shows-modest-revpar-growth-amid-lingering-industry-headwinds",
    asOf: "2026-02-10",
    verified: V,
  },
  {
    id: "ahla-guest-spending",
    group: "operating-fundamentals",
    text: "AHLA forecasts U.S. hotel guest spending of nearly $805 billion in 2026, a 1.7% increase over 2025.",
    sourceName: "AHLA releases 2026 State of the Industry",
    publisher: "American Hotel & Lodging Association",
    url: "https://www.ahla.com/news/ahla-releases-2026-state-industry",
    asOf: "2026-01-27",
    verified: V,
  },
  {
    id: "ahla-taxes",
    group: "operating-fundamentals",
    text: "U.S. hotels generated $85.1 billion in local, state and federal taxes in 2025, and AHLA projects nearly $87 billion in 2026.",
    sourceName: "AHLA releases 2026 State of the Industry",
    publisher: "American Hotel & Lodging Association",
    url: "https://www.ahla.com/news/ahla-releases-2026-state-industry",
    asOf: "2026-01-27",
    verified: V,
  },
  {
    id: "ahla-wages",
    group: "operating-fundamentals",
    text: "The U.S. hotel industry paid nearly $128 billion in wages and benefits in 2025, projected to approach $131 billion in 2026.",
    sourceName: "AHLA releases 2026 State of the Industry",
    publisher: "American Hotel & Lodging Association",
    url: "https://www.ahla.com/news/ahla-releases-2026-state-industry",
    asOf: "2026-01-27",
    verified: V,
  },
  {
    id: "ahla-jobs",
    group: "operating-fundamentals",
    text: "AHLA projects the hotel workforce will grow by more than 30,000 jobs in 2026, bringing direct hotel operations employment to roughly 2.2 million.",
    sourceName: "AHLA releases 2026 State of the Industry",
    publisher: "American Hotel & Lodging Association",
    url: "https://www.ahla.com/news/ahla-releases-2026-state-industry",
    asOf: "2026-01-27",
    verified: V,
  },
  {
    id: "ahla-goppar",
    group: "operating-fundamentals",
    text: "Rising operating expenses kept gross operating profit per available room at roughly 90% of 2019 levels, which is the single most important number in any hotel underwriting argument that starts from RevPAR recovery.",
    sourceName: "AHLA releases 2026 State of the Industry",
    publisher: "American Hotel & Lodging Association",
    url: "https://www.ahla.com/news/ahla-releases-2026-state-industry",
    asOf: "2026-01-27",
    verified: V,
    note: "RevPAR back to 2019 and GOPPAR at 90% of 2019 is a margin story, and margin is what a DSCR test measures.",
  },
];

/**
 * Numbers that were on this site, or are widely repeated in hotel finance
 * commentary, that we could not verify. They render on the page, visibly,
 * with the reason. Publishing the audit is cheaper than defending the number.
 */
export const REMOVED_FIGURES: {
  claim: string;
  why: string;
  instead: string;
}[] = [
  {
    claim: "About $30 billion of U.S. hotel CMBS maturing through year-end 2027.",
    why: "We could not find a published source for it. Trepp's published figure is $18.7 billion maturing in 2026. Adding 2027 may well get above $30 billion, but adding two numbers together and attributing the total to a research house that did not publish it is not sourcing.",
    instead:
      "The Trepp 2026 figure of $18.7 billion is published above, with the share that floats.",
  },
  {
    claim: "Scottsdale March 2026 RevPAR of $339.",
    why: "The figure traces to a source that appears to report short-term rental performance rather than hotel data. A $339 RevPAR is far outside the range hotel benchmarking reports for that market, which is itself the tell.",
    instead:
      "Market-level hotel figures are in the Matthews Hotel Index, sourced and dated per quarter.",
  },
  {
    claim: "An AHLA forecast of 1.349 billion sold room nights.",
    why: "It is not in AHLA's public 2026 State of the Industry release, which we read on 2026-09-17. That release publishes guest spending, tax contribution, wages and employment, not room nights. The figure may exist in the paid full report, which we have not read and therefore cannot cite.",
    instead:
      "The AHLA figures that are in the public release are published above.",
  },
];

export function statsIn(group: StatGroup): Stat[] {
  return STATS.filter((s) => s.group === group);
}
