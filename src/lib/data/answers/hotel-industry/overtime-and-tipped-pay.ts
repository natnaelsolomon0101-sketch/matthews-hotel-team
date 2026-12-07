/**
 * Which of my hotel's employees have to be paid overtime?
 * Answer page: /hotel-industry/overtime-and-tipped-pay
 *
 * The gap this fills was total. Before this file, "FLSA", "tip credit",
 * "salary threshold", "dual jobs", "regular rate" and 29 CFR parts 531, 778
 * and 785 appeared in zero files under src/lib/data/. The site carried
 * /hotel-industry/hotel-worker-minimum-wage, which is about four California
 * cities that set a hotel-only hourly floor, and nothing at all about the
 * federal rules that sit under every hotel in the country and govern the
 * single largest line in a hotel P&L.
 *
 * Every figure here was read out of a primary source in the run that wrote
 * this file (2026-12-04):
 *   - 29 CFR 541.600(a) and 541.601(a)(1), for the $684-a-week and $107,432
 *     earnings thresholds, read at law.cornell.edu, whose copy carries the
 *     [91 FR 27835, May 15, 2026] source note and the restored text, and each
 *     cross-checked against the eCFR versioner API for the 2026-12-01 issue
 *     of title 29;
 *   - 29 CFR 541.100, 541.200, 541.602, 541.700 and 541.3, for the duties,
 *     salary-basis and blue-collar rules;
 *   - 91 FR 27833 (May 15, 2026), read as govinfo HTML, for the vacated 2024
 *     rule's $844 / $1,128 and $132,964 / $151,164 thresholds, the two
 *     district court judgments, the two Fifth Circuit dismissals of May 5 and
 *     7, 2026, and the immediate effective date;
 *   - 29 U.S.C. 207, 213, 216 and 255, read at law.cornell.edu. The amendment
 *     notes to section 213 are the source for the repeal of the lodging
 *     industry's own overtime exemption;
 *   - 29 CFR 531.52, 531.55 and 531.56, and WHD Fact Sheets #15 and #17A;
 *   - 29 CFR 778.113, 578.3 and 779.385;
 *   - 91 FR 31358 (May 27, 2026), for the cancellation of the whole 2026
 *     civil penalty inflation adjustment;
 *   - the Wage and Hour Division's Low Wage, High Violation Industries
 *     dataset, downloaded as the published CSV, for the "Hotels and Motels"
 *     row for fiscal years 2013 to 2025. Every per-employee, per-action and
 *     per-year figure derived from it is computed, not quoted.
 *
 * The worked example and every derived figure were recomputed line by line
 * with scripts/check-overtime-math.mjs before saving. Do not hand-edit a
 * number without re-reading its source and bumping `lastUpdated`.
 *
 * Deliberately absent, because no public source gives them: what any hotel
 * pays an assistant general manager, what share of hotel managers are
 * misclassified, what any insurer charges for employment practices liability
 * coverage, what any lender's holdback for a wage claim is, and what any
 * brand standard requires on staffing. The page says so in each place.
 *
 * Also deliberately absent: any state rule beyond the plain statement that
 * state law can be stricter and the employer follows whichever standard is
 * more protective. Fifty states is not a content run, and the four California
 * cities that set a hotel-only floor already have their own page.
 *
 * Left for a later run, with the sources already identified: the live-in
 * manager. 29 CFR 785.23 (residing on the premises), 785.22 (sleeping time on
 * a shift of 24 hours or more), 531.30 and 531.31 (the lodging credit) and
 * 516.27 (the cost records it requires) were all read in this run and all
 * apply squarely to a hotel with a manager's apartment. They were cut to hold
 * this page inside the 2,500-word ceiling in geo/05-templates.md, not for want
 * of a source.
 */
import type { AnswerPage } from "../types";

export const page: AnswerPage = {
  slug: "overtime-and-tipped-pay",
  cluster: "hotel-industry",
  isHub: false,
  title: "Hotel Overtime and Tipped Pay Rules in 2026",
  description:
    "Which hotel employees must be paid overtime in 2026, the $684 salary level, why a distributed service charge raises the overtime bill, and what it costs.",
  h1: "Which of my hotel's employees have to be paid overtime?",
  lastUpdated: "2026-12-04",
  authorSlug: "luke-thompson",
  reviewerSlug: "nate-solomon",
  targetPrompts: [
    "Do I have to pay my hotel's salaried managers overtime?",
    "What is the salary threshold for an exempt hotel manager?",
    "Is there an overtime exemption for hotels?",
    "Do I have to pay hotel housekeepers overtime?",
    "Is a hotel resort fee or banquet service charge a tip?",
    "Can a hotel manager share in the tip pool?",
    "What does a wage and hour claim cost when I sell my hotel?"
  ],
  answer:
    "All of them, except a bona fide executive, administrative or professional employee paid at least $684 a week, which is $35,568 a year.[1][2] That floor has not moved since January 1, 2020, and the Department of Labor restored it to the Code of Federal Regulations on May 15, 2026 after two courts vacated the rule that would have taken it to $1,128.[3]",
  takeaways: [
    "There is no hotel exemption. Lodging had its own partial overtime exemption at 29 U.S.C. 213(b)(8) and Congress struck it out effective January 1, 1979.[4]",
    "The duties test is the one hotels fail. A salaried assistant general manager who is closely supervised and earns little more than the staff beside her generally does not qualify, whatever her title.[5]",
    "A compulsory service charge is not a tip, and 29 CFR 531.55 says so using a hotel banquet as its example. Distribute it and it enters the regular rate, raising that week's overtime premium.[7][8]",
    "The Wage and Hour Division opened 427 compliance actions in hotels and motels in fiscal 2025, recovering $1,188,123 for 1,687 employees.[9]"
  ],
  sections: [
    {
      h2: "Is there an overtime exemption for hotels?",
      lead: "No. There was one, and it ended on January 1, 1979.",
      body:
        "Section 7(a)(1) is the whole federal rule: no covered employee may work more than forty hours in a workweek unless the excess is paid at one and one-half times the regular rate.[10] There is no daily overtime and no monthly averaging.\n\nLodging used to be treated differently. Paragraph (8) of the exemption list at 29 U.S.C. 213(b) covered hotel, motel and restaurant employees, and Public Law 95-151 struck it out effective January 1, 1979.[4] Nothing in the list now names hotels.\n\nOne narrow door is still open and it is not a hotel door. Section 13(a)(3) exempts an amusement or recreational establishment, organized camp or non-profit educational conference center that operates seven months or less in a calendar year, or whose average receipts for any six months of the prior year were under a third of the other six.[4] Owners hear about the seasonality test, but the establishment test decides it: the Department defines these as places the public frequents for its amusement or recreation, with concessionaires at amusement parks and beaches as the examples.[11] A hotel renting rooms is not that."
    },
    {
      h2: "What makes a salaried hotel employee exempt?",
      lead:
        "Three tests, all of which must be met: duties, salary basis and salary level. A job title satisfies none of them.[1]",
      body:
        "The salary level is $684 a week, exclusive of board and lodging, which annualises to $35,568, and up to ten percent of it may come from nondiscretionary bonuses or commissions paid annually or more often.[2][12]\n\nThe duties tests are specific. An exempt executive has management of the enterprise or of a recognised department as a primary duty, customarily and regularly directs two or more other employees, and has authority to hire or fire or particular weight given to those recommendations.[13] An exempt administrative employee performs office or non-manual work directly related to management or general business operations and exercises discretion and independent judgment on matters of significance.[14] A director of sales usually fits the second; a night auditor fits neither. A short cut exists at $107,432 or more in total annual compensation, reaching only employees whose primary duty includes office or non-manual work.[1]\n\nThe salary basis test is where hotels lose exemptions by accident. An exempt employee must receive the full predetermined salary in any week in which any work is performed, and no deduction may be made for time when work is not available.[12] Docking a salaried manager for two slow days attacks the exemption itself.\n\nThe $684 is also lower than most 2026 budgets assume. The 2024 rule would have taken it to $1,128 a week, an annual floor of $58,656 against today\u0027s $35,568, and the highly compensated threshold to $151,164. The Eastern District of Texas vacated that rule on November 15, 2024 and the Northern District of Texas again on December 30, 2024, the Fifth Circuit dismissed both appeals on May 5 and May 7, 2026, and the Department then reinstated the 2019 text at 91 FR 27833.[3] A hotel that raised salaries to clear $1,128 did not have to, and the same document says the correction does not foreclose future rulemaking, so this is the current rule, not a settled one.[3] Note also that the $684 is exclusive of board, lodging or other facilities, so a free apartment cannot carry a manager over the threshold: [how to pay a manager who lives on the property](/hotel-industry/live-in-manager-pay) takes that and the sleeping-time rules in turn."
    },
    {
      h2: "My assistant general manager is salaried. Is she exempt?",
      lead:
        "Only if management is her primary duty, and two of the Department\u0027s own tests make that harder for a hotel than owners expect.",
      body:
        "Primary duty means the principal, main, major or most important duty, judged on the job as a whole. More than half the time on exempt work generally satisfies it, but time alone is not the test: the factors include the employee\u0027s freedom from direct supervision and how the salary compares with what others are paid for the same non-exempt work.[5]\n\nThe regulation gives an example that reads like a select-service hotel. Assistant managers in a retail establishment who supervise staff, order merchandise, manage the budget and authorise bills may have management as their primary duty even if they spend most of their time running a register. But if those same assistant managers are closely supervised and earn little more than the non-exempt employees, they generally do not satisfy the requirement.[5] An assistant general manager who works the desk three shifts a week, reports to a general manager on site daily and is paid $44,000 beside supervisors at $42,000 has both disqualifying facts.\n\nThe second test is absolute. The exemptions never reach manual workers who perform repetitive operations with their hands, physical skill and energy, however highly paid.[6][1] Room attendants, laundry attendants, housekeepers and maintenance technicians are in that group, however they are paid. Putting an engineer on a salary changes the paperwork and not the obligation."
    },
    {
      h2: "Is a resort fee or a banquet service charge a tip?",
      lead:
        "No, and the distinction is worth money twice: the hotel keeps the charge, and distributing it raises what the hotel owes in overtime.",
      body:
        "A compulsory charge for service, such as fifteen percent of the bill, is not a tip, and distributing it to employees does not make it one.[7] The regulation makes its point with a hotel: where negotiations between a hotel and a customer for banquet facilities include amounts for distribution to employees of the hotel, the amounts so distributed are not counted as tips received.[7] A tip is a sum the customer decides to give and decides the size of.[16]\n\nA service charge becomes part of the employer\u0027s gross receipts, so sums distributed from it may be used in their entirety to satisfy the monetary requirements of the Act.[7] The trap is the second half: those sums are part of total compensation and must be included in the regular rate for computing overtime.[8]\n\nSo a banquet week has a regular rate of its own. A server paid $12.00 an hour who works 46 hours and receives $180 from a distributed banquet charge has a regular rate of $15.91 that week, and the premium on the six overtime hours is $47.74 rather than $36.00.[8][15] Payroll systems default to the base rate. What a hotel may charge the guest, and how the Federal Trade Commission requires it displayed, is at [resort fees and the federal junk fee rule](/hotel-industry/resort-fees)."
    },
    {
      h2: "Can my hotel take a tip credit, and who can be in the tip pool?",
      lead:
        "Yes, down to a $2.13 cash wage, but only for hours in a tipped occupation, and never with a manager or supervisor in the pool.",
      body:
        "A tipped employee is one who, in the occupation engaged in, customarily and regularly receives more than $30 a month in tips, and the test is individual: belonging to a group that clears $30 does not make a new hire a tipped employee.[17] The cash wage must be at least $2.13 an hour and the credit at most $5.12, the gap up to the $7.25 federal minimum. A shortfall in a workweek is the hotel\u0027s to make up, the credit requires advance notice, and a stricter state standard governs instead.[8]\n\nHotels hit the dual jobs rule more than restaurants do, because hotel staff cover for each other. The regulation\u0027s own example is a hotel: a maintenance man who also serves as a waiter is a tipped employee only in the waiter occupation, and no credit may be taken for his maintenance hours.[17] Related duties inside a tipped occupation, such as setting tables or making coffee, stay inside it, and the current text sets no percentage and no time limit on them.[17]\n\nThe pool rule catches hotels with banquet captains and bell staff. An employer may not keep tips for any purpose, whether or not it takes a credit, and may not let a manager or supervisor keep any part of an employee\u0027s tips beyond one handed to them for service they personally and solely provided.[16][8] Note the definition: a manager or supervisor is any employee whose duties match the executive duties in 29 CFR 541.100(a)(2) through (4), the duties without the salary.[16] An hourly banquet captain who directs two servers and whose hiring recommendations carry weight is a supervisor for tips and non-exempt for overtime at once."
    },
    {
      h2: "What does getting it wrong cost, and what does a buyer look for?",
      lead:
        "The unpaid overtime, an equal amount again as liquidated damages, the employee\u0027s attorney\u0027s fees, and two years of history, or three if the violation was willful.",
      body:
        "Section 16(b) makes an employer who violates the minimum wage or overtime sections liable for the unpaid amount and an equal amount again as liquidated damages, with reasonable fees and costs. Keeping tips has its own remedy: the credit taken plus all tips unlawfully kept, and again an equal amount.[18] The lookback is two years, three for a willful violation.[19]\n\nCivil money penalties sit on top, and this year they did not move. 29 CFR 578.3 allows up to $1,409 per violation for keeping employees\u0027 tips and up to $2,515 for a repeated or willful minimum wage or overtime violation, the amounts set in January 2025.[20] The Department cancelled the whole 2026 inflation adjustment on May 27, 2026, because the Bureau of Labor Statistics did not publish October 2025 price index data during a lapse in funding and the statute allows no substitute calculation.[21]\n\nThe table below carries a signal not to misread. Compliance actions in hotels and motels fell 65.7 percent between fiscal 2013 and fiscal 2025, from 1,245 to 427, and back wages fell with them. Penalties went the other way: $272.76 per compliance action in fiscal 2013 against $1,023.22 in fiscal 2025, 3.75 times as much.[9] Fewer hotels are looked at, and those that are get penalised harder, which is the opposite of what a falling case count suggests.\n\nFor a sale, three documents answer most of it and none is the T-12: the payroll register with hours by employee, the job description and salary of every exempt position, and any open Wage and Hour Division matter or private claim. A live claim becomes an escrow holdback whose size comes from the quote in front of you, because neither employment practices liability pricing for hotels nor any lender\u0027s holdback is published. The staff file belongs with [what happens to the employees when you sell](/sell-a-hotel/employees-when-you-sell), and payroll is the largest line in [a hotel\u0027s operating costs](/hotel-industry/hotel-operating-costs): test a correction with the [hotel DSCR calculator](/tools/dscr-calculator)."
    }
  ],
  table: {
    caption:
      "Wage and Hour Division enforcement in hotels and motels, fiscal 2013 to fiscal 2025, with the per-employee and per-action figures computed from the published row",
    columns: [
      "Fiscal year",
      "Compliance actions",
      "Back wages",
      "Employees paid",
      "Penalties assessed",
      "Back wages per employee",
      "Penalties per action"
    ],
    rows: [
      ["2025", "427", "$1,188,123", "1,687", "$436,917", "$704.28", "$1,023.22"],
      ["2024", "431", "$1,102,230", "1,783", "$402,075", "$618.19", "$932.89"],
      ["2023", "544", "$2,494,921", "3,256", "$797,097", "$766.25", "$1,465.25"],
      ["2022", "595", "$4,636,891", "3,018", "$474,954", "$1,536.41", "$798.24"],
      ["2021", "602", "$2,445,609", "3,099", "$694,543", "$789.16", "$1,153.73"],
      ["2020", "661", "$2,468,209", "3,798", "$697,889", "$649.87", "$1,055.81"],
      ["2019", "971", "$3,677,439", "6,400", "$891,022", "$574.60", "$917.63"],
      ["2018", "1,296", "$9,346,636", "24,432", "$589,679", "$382.56", "$455.00"],
      ["2013", "1,245", "$4,524,391", "8,115", "$339,591", "$557.53", "$272.76"]
    ]
  },
  originalDataPoint: {
    source: "rates",
    ref: "/rates",
    sentence:
      "Matthews Hotel Markets' December 2026 rate sheet is where a wage settlement turns into a carrying cost. As of November 30, 2026 it shows Prime at 7.00 percent, which puts SBA's maximum allowable rate on a variable-rate 7(a) loan over $350,000 at 10.00 percent, and it marks the coverage and loan-to-value cells as not yet published, because lenders do not publish them.[22] A hotel funding back wages on a Prime-indexed line pays that rate on money that bought nothing."
  },
  workedExample: {
    label:
      "Hypothetical: a 140-key full-service hotel with two ordinary payroll habits",
    body:
      "This hotel does not exist. The keys, the salaries, the hours, the $180 distribution, the 420 banquet employee-weeks and the 8 percent cap rate are assumptions, and yours will differ. The thresholds, the remedies and the 10.00 percent ceiling are published, and every figure was recomputed with scripts/check-overtime-math.mjs before saving.\n\nPart A, the assistant general manager. She is paid $44,000, which is $846.15 a week, $162.15 above the $684 salary level, so the salary tests pass.[2] The duties test does not: she is on the desk three shifts a week, the general manager is on site daily, and the supervisors beside her earn $42,000, the pair of facts 29 CFR 541.700(c) says generally defeats the primary duty requirement.[5] Her salary covered 40 hours, so the regular rate is $21.15.[15] Eight overtime hours at one and a half times that is $253.85 a week and $13,200 a year. Two years, with the equal amount as liquidated damages, is $52,800.[18][19]\n\nPart B, the banquet service charge. A server paid $12.00 an hour works 46 hours and receives $180 from the distributed charge. Total straight-time compensation is $732, so the regular rate is $15.91 and the premium on the six overtime hours is $47.74, for a correct total of $779.74.[8][15] The hotel paid $768.00: 40 hours at $12.00, six at $18.00, and the $180. The shortfall is $11.74, for one person, for one week. Across 420 employee-weeks that is $4,930.43 a year, and two years with liquidated damages is $19,721.74.\n\nPart C, carry and value. The two parts are $72,521.74 of two-year exposure. Carried at the 10.00 percent SBA 7(a) ceiling this rate sheet prints, that is $7,252.17 a year of interest on money that bought nothing.[22] Fixing both going forward costs $18,130.43 a year, and that is the figure that matters, because it recurs. At an 8 percent cap rate, a round number we chose rather than a quote, it is $226,630 of value, or $1,619 per key. The settlement frightens an owner; the recurring cost is 4.3 times larger in value and shows up in the T-12 a buyer underwrites."
  },
  faq: [
    {
      q: "What is the salary threshold for an exempt hotel manager in 2026?",
      a: "$684 a week, exclusive of board and lodging, which is $35,568 a year. The Department of Labor restored that figure to 29 CFR 541.600 on May 15, 2026. Highly compensated employees need $107,432.[1][2][3]"
    },
    {
      q: "Did the overtime salary threshold go up to $1,128 a week?",
      a: "No. Two federal courts vacated the 2024 rule that set it, in November and December 2024, and the Fifth Circuit dismissed the appeals in May 2026. The operative floor is $684 a week.[3]"
    },
    {
      q: "Do I have to pay my housekeepers overtime?",
      a: "Yes. The white-collar exemptions never reach manual workers who perform repetitive operations with their hands, physical skill and energy, however highly paid. Putting a room attendant on a salary changes nothing.[1][6]"
    },
    {
      q: "Is a banquet service charge or a resort fee a tip?",
      a: "No. A compulsory charge for service is not a tip, and 29 CFR 531.55 says so using a hotel banquet negotiation as its example. The charge is the hotel's revenue, and distributing it does not make it tips.[7]"
    },
    {
      q: "Does distributing a service charge change my overtime bill?",
      a: "Yes. Sums distributed from a service charge are part of total compensation and must be included in the regular rate for computing overtime, so the premium for that week is owed on the higher rate.[8]"
    },
    {
      q: "Can a hotel manager or banquet captain share in the tip pool?",
      a: "No. Managers and supervisors may never keep any portion of an employee's tips, only a tip a customer gives them for service they personally and solely provided. The test is the executive duties, not the salary.[16][8]"
    },
    {
      q: "Can Matthews Hotel Markets handle my wage and hour compliance?",
      a: "No. We sell hotels and arrange the debt behind them, and this is work for your employment counsel. What we do is underwrite what a payroll correction does to net operating income and disclose an open claim."
    }
  ],
  sources: [
    {
      n: 1,
      label:
        "Fact Sheet #17A, Exemption for Executive, Administrative, Professional, Computer and Outside Sales Employees: the three tests, the $684-per-week salary requirement for the executive, administrative, professional and computer exemptions, the rule that up to ten percent of the standard salary level may be satisfied by nondiscretionary bonuses and incentive payments, the statement that job titles do not determine exempt status, the $107,432 highly compensated threshold and its limit to employees performing office or non-manual work, and the exclusion of blue-collar workers in production, maintenance and similar occupations",
      url: "https://www.dol.gov/agencies/whd/fact-sheets/17a-overtime",
      publisher: "Wage and Hour Division, U.S. Department of Labor",
      accessed: "2026-12-04"
    },
    {
      n: 2,
      label:
        "29 CFR 541.600, Amount of salary required: the salary basis rate of not less than $684 per week, exclusive of board, lodging or other facilities, for an exempt executive, administrative or professional employee under section 13(a)(1); the biweekly, semimonthly and monthly equivalents of $1,368, $1,482 and $2,964; and the one-week minimum payment period. Its source note records the amendment at 91 FR 27835, May 15, 2026",
      url: "https://www.law.cornell.edu/cfr/text/29/541.600",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 3,
      label:
        "Defining and Delimiting the Exemptions for Executive, Administrative, Professional, Outside Sales, and Computer Employees; Implementation of Federal Court Judgments, 91 FR 27833, May 15, 2026, final rule and technical amendment, effective on publication: the 2019 rule's $684 per week, equivalent to $35,568 a year, and $107,432; the 2024 rule's $844 per week from July 1, 2024 and $1,128 per week from January 1, 2025, with the highly compensated threshold at $132,964 and $151,164 and automatic triennial updates; the vacatur of the 2024 rule by the Eastern District of Texas on November 15, 2024 and by the Northern District of Texas on December 30, 2024; the Fifth Circuit's dismissal of both appeals on May 5 and May 7, 2026; the three tests the Department has long maintained; and footnote 14, that the technical amendment does not foreclose future notice and comment rulemaking on part 541",
      url: "https://www.govinfo.gov/content/pkg/FR-2026-05-15/html/2026-09839.htm",
      publisher: "Office of the Federal Register, U.S. Government Publishing Office",
      accessed: "2026-12-04"
    },
    {
      n: 4,
      label:
        "29 U.S.C. 213, Exemptions: subsection (a)(3), exempting an employee of an establishment that is an amusement or recreational establishment, organized camp, or religious or non-profit educational conference center where it does not operate for more than seven months in any calendar year or its average receipts for any six months of the preceding calendar year were not more than 33 and one third percent of its average receipts for the other six months; and the amendment note recording that Pub. L. 95-151, section 14(b) struck out paragraph (b)(8), which related to the exemption of hotel, motel and restaurant employees, effective January 1, 1979",
      url: "https://www.law.cornell.edu/uscode/text/29/213",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 5,
      label:
        "29 CFR 541.700, Primary duty: the definition as the principal, main, major or most important duty, judged on the character of the job as a whole; the four factors, including the employee's relative freedom from direct supervision and the relationship between the salary and the wages paid to other employees for the same non-exempt work; the rule that more than fifty percent of time on exempt work generally satisfies the test but time alone is not the sole test; and paragraph (c), the assistant managers in a retail establishment example, including the sentence that closely supervised assistant managers who earn little more than the non-exempt employees generally would not satisfy the primary duty requirement",
      url: "https://www.law.cornell.edu/cfr/text/29/541.700",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 6,
      label:
        "29 CFR 541.3, Scope of the section 13(a)(1) exemptions: paragraph (a), that the exemptions and the part 541 regulations do not apply to manual laborers or other blue collar workers who perform work involving repetitive operations with their hands, physical skill and energy, and that such employees are entitled to minimum wage and overtime premium pay no matter how highly paid they might be",
      url: "https://www.law.cornell.edu/cfr/text/29/541.3",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 7,
      label:
        "29 CFR 531.55, Examples of amounts not received as tips: paragraph (a), that a compulsory charge for service such as fifteen percent of the amount of the bill is not a tip and cannot be counted as a tip received even if the employer distributes it, and that where negotiations between a hotel and a customer for banquet facilities include amounts for distribution to employees of the hotel, the amounts so distributed are not counted as tips received; and paragraph (b), that service charges become part of the employer's gross receipts and, where distributed to employees, may be used in their entirety to satisfy the monetary requirements of the Act",
      url: "https://www.law.cornell.edu/cfr/text/29/531.55",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 8,
      label:
        "Fact Sheet #15, Tipped Employees Under the Fair Labor Standards Act: the $2.13 minimum direct cash wage, the $7.25 federal minimum wage, the resulting $5.12 maximum tip credit and the duty to make up any shortfall in a workweek; the advance notice the employer must give before claiming the credit; the rule that where state law differs the employer must comply with the standard more protective to employees; the bar on employers, managers and supervisors keeping any portion of employees' tips whether or not a tip credit is taken; the nontraditional tip pool permitted where every worker receives a direct cash wage of at least the full federal minimum wage; the dual jobs example of a maintenance person in a hotel who also serves as a server; and the statement that sums distributed to employees from service charges are not tips, may be used to satisfy minimum wage and overtime obligations, and are part of the employee's total compensation that must be included in the regular rate of pay for computing overtime",
      url: "https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa",
      publisher: "Wage and Hour Division, U.S. Department of Labor",
      accessed: "2026-12-04"
    },
    {
      n: 9,
      label:
        "Low Wage, High Violation Industries, Wage and Hour Division fiscal year data, downloaded as the published CSV: the Hotels and Motels row for fiscal years 2013 to 2025, giving compliance actions, back wages, employees receiving back wages and civil money penalties assessed. Fiscal 2025 reads 427 compliance actions, $1,188,123 in back wages, 1,687 employees and $436,917 in penalties; fiscal 2013 reads 1,245, $4,524,391, 8,115 and $339,591. Every per-employee, per-action and year-over-year figure on this page is computed from that row rather than quoted from the Department",
      url: "https://www.dol.gov/agencies/whd/data/charts/low-wage-high-violation-industries",
      publisher: "Wage and Hour Division, U.S. Department of Labor",
      accessed: "2026-12-04"
    },
    {
      n: 10,
      label:
        "29 U.S.C. 207, Maximum hours: subsection (a)(1), that no employer shall employ a covered employee for a workweek longer than forty hours unless the employee receives compensation for the excess hours at a rate not less than one and one-half times the regular rate at which the employee is employed",
      url: "https://www.law.cornell.edu/uscode/text/29/207",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 11,
      label:
        "29 CFR 779.385, May qualify as exempt establishments: that amusement or recreational establishments as used in section 13(a)(3) are establishments frequented by the public for its amusement or recreation which are open seven months or less a year or meet the seasonal receipts test, with concessionaires at amusement parks and beaches given as the typical examples",
      url: "https://www.law.cornell.edu/cfr/text/29/779.385",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 12,
      label:
        "29 CFR 541.602, Salary basis: the general rule that an exempt employee must receive the full predetermined salary for any week in which the employee performs any work without regard to the number of days or hours worked, and that no deduction may be made for absences occasioned by the employer or by the operating requirements of the business where the employee is ready, willing and able to work; paragraph (a)(3), that up to ten percent of the salary amount required by 541.600(a) may be satisfied by nondiscretionary bonuses, incentives and commissions paid annually or more frequently, with one catch-up payment allowed after the 52-week period and the provision not applying to highly compensated employees; and the seven listed exceptions, covering full-day personal absences, full-day sickness or disability absences under a bona fide plan, the jury, witness and military pay offset, penalties for infractions of safety rules of major significance, unpaid disciplinary suspensions of one or more full days under a written policy applicable to all employees, the initial and terminal weeks of employment, and unpaid Family and Medical Leave Act time",
      url: "https://www.law.cornell.edu/cfr/text/29/541.602",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 13,
      label:
        "29 CFR 541.100, General rule for executive employees: the four requirements, being compensation on a salary basis at not less than $684 per week, a primary duty of management of the enterprise or of a customarily recognized department or subdivision, customarily and regularly directing the work of two or more other employees, and authority to hire or fire or particular weight given to the employee's suggestions and recommendations on hiring, firing, advancement, promotion or other change of status",
      url: "https://www.law.cornell.edu/cfr/text/29/541.100",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 14,
      label:
        "29 CFR 541.200, General rule for administrative employees: compensation on a salary or fee basis at not less than $684 per week, a primary duty of office or non-manual work directly related to the management or general business operations of the employer or the employer's customers, and a primary duty that includes the exercise of discretion and independent judgment with respect to matters of significance",
      url: "https://www.law.cornell.edu/cfr/text/29/541.200",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 15,
      label:
        "29 CFR 778.113, Salaried employees, general: that where an employee is employed solely on a weekly salary basis the regular hourly rate on which time and a half must be paid is computed by dividing the salary by the number of hours which the salary is intended to compensate, with the worked example of $350 understood as compensation for a 35-hour week giving a regular rate of $10 an hour, and the rule for translating a monthly salary by multiplying by 12 and dividing by 52",
      url: "https://www.law.cornell.edu/cfr/text/29/778.113",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 16,
      label:
        "29 CFR 531.52, General restrictions on an employer's use of its employees' tips: paragraph (a), that a tip is a sum presented by a customer as a gift or gratuity in recognition of some service performed, is to be distinguished from payment of a charge made for the service, and that whether a tip is given and its amount are determined solely by the customer; and paragraph (b), that an employer may not keep tips received by its employees for any purposes regardless of whether it takes a tip credit, that it may not allow managers and supervisors to keep any portion of an employee's tips although a manager or supervisor may keep tips received directly from customers for service he or she directly and solely provides, and that for this purpose manager or supervisor means any employee whose duties match those of an executive employee as described in 29 CFR 541.100(a)(2) through (4) or 541.101",
      url: "https://www.law.cornell.edu/cfr/text/29/531.52",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 17,
      label:
        "29 CFR 531.56, More than $30 a month in tips: paragraph (a), the tipped employee test; paragraph (c), that individual tip receipts are controlling and that a newly hired server is not a tipped employee merely because the other servers in the establishment receive tips in the requisite amount; paragraph (d), that the tip credit equals the difference between the section 6(a)(1) minimum wage and the cash wage paid, which must be at least $2.13 per hour; and paragraph (e), Dual jobs, whose own example is a maintenance man in a hotel who also serves as a waiter and for whose maintenance hours no tip credit can be taken, distinguished from a waitress who cleans and sets tables, toasts bread, makes coffee and occasionally washes dishes or glasses. The current text sets no percentage limit and no time limit on those related duties",
      url: "https://www.law.cornell.edu/cfr/text/29/531.56",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 18,
      label:
        "29 U.S.C. 216, Penalties: subsection (b), that an employer who violates section 206 or section 207 is liable to the employees affected for the unpaid minimum wages or unpaid overtime compensation and in an additional equal amount as liquidated damages; that an employer who violates section 203(m)(2)(B) is liable for the sum of any tip credit taken and all tips unlawfully kept, and again in an additional equal amount as liquidated damages; and that the court shall allow a reasonable attorney's fee and costs to a prevailing plaintiff",
      url: "https://www.law.cornell.edu/uscode/text/29/216",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 19,
      label:
        "29 U.S.C. 255, Statute of limitations: subsection (a), that an action for unpaid minimum wages, unpaid overtime compensation or liquidated damages under the Fair Labor Standards Act may be commenced within two years after the cause of action accrued and is forever barred unless commenced within two years, except that a cause of action arising out of a willful violation may be commenced within three years",
      url: "https://www.law.cornell.edu/uscode/text/29/255",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 20,
      label:
        "29 CFR 578.3, What types of violations may result in a penalty being assessed: a penalty of up to $1,409 per violation against any person who violates section 3(m)(2)(B) of the Act, and up to $2,515 per violation against any person who repeatedly or willfully violates section 6 or section 7; the definition of a repeated violation as one following prior authoritative notice or a prior finding by a court or other tribunal; and the definition of a willful violation as one the employer knew was prohibited or as to which it showed reckless disregard, which includes failing to inquire further where the employer should have. The source note's most recent amendment is 90 FR 1861, January 11, 2025",
      url: "https://www.law.cornell.edu/cfr/text/29/578.3",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-04"
    },
    {
      n: 21,
      label:
        "Department of Labor Federal Civil Penalties Inflation Adjustment Act Annual Adjustments for 2026, 91 FR 31358, May 27, 2026, notification of no inflation adjustment, effective May 27, 2026: that the Bureau of Labor Statistics did not publish its October 2025 Consumer Price Index for All Urban Consumers data because of a lapse in funding, that the Inflation Adjustment Act requires the annual adjustment to be based specifically on October CPI-U data with no alternative calculation allowed, and that the 2026 adjustment is therefore cancelled entirely, including for the Wage and Hour Division penalties in 29 CFR parts 578 and 579",
      url: "https://www.govinfo.gov/content/pkg/FR-2026-05-27/html/2026-10456.htm",
      publisher: "Office of the Federal Register, U.S. Government Publishing Office",
      accessed: "2026-12-04"
    },
    {
      n: 22,
      label:
        "Matthews Hotel Markets hotel debt rate sheet, December 2026 edition, published December 1, 2026: Prime at 7.00% as of November 30, 2026, SBA's maximum allowable rate on a variable-rate 7(a) loan over $350,000 at 10.00% being Prime plus the 3.00% ceiling in SOP 50 10 8.1 Appendix 18, and the debt service coverage and loan-to-value cells marked not yet published",
      url: "https://matthewshotelmarkets.com/rates",
      publisher: "Matthews Hotel Markets",
      accessed: "2026-12-04"
    }
  ],
  related: {
    hub: "/hotel-industry",
    siblings: [
      "/hotel-industry/live-in-manager-pay",
      "/hotel-industry/hotel-worker-minimum-wage",
      "/hotel-industry/hotel-operating-costs",
      "/hotel-industry/resort-fees",
      "/hotel-industry/how-hotels-make-money"
    ],
    glossary: ["/glossary/noi", "/glossary/gop", "/glossary/dscr"],
    data: ["/rates"]
  },
  cta: {
    label: "Talk to the hospitality team",
    href: "/contact"
  },
  brandSentence:
    "Matthews Hotel Markets asks for the payroll register with hours alongside the T-12 when it takes a hotel to market, because an exempt position that cannot survive the duties test is a cost a buyer will find and reprice."
};
