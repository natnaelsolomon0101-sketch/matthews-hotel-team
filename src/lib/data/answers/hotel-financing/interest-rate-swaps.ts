/**
 * My hotel loan has an interest rate swap. What happens when I sell or refinance?
 * Answer page: /hotel-financing/interest-rate-swaps
 *
 * Written 2026-11-30 from 17 CFR part 23 subpart H, 17 CFR 1.3 and 17 CFR
 * part 50 read through the eCFR versioner API on the title 17 issue of
 * November 16, 2026, 12 CFR part 349 subpart A on the title 12 issue of
 * November 25, 2026, 7 U.S.C. 1a, 11 U.S.C. 101, 362 and 560 and 12 U.S.C.
 * 1821 on Cornell LII, 26 CFR 1.446-3, 1.446-4 and 1.1221-2 and 26 U.S.C.
 * 1234A on Cornell LII, the New York Fed's published SOFR for November 27,
 * 2026 and the Treasury par yield curve for the same day. Every figure in the
 * worked example is recomputed by scripts/check-swap-math.mjs.
 *
 * Do not hand-edit prose here without bumping `lastUpdated`.
 */
import type { AnswerPage } from "../types";

export const page: AnswerPage = {
  slug: "interest-rate-swaps",
  cluster: "hotel-financing",
  isHub: false,
  title: "Hotel Loan Interest Rate Swaps",
  description: "Paying off the loan does not end the swap. How the termination amount is calculated, who pays whom, what your dealer owes you, and when the tax lands.",
  h1: "My hotel loan has an interest rate swap. What happens when I sell or refinance?",
  lastUpdated: "2026-12-01",
  authorSlug: "luke-thompson",
  reviewerSlug: "miles-cortez",
  targetPrompts: [
    "My hotel loan has an interest rate swap. What happens when I sell or refinance?",
    "What does it cost to break an interest rate swap on a hotel loan?",
    "How is a swap termination payment calculated?",
    "Can my buyer assume the interest rate swap on my hotel loan?",
    "Is the daily mark on my swap the same as the breakage quote?",
    "Do I have to post collateral on a hotel loan swap?",
    "Is a swap termination payment taxable income?"
  ],
  answer: "The swap is a separate contract from the note, so paying off the loan does not end it. One side owes the other a termination amount: the present value of the rate difference over the time left. Who pays depends on your fixed rate against the current market. SOFR was 3.98 percent on November 27, 2026.[1] On an uncleared swap the dealer owes you a daily mark.[2]",
  takeaways: [
    "Prepaying the loan does not cancel the swap. Two documents, two end dates, and the swap runs to its own.",
    "The termination amount is arithmetic, not a penalty: notional times the gap between your fixed rate and the market rate for the time left, discounted. Below, $119,603.61 on a $14,000,000 swap with two years to run.",
    "The daily mark your dealer must send is not a termination quote. The rule requiring it says so: it is an estimate and may not be a price at which either side would terminate the swap.[2]",
    "Handing the swap to your buyer is a taxable event for you. 26 CFR 1.446-3(h)(1) treats an assignment as a termination payment, recognized in the year it happens.[3]"
  ],
  sections: [
    {
      h2: "What is the swap actually doing on top of my loan?",
      lead: "It is a second contract, signed with a bank or its hedge desk: you pay a fixed rate and receive the floating index your loan charges, and the two legs net to a fixed cost.",
      body: "The loan charges the index plus a credit spread. The swap pays you the index and takes a fixed rate back. Add the fixed rate to the spread for the all-in cost: below, 3.85 plus 2.60, or 6.45 percent, against 6.58 percent left floating at the 3.98 percent SOFR of November 27, 2026.[1]\n\nThe swap is also why your terms looked rigid. A bank writing swaps only for its own borrowers relies on a carve-out in the definition of swap dealer: loan-origination swaps with a customer do not count toward dealer status, but only if the swap is entered no earlier than 90 days before and no later than 180 days after the loan, its duration does not extend beyond the loan, the bank funds at least 10 percent of the maximum principal, and the notional never exceeds the principal outstanding.[4] So the swap cannot outlast the loan, cannot exceed the balance, and has to be signed near closing. Those are not house rules.\n\nFor the instrument that costs cash up front and nothing to exit, see [interest rate caps](/hotel-financing/interest-rate-caps) and [SOFR](/glossary/sofr)."
    },
    {
      h2: "What does it cost to get out when I sell or refinance?",
      lead: "A termination amount equal to the present value of the gap between your fixed rate and the market fixed rate for the time remaining, running in whichever direction that gap points.",
      body: "Three inputs decide it: the notional, the gap in rate, and the time left. Nothing else. A 45 basis point gap on $14,000,000 is worth $61,225.82 with one year to run and $228,325.05 with four, on the Treasury par curve of November 27, 2026.[5]\n\nDirection is the part owners get backwards. You pay fixed and receive floating, so a rise in rates since you signed makes the swap an asset to you, and the dealer writes the check at closing. A fall makes it a liability. Nobody is penalized either way, which is the difference between a swap and a fixed-rate loan's [prepayment penalty](/hotel-financing/prepayment-penalties), where yield maintenance and defeasance run one way only.\n\nTwo inputs are public and one is not. The index and the Treasury curve are published daily.[1][5] The market fixed rate for your remaining term comes off a swap curve no free public source publishes, and the dealer adds a credit and funding charge it does not publish either. So do the arithmetic from a rate you ask the dealer to state, then compare it to the quote. Where the loan is maturing too, [refinance or sell](/hotel-financing/refinance-or-sell) frames the decision this number feeds."
    },
    {
      h2: "Is the daily mark the number I will pay?",
      lead: "No, and the rule requiring the mark says so in terms: it is an estimate and may not be a price at which either side would replace or terminate the swap.",
      body: "On an uncleared swap that is not variation margined, a registered swap dealer must provide a daily mark through the term, at the close of business or another agreed time.[2] It must disclose the methodology behind the mark, may withhold proprietary model detail, and must tell you the mark is an estimate, that margin calls may rest on something else, and that it may differ from the dealer's own books.[2]\n\nThe mark is the running score. The termination amount is a quote. Ask for it in writing, with the rate and discount convention it used, tied to a payoff date.\n\nOne step comes first: find out who your counterparty is. These duties fall on a registered swap dealer, and a bank stays outside registration while its dealing notional is no more than $8 billion over 12 months, with loan-origination swaps not counted at all.[4] So the institution on your swap may not be a dealer at all. The confirmation names the counterparty."
    },
    {
      h2: "Can the buyer take the swap instead of me paying it off?",
      lead: "Sometimes, by assignment, and only where the dealer approves the buyer and the loan is being assumed rather than repaid.",
      body: "The swap was documented against a particular loan, and the carve-out the bank relies on keeps the swap inside that loan's term and balance.[4] A swap cannot ride along to a buyer who is paying the loan off.\n\nWhere the loan is assumed, the swap can be assigned if the dealer underwrites the buyer. Your side is not deferred by doing it. 26 CFR 1.446-3(h)(1) counts a payment to assign all or a proportionate part of the remaining rights and obligations as a termination payment, including one paid by a third party, and 1.446-3(h)(2) recognizes it in the year of the assignment.[3]\n\nThe loan consent and the swap consent are separate asks on separate credit files, and the first does not carry the second: see [can a hotel buyer assume my existing loan?](/hotel-financing/loan-assumption)."
    },
    {
      h2: "Who is allowed to sign a swap, and what gets filed?",
      lead: "Only an eligible contract participant, which for a hotel-owning entity usually means total assets over $10,000,000, or net worth over $1,000,000 plus a business reason to hedge.",
      body: "An entity qualifies with total assets over $10,000,000, or with a net worth over $1,000,000 where it signs to manage the risk of an asset or liability of its business.[6] A single-asset hotel LLC with a $14,000,000 loan clears the first test on the hotel alone. An owner below it is offered a cap or a fixed-rate loan, which is the real reason the choice is sometimes made for you.\n\nThen clearing. United States dollar overnight index swaps on SOFR, from 7 days to 50 years, must be cleared.[7] A non-financial entity hedging commercial risk may elect the end-user exception, and the election is reported to a swap data repository, including how that party meets its obligations on non-cleared swaps: credit support agreement, pledged assets, third-party guarantee or its own resources.[8] It can be filed once a year in anticipation, good for 365 days.[8] Your bank normally files it. It is still your representation."
    },
    {
      h2: "Will the bank make me post collateral on the swap?",
      lead: "The margin rule does not require it from a hotel borrower, and it does not say what the bank may ask for instead.",
      body: "Under the margin rule for non-cleared swaps, a bank swap entity must collect initial margin from a financial end user with material swaps exposure, or another swap entity.[9] A hotel LLC is neither. On variation margin the rule is explicit: from any other counterparty the bank collects at such times, in such forms and in such amounts, if any, as it determines appropriately address the credit risk.[9]\n\nThat hands the decision to the bank, and no bank publishes the mark at which it calls for collateral. Anyone quoting a standard figure is guessing.\n\nWhat is knowable sits in your documents: whether the swap is secured by the same mortgage and guaranty as the loan, whether a swap default cross-defaults the loan, and whether a mark against you counts against a reserve test. Same reading as [hotel loan covenants and cash management](/hotel-financing/covenants-and-cash-management)."
    },
    {
      h2: "What happens to the swap if I default or file Chapter 11?",
      lead: "The counterparty can terminate and net without waiting for the court, because the Bankruptcy Code's swap safe harbors put that right outside the automatic stay.",
      body: "An interest rate swap, including a rate floor, cap and collar, is a swap agreement for this purpose.[10] A swap participant's contractual right to liquidate, terminate or accelerate it, and to net termination values, is not stayed, avoided or limited by the Code or by a court order.[11] The stay also does not reach rights under a security agreement or credit enhancement related to the swap.[12]\n\nSo a filing does not buy time on the swap the way it buys time on the mortgage. The position is closed out and the termination value becomes a number in the case, joining the lender's claim if it ran against you: [Chapter 11 and your hotel](/hotel-financing/chapter-11-bankruptcy) and [hotel loan workouts](/hotel-financing/loan-workouts).\n\nIf the failure is the bank's, the same rights survive the FDIC's appointment as receiver, walkaway clauses are unenforceable against a bank in default, and your payment obligations are suspended only until the earlier of notice of transfer or 5:00 p.m. eastern time on the business day after appointment.[13] One business day to learn who holds your swap: [what happens if my bank fails](/hotel-financing/bank-failure)."
    },
    {
      h2: "How is a termination payment taxed?",
      lead: "In the year the swap is extinguished or assigned, and whether it is ordinary or capital turns on whether you identified the swap as a hedge on the day you signed it.",
      body: "Timing first. A termination payment is recognized in the year the contract is extinguished, assigned or exchanged, with any earlier payments not yet recognized.[3] Sell the hotel in 2027 and the number lands in 2027.\n\nCharacter is where the care goes. A transaction entered in the normal course of business primarily to manage interest rate risk on borrowings is a hedging transaction, and a hotel loan swap is the textbook case.[14] But it must be identified as one before the close of the day it is entered, and the hedged item within 35 days.[14] Identification is binding as to gain, so gain is ordinary. The absence of one is binding that the swap is not a hedging transaction, subject to an inadvertent-error exception and an anti-abuse rule that makes gain ordinary anyway where there were no reasonable grounds for treating it as something else.[14] So a missed same-day identification can leave you with ordinary gain and a loss whose character is decided without the hedging rules.\n\nFor an identified hedge of debt, gain or loss follows the terms of the debt and the periods the hedge relates to; where the debt goes and the hedge stays, the built-in gain or loss is matched to the disposed item, with 7 days as the reasonable period.[15] The fallback for a terminated right with respect to a capital asset is 26 U.S.C. 1234A.[16] This page does not resolve the character question for an unidentified hotel loan swap: no public source resolves it in one line."
    }
  ],
  table: {
    caption: "What a registered swap dealer owes a hotel borrower on an uncleared swap, 17 CFR part 23 subpart H as it read on November 16, 2026",
    columns: ["What you are entitled to", "When", "Rule"],
    rows: [
      ["The material risks of the particular swap, which may include market, credit, liquidity, legal and operational risk", "A reasonably sufficient time before you enter it", "23.431(a)(1)"],
      ["The material characteristics: the price, the material economic terms, how the swap operates, and each side's rights and obligations during the term", "A reasonably sufficient time before you enter it", "23.431(a)(2)"],
      ["The dealer's material incentives and conflicts, including compensation it receives from anyone other than you", "A reasonably sufficient time before you enter it", "23.431(a)(3)"],
      ["A daily mark, on an uncleared swap not subject to daily variation margining", "Through the term, at the close of business or another time agreed in writing", "23.431(d)(3)"],
      ["The methodology and assumptions behind the mark, and material changes to them; proprietary model detail may be withheld", "With the mark", "23.431(d)(4)(i)"],
      ["A statement that the mark is an estimate, that it may not be a price at which either side would replace or terminate the swap, and that it may differ from the dealer's own books", "With the mark", "23.431(d)(4)(ii)"],
      ["Notice that you may elect to clear the swap and have the sole right to choose the clearing house", "Before you enter a swap not subject to mandatory clearing", "23.432(b)"],
      ["Communication in a fair and balanced manner, and a reasonable basis that any swap the dealer recommends is suitable for you", "Throughout, and at the time of a recommendation", "23.433, 23.434(a)"]
    ]
  },
  originalDataPoint: {
    source: "rates",
    ref: "/rates",
    sentence: "The Matthews Hotel Markets rate sheet carries SOFR at 4.03 percent as of November 30, 2026 in its December 2026 edition, the index the floating leg of a hotel swap pays against. The New York Fed published 3.98 percent for November 27, 2026, the date this page's hypothetical is struck on, 5 basis points below the sheet.[17][1]"
  },
  workedExample: {
    label: "Hypothetical: 120-key select-service hotel, a $14,000,000 floating loan, and a swap with two years left",
    body: "Hypothetical hotel, hypothetical swap. The index and the Treasury curve are published; the market fixed rate for the remaining term is an assumption, because no free public source publishes a SOFR swap curve.\n\nStep 1, the position. A $14,000,000 interest-only loan at the index plus 2.60 percent, and a $14,000,000 swap on which the owner pays 3.85 percent fixed and receives the index, running from December 1, 2023 to December 1, 2028. All-in fixed cost 6.45 percent, against 6.58 percent floating at the 3.98 percent SOFR of November 27, 2026.[1] SOFR sits 13 basis points above the fixed rate, so the swap already pays the owner $18,200 a year, or $4,550 a quarter. A sale closes December 1, 2026, eight quarterly periods from the end.\n\nStep 2, the gap for the time left. Assume the market fixed rate for a two-year swap is 4.30 percent. The gap is 45 basis points: on $14,000,000, $63,000 a year and $15,750 a quarter, or $126,000 over eight quarters undiscounted.\n\nStep 3, discount it. Use the two-year Treasury par yield of 4.69 percent for November 27, 2026, a quarterly rate of 1.1725 percent.[5] The eight-period annuity factor is 7.5939, so 15,750 times 7.5939 is $119,603.61. Discounting is worth $6,396.39 against the undiscounted $126,000.\n\nStep 4, scale it. That is 0.854 percent of the loan, 85.4 basis points, and $996.70 a key across 120 keys, money to the owner at closing.\n\nStep 5, the other way round. Fixed at 4.75 percent instead of 3.85 is 45 basis points above the 4.30 percent market, so the same $119,603.61 is owed rather than received.\n\nStep 6, the clock is the whole story. The same gap is worth $61,225.82 with one year to run, at the 4.61 percent one-year yield, and $228,325.05 with four, at the 4.74 percent five-year yield: 163.1 basis points.[5] Nothing about the hotel changed.\n\nStep 7, what the quote will not match. The dealer adds a credit and funding charge no dealer publishes, and the daily mark is an estimate, not a replacement price.[2] It checks the quote rather than replacing it."
  },
  faq: [
    {
      q: "Does paying off my hotel loan end the swap?",
      a: "No. The swap is a separate contract with its own end date. Repaying the loan leaves it in place unless someone terminates it, and the bank normally requires that at payoff."
    },
    {
      q: "Who pays whom when a swap is terminated early?",
      a: "Whoever is behind the market. If your fixed rate is below the current rate for the time left, the dealer pays you. If it is above, you pay. The amount is the present value of the difference."
    },
    {
      q: "Is the daily mark the breakage number?",
      a: "No. 17 CFR 23.431(d)(4)(ii) makes the dealer tell you the mark is an estimate and may not be a price at which either side would replace or terminate the swap.[2] Ask for a dated termination quote in writing."
    },
    {
      q: "Can I hand the swap to my buyer?",
      a: "Only with the dealer's consent, and in practice only where the buyer assumes the loan. Your tax result is unchanged: 26 CFR 1.446-3(h)(1) treats an assignment as a termination payment.[3]"
    },
    {
      q: "Do I need $10 million to sign a swap?",
      a: "Not always. The test takes total assets over $10,000,000, or net worth over $1,000,000 plus a business reason to hedge.[6] Below that, a rate cap or a fixed-rate loan is the usual route."
    },
    {
      q: "Will the bank make me post collateral on the swap?",
      a: "The margin rule does not require it from a non-financial borrower. It leaves the amount, if any, to the bank's view of your credit risk, and no bank publishes what it asks for.[9]"
    },
    {
      q: "Can the swap counterparty terminate if I file Chapter 11?",
      a: "Yes. 11 U.S.C. 560 puts the right to liquidate, terminate or accelerate a swap agreement, and to net termination values, outside the automatic stay.[11] A filing does not buy time on the swap."
    },
    {
      q: "Is a termination payment ordinary or capital?",
      a: "It turns on identification. A hedge must be identified before the close of the day you enter it; identified, gain is ordinary.[14] Without that, the character question is open and 26 U.S.C. 1234A is in play.[16]"
    }
  ],
  sources: [
    { n: 1, label: "Secured Overnight Financing Rate, 3.98 percent for the effective date November 27, 2026, from the New York Fed's published reference rate data (volume $3.11 trillion)", url: "https://markets.newyorkfed.org/api/rates/secured/sofr/search.json?startDate=2026-11-27&endDate=2026-11-27", publisher: "Federal Reserve Bank of New York", accessed: "2026-11-30" },
    { n: 2, label: "17 CFR part 23, subpart H, business conduct standards for swap dealers: disclosure of material risks, characteristics, incentives and conflicts in 23.431(a); the daily mark on an uncleared swap in 23.431(d)(3); methodology and assumptions in 23.431(d)(4)(i); the statement that the mark is an estimate and may not be a replacement or termination price in 23.431(d)(4)(ii); clearing election in 23.432(b); fair and balanced communication in 23.433; institutional suitability in 23.434(a). Read on the title 17 issue of November 16, 2026", url: "https://www.ecfr.gov/api/versioner/v1/full/2026-11-16/title-17.xml?part=23&subpart=H", publisher: "Code of Federal Regulations, via the eCFR versioner API", accessed: "2026-11-30" },
    { n: 3, label: "26 CFR 1.446-3: notional principal contracts include interest rate swaps and caps in (c)(1)(i); a termination payment defined in (h)(1), including an assignment to a third party and the nonassigning counterparty's gain or loss on a deemed exchange under section 1001; the year of recognition in (h)(2); the assignee's treatment in (h)(3)", url: "https://www.law.cornell.edu/cfr/text/26/1.446-3", publisher: "Code of Federal Regulations, via Legal Information Institute", accessed: "2026-11-30" },
    { n: 4, label: "17 CFR 1.3, definition of swap dealer: the $8 billion aggregate gross notional de minimis threshold over the preceding 12 months in paragraph (4)(i)(A); and in paragraph (5), the exclusion for swaps entered with a customer in connection with originating a loan, with the 90-day and 180-day window in (5)(i)(A), the duration limit in (5)(i)(C), the 10 percent funding test in (5)(i)(D)(2) and the notional cap in (5)(i)(E). Read on the title 17 issue of November 16, 2026", url: "https://www.ecfr.gov/api/versioner/v1/full/2026-11-16/title-17.xml?part=1&section=1.3", publisher: "Code of Federal Regulations, via the eCFR versioner API", accessed: "2026-11-30" },
    { n: 5, label: "Daily Treasury Par Yield Curve Rates for November 27, 2026: 1-year 4.61 percent, 2-year 4.69 percent, 5-year 4.74 percent, 10-year 4.94 percent, used here as the discount curve", url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value=2026", publisher: "U.S. Department of the Treasury", accessed: "2026-12-01" },
    { n: 6, label: "7 U.S.C. 1a(18), eligible contract participant: the entity tests in (A)(v), total assets exceeding $10,000,000, a letter of credit or keepwell from such an entity, or net worth exceeding $1,000,000 plus a business or risk-management purpose; and the individual tests in (A)(xi), $10,000,000 invested on a discretionary basis or $5,000,000 where the trade manages the risk of an asset owned or liability incurred", url: "https://www.law.cornell.edu/uscode/text/7/1a", publisher: "United States Code, via Legal Information Institute", accessed: "2026-11-30" },
    { n: 7, label: "17 CFR 50.4(a), Table 4 to paragraph (a): United States dollar overnight index swaps on SOFR with stated termination dates from 7 days to 50 years are a class of swaps required to be cleared. As amended at 91 FR 57086, September 8, 2026; read on the title 17 issue of November 16, 2026", url: "https://www.ecfr.gov/api/versioner/v1/full/2026-11-16/title-17.xml?part=50&section=50.4", publisher: "Code of Federal Regulations, via the eCFR versioner API", accessed: "2026-11-30" },
    { n: 8, label: "17 CFR 50.50, non-financial end-user exception to the clearing requirement: the three conditions in (a)(1), the reporting content in (b)(1) including how the electing counterparty meets its obligations on non-cleared swaps, the 365-day annual filing in (b)(2), and hedging or mitigating commercial risk defined in (c)", url: "https://www.ecfr.gov/api/versioner/v1/full/2026-11-16/title-17.xml?part=50&section=50.50", publisher: "Code of Federal Regulations, via the eCFR versioner API", accessed: "2026-11-30" },
    { n: 9, label: "12 CFR part 349, subpart A, margin and capital requirements for covered swap entities: initial margin collected from a financial end user with material swaps exposure or a swap entity in 349.3(a); and variation margin for any other counterparty in 349.4(c), at such times, in such forms and in such amounts, if any, as the covered swap entity determines appropriately address the credit risk. Read on the title 12 issue of November 25, 2026", url: "https://www.ecfr.gov/api/versioner/v1/full/2026-11-25/title-12.xml?part=349&subpart=A", publisher: "Code of Federal Regulations, via the eCFR versioner API", accessed: "2026-11-30" },
    { n: 10, label: "11 U.S.C. 101(53B)(A)(i)(I), swap agreement defined to include an interest rate swap, option, future or forward agreement, including a rate floor, rate cap, rate collar, cross-currency rate swap and basis swap", url: "https://www.law.cornell.edu/uscode/text/11/101", publisher: "United States Code, via Legal Information Institute", accessed: "2026-11-30" },
    { n: 11, label: "11 U.S.C. 560, contractual right to liquidate, terminate or accelerate a swap agreement, and to offset or net termination values, not stayed, avoided or otherwise limited in a case under title 11", url: "https://www.law.cornell.edu/uscode/text/11/560", publisher: "United States Code, via Legal Information Institute", accessed: "2026-11-30" },
    { n: 12, label: "11 U.S.C. 362(b)(17), the automatic stay does not apply to the exercise by a swap participant of a contractual right under a security agreement, credit enhancement or master agreement related to a swap agreement, or to netting of termination values", url: "https://www.law.cornell.edu/uscode/text/11/362", publisher: "United States Code, via Legal Information Institute", accessed: "2026-11-30" },
    { n: 13, label: "12 U.S.C. 1821(e)(8), qualified financial contracts on the appointment of the FDIC as receiver: rights of parties preserved in (e)(8)(A); walkaway clauses unenforceable in (e)(8)(G)(i); and payment obligations suspended only until the earlier of notice of transfer or 5:00 p.m. eastern time on the business day following the appointment in (e)(8)(G)(ii)", url: "https://www.law.cornell.edu/uscode/text/12/1821", publisher: "United States Code, via Legal Information Institute", accessed: "2026-11-30" },
    { n: 14, label: "26 CFR 1.1221-2: hedging transaction defined in (b), including managing interest rate risk on borrowings in (b)(2); same-day identification of the hedging transaction in (f)(1); substantially contemporaneous identification of the hedged item and the 35-day outer limit in (f)(2)(ii); identification binding as to gain in (g)(1)(i); non-identification binding in (g)(2)(i), with the inadvertent-error exception in (g)(2)(ii) and the anti-abuse rule in (g)(2)(iii)", url: "https://www.law.cornell.edu/cfr/text/26/1.1221-2", publisher: "Code of Federal Regulations, via Legal Information Institute", accessed: "2026-11-30" },
    { n: 15, label: "26 CFR 1.446-4(e)(4), hedges of debt instruments accounted for by reference to the terms of the debt and the periods to which the hedge relates, using constant yield principles; and (e)(6), matching the built-in gain or loss where the hedged item is disposed of and the hedge is not, with 7 days as the reasonable period", url: "https://www.law.cornell.edu/cfr/text/26/1.446-4", publisher: "Code of Federal Regulations, via Legal Information Institute", accessed: "2026-11-30" },
    { n: 16, label: "26 U.S.C. 1234A, gain or loss on the cancellation, lapse, expiration or other termination of a right or obligation with respect to property that is a capital asset in the taxpayer's hands treated as gain or loss from the sale of a capital asset", url: "https://www.law.cornell.edu/uscode/text/26/1234A", publisher: "United States Code, via Legal Information Institute", accessed: "2026-11-30" },
    { n: 17, label: "Matthews Hotel Markets hotel loan rate sheet, December 2026 edition: SOFR at 4.03 percent as of November 30, 2026", url: "/rates", publisher: "Matthews Hotel Markets", accessed: "2026-12-01" }
  ],
  related: {
    hub: "/hotel-financing",
    siblings: [
      "/hotel-financing/interest-rate-caps",
      "/hotel-financing/prepayment-penalties",
      "/hotel-financing/loan-assumption",
      "/hotel-financing/covenants-and-cash-management",
      "/hotel-financing/refinance-or-sell",
      "/hotel-financing/chapter-11-bankruptcy",
      "/hotel-financing/bank-failure"
    ],
    glossary: [
      "/glossary/sofr",
      "/glossary/yield-maintenance",
      "/glossary/defeasance"
    ],
    data: [
      "/rates"
    ]
  },
  cta: {
    label: "Talk to the capital markets desk",
    href: "/contact"
  },
  brandSentence: "Matthews Hotel Markets places the replacement loan and sells the hotel on the other side of a swap, from $5 million of debt and $2 million of sale price; it does not quote, price or unwind swaps, and it does not give tax advice."
};

export default page;
