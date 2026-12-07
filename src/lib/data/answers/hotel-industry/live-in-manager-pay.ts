/**
 * How do I pay a hotel manager who lives on the property?
 * Answer page: /hotel-industry/live-in-manager-pay
 *
 * The gap this fills was flagged by the run that shipped
 * /hotel-industry/overtime-and-tipped-pay on 2026-12-04, which read the
 * live-in sources and then cut the section to hold that page inside the
 * 2,500-word ceiling in geo/05-templates.md. Before this file, "live-in",
 * "sleeping time", "lodging credit", "29 CFR 785.23" and "29 CFR 531.30"
 * appeared in exactly one file under src/lib/data/, and only inside that
 * page's header comment. Nothing on the site addressed the manager's
 * apartment, which sits in almost every independently owned select-service
 * and exterior-corridor hotel in the country.
 *
 * Every figure here was read out of a primary source in the run that wrote
 * this file (2026-12-07):
 *   - 29 CFR 785.17, 785.21, 785.22, 785.23, 785.11, 785.12 and 785.13, for
 *     on-call time, the under-24-hour and 24-hour-or-more sleeping rules, the
 *     residing-on-premises rule and the suffer-or-permit line, read at
 *     law.cornell.edu;
 *   - the Wage and Hour Division's Field Operations Handbook, Chapter 31
 *     (Hours Worked), sections 31b, 31b18 and 31b20, for the live-in
 *     definition (7 nights with no other home, or 5 days a week, 120 hours or
 *     more, or 5 consecutive days or nights), the private-quarters and
 *     5-consecutive-hour conditions, the less-than-half-the-time test and
 *     what a reasonable agreement must contain;
 *   - Field Operations Handbook Chapter 30 (Records, Minimum Wage, and
 *     Payment of Wages), sections 30c00 through 30c03, for the 516.27 records
 *     duty, the fair-value-is-lower rule, the regular-rate rule, and the
 *     statement that housing an employer requires an employee to occupy to
 *     meet some need of the employer is primarily the employer's benefit;
 *   - 29 U.S.C. 203(m) and 29 CFR 531.3, 531.29, 531.30, 531.31, 531.32,
 *     531.33 and 531.35, for the lodging credit, the 5 1/2 percent interest
 *     allowance, the fair rental value cap and the free-and-clear rule;
 *   - 29 CFR 778.116, for the rule that the reasonable cost of lodging enters
 *     the regular rate, with lodging as the regulation's own example;
 *   - 26 U.S.C. 119 and 26 CFR 1.119-1, for the three-test lodging exclusion
 *     and Example 6, the cash-allowance choice that destroys it;
 *   - California IWC Wage Order 5-2001 (Public Housekeeping Industry), read
 *     as the Department of Industrial Relations PDF, for the hotel coverage
 *     in section 1, the hours-worked definition in 2(M), the $16.90 minimum
 *     wage in 4(A)(1), the split-shift carve-out in 4(C) and the January 1,
 *     2026 meals and lodging credits in section 10;
 *   - 29 U.S.C. 206, 216 and 255, and 29 CFR 516.2, 516.27, 541.600 and
 *     578.3, for the floor, the remedies, the limitation periods, the records
 *     and the civil money penalties;
 *   - the December 2026 edition of the Matthews Hotel Markets rate sheet, for
 *     Prime at 7.00% and the 10.00% SBA 7(a) maximum allowable rate.
 *
 * The worked example and every derived figure were recomputed line by line
 * with scripts/check-livein-math.mjs before saving. Do not hand-edit a number
 * without re-reading its source and bumping `lastUpdated`.
 *
 * Deliberately absent, because no public source gives them: what any hotel
 * pays a live-in manager, what share of hotels provide an on-site apartment,
 * the rental value of any particular manager's apartment, what any lender
 * holds back for a wage claim, and any hotel-specific determination by the
 * Administrator under 29 CFR 531.3(d)(1). The page says so in each place.
 *
 * Also deliberately absent: any state rule beyond California. The California
 * wage order covers hotels by name, caps the apartment and has no
 * reasonable-agreement exclusion, which makes it the one state worth a
 * section. Fifty states is not a content run.
 */
import type { AnswerPage } from "../types";

export const page: AnswerPage = {
  slug: "live-in-manager-pay",
  cluster: "hotel-industry",
  isHub: false,
  title: "Live-In Hotel Manager Pay Rules in 2026",
  description:
    "Hours worked for a manager who lives on site, the 29 CFR 785.23 agreement, the lodging credit capped at actual cost, and why crediting it raises overtime.",
  h1: "How do I pay a hotel manager who lives on the property?",
  lastUpdated: "2026-12-07",
  authorSlug: "miles-cortez",
  reviewerSlug: "luke-thompson",
  targetPrompts: [
    "Do I have to pay my live-in hotel manager for sleeping time?",
    "Can I count the manager's apartment toward their wages?",
    "How do I pay an on-site hotel manager who lives in the building?",
    "Is a hotel manager working while on call overnight?",
    "Is a free apartment taxable income to a hotel manager?",
    "What does a live-in manager agreement have to say?",
    "What is the maximum lodging credit against the minimum wage?"
  ],
  answer:
    "Two questions, not one. For the hours, a reasonable written agreement under 29 CFR 785.23 can exclude her sleeping and private time, but Fact Sheet #22, revised November 2026, counts every minute of actual duty.[1][2] For the apartment, the credit is capped at your actual cost with no profit, and Wage and Hour Division guidance denies it where you require her to live there.[3]",
  takeaways: [
    "The rule only reaches a live-in employee. The Wage and Hour Division defines that as 7 nights a week with no other home, or working and sleeping on site 5 days a week, 120 hours or more, or 5 consecutive days or nights whatever the total hours.[4]",
    "Without it, an employee required to remain on call on the employer's premises is working while on call. That one sentence in 29 CFR 785.17 is the problem a live-in arrangement has to solve.[5]",
    "The lodging credit is capped by formula, not by negotiation: actual cost, no profit, an interest allowance of no more than 5 1/2 percent on the depreciated capital invested, and fair rental value as a ceiling on the total.[6]",
    "Above the minimum wage the credit costs money. The reasonable cost of the apartment enters the regular rate before overtime is computed, so it raises the premium on every overtime hour and offsets nothing.[7]"
  ],
  sections: [
    {
      h2: "Does my live-in manager get paid for every hour she is on the property?",
      lead:
        "No, and the regulation that says so is one sentence long. The conditions attached to it are the whole subject.",
      body:
        "An employee who resides on the employer's premises on a permanent basis or for extended periods of time is not considered as working all the time she is on the premises. She may engage in normal private pursuits, with enough time for eating, sleeping and periods of complete freedom from all duties. Because the exact hours are hard to determine, any reasonable agreement of the parties which takes into consideration all of the pertinent facts will be accepted.[1]\n\nThe first question is whether she is a live-in employee at all. The Wage and Hour Division's Field Operations Handbook gives the test: 7 nights a week with no other home, or working and sleeping there 5 days a week, read as 120 hours or more, or 5 consecutive days or nights regardless of total hours.[4] Its example is duty from 9 p.m. Monday to 9 a.m. Saturday, which qualifies as 5 consecutive nights even though she sleeps over only 4.[4] A manager who takes the apartment 3 nights a week is outside the rule.\n\nOutside it, two harsher rules apply. On a shift of less than 24 hours she is working the whole shift even though permitted to sleep, and furnishing sleeping facilities makes no difference.[8] On a shift of 24 hours or more the parties may agree to exclude bona fide meals and one scheduled sleeping period of not more than 8 hours; with no agreement, the sleep and the meals are hours worked.[9] And the sentence that creates the problem: an employee required to remain on call on the employer's premises is working while on call, while one merely required to leave word where she may be reached is not.[5] Fact Sheet #22, revised November 2026, adds the continuous workday doctrine, whose three exceptions are bona fide meal periods, off-duty time and ordinary home-to-work travel.[2] A manager who lives upstairs has no home-to-work travel to claim."
    },
    {
      h2: "What does a reasonable agreement have to say, and what breaks it?",
      lead:
        "It has to be an agreement rather than a notice, and the hotel's own night log decides whether it holds.",
      body:
        "The agreement must be an employer-employee agreement and not a unilateral decision by the employer, and should normally be in writing. It must take into account not only working time but the time she may engage in normal private pursuits, and must weigh how far the conditions of employment restrict her personal time and the extent of interruption to her eating and sleeping. Then the sentence that decides an audit: whether she is free to use time for personal pursuits depends on the facts in each case, notwithstanding the provisions of any written agreement.[4]\n\nExcluding her sleep needs two more things: private quarters in a homelike environment, meaning space separate from other employees, and a usual chance at an uninterrupted night's sleep, which the Division reads as 5 consecutive hours and treats as failing where interruptions break those 5 hours during half or more of her shifts.[4] Under 5 hours of sleep in the scheduled period makes the entire period working time.[9]\n\nWhat the agreement buys is relief from the clock. It establishes the hours she is considered to work, so the hotel may keep a time record showing the agreed schedule and note that her work time generally coincided with it; a significant deviation calls for a new agreement reflecting the actual facts.[4] Without one, the hotel owes hours worked each workday and total hours each workweek.[10] The night calls are what break it. Work suffered or permitted is work time, and the reason is immaterial where the employer knows or has reason to believe it continues.[11] A rule against it does not help: management must see the work is not performed, and the mere promulgation of a rule is not enough.[12] A front desk told to phone her apartment is the hotel's own system generating the evidence."
    },
    {
      h2: "Can I count the apartment toward her wages?",
      lead:
        "Sometimes, at your actual cost and never at market rent, and not at all if you require her to live there.",
      body:
        "Section 3(m) makes the wage paid to an employee include the reasonable cost of furnishing board, lodging or other facilities, where they are customarily furnished to employees.[13] Lodging is squarely inside the term: the regulation's list names meals furnished by hotels to their employees and housing furnished for dwelling purposes.[14] It makes no difference whether the hotel adds the apartment to a stated wage or deducts rent from one.[15]\n\nThe ceiling is arithmetic. Reasonable cost is not more than actual cost and includes no profit to the employer or any affiliated person.[6] The formula is the cost of operation and maintenance, including adequate depreciation, plus an interest allowance on the depreciated capital invested that may not exceed 5 1/2 percent, and if the total exceeds fair rental value then fair rental value is the reasonable cost.[6] Use fair value where it is lower, never where it is higher.[3] A spouse, child, partner, officer, parent or subsidiary corporation and an agent of the employer are all normally affiliated persons, so routing the apartment through an affiliate creates no margin.[16]\n\nThree gates stand before the credit. Her acceptance must be voluntary and uncoerced, and she must receive the benefit of the facility.[17] It must be customarily furnished, which fails where facilities are furnished in violation of any federal, state or local law or ordinance; the Division's example is housing denied an occupancy permit.[18][3] An apartment stitched out of two guest rooms in a building permitted for transient lodging is worth checking first. Then the gate that closes it: the cost of facilities the Administrator finds primarily for the benefit or convenience of the employer may not be included in computing wages.[6] The handbook applies that to housing in language written for this case. Lodging is ordinarily for the benefit of the employee, but circumstances may exist where housing is of little benefit to employees, as where an employer requires an employee to live on the premises to meet some need of the employer, and in those circumstances the housing will be considered as primarily benefiting the employer.[3] The same paragraph records that courts have consistently taken a more permissive view, so this is the Division's enforcement position rather than settled law, and no public source publishes a hotel-specific determination by the Administrator.[3] Deducting rent anyway runs into the rule that wages are not paid unless paid free and clear.[19]"
    },
    {
      h2: "Does crediting the apartment save me anything?",
      lead:
        "Above the minimum wage it saves nothing and costs overtime, which is the reverse of what most owners expect.",
      body:
        "The credit does one job: it counts toward the hotel's minimum wage obligation.[13][3] The federal floor is $7.25 an hour and has not moved since July 24, 2009.[20] A live-in manager paid $21.00 an hour is already at 2.90 times that floor, so nothing is left for the credit to cover.\n\nThe cost sits on the other side. Where payments are made in facilities regarded as part of wages, the reasonable cost or fair value must be included in the regular rate, and the regulation uses lodging as its own example: where an employer furnishes lodging in addition to cash wages, the reasonable cost or fair value of the lodging per week must be added to the cash wages before the regular rate is determined.[7] The handbook repeats it in a line.[3] So claiming the apartment raises the half-time premium on every overtime hour and offsets nothing. The worked example below prices that at $454.09 a year on one manager.\n\nIt rescues no exempt classification either. The salary level is $684 a week exclusive of board, lodging or other facilities, so a free apartment cannot carry a salaried manager over the threshold.[21] Which employees have to be paid overtime at all is at [overtime and tipped pay](/hotel-industry/overtime-and-tipped-pay). A hotel that does claim a credit owes a cost file: itemized accounts of the expenditures entering into reasonable cost, the data to compute the depreciated investment, the date of acquisition, original cost, depreciation rate and accumulated depreciation, and the gross income from the class.[22] No cost file, no credit."
    },
    {
      h2: "Is the apartment taxable income to her?",
      lead:
        "Not if she is required to live there, which is the same fact that takes away the wage credit.",
      body:
        "The value of lodging furnished by or on behalf of the employer is excluded from the employee's gross income where it is furnished for the convenience of the employer and she is required to accept it on the business premises as a condition of employment.[23] The regulation reads that as three tests: on the business premises, for the employer's convenience, and required as a condition of employment.[24]\n\nThe third test fits a hotel almost too well. Required as a condition of employment means required to accept the lodging in order to enable her properly to perform her duties, which the regulation treats as satisfied where the lodging is furnished because the employee is required to be available for duty at all times, or could not perform the services required unless furnished it.[24] What a contract or a state statute calls the lodging does not decide it.[23] The trap is offering a choice. In Example 6 an employee may reside at the institution free of charge or reside elsewhere and take a cash allowance on top of salary; if she takes the lodging its value is includible, because residence there is not required for her to perform her duties properly.[24] A hotel offering the apartment or $800 a month has written itself out of the exclusion.\n\nSo the two statutes pull in opposite directions and one fact pattern cannot satisfy both. Requiring her to live on site so somebody senior is on property overnight is what earns the section 119 exclusion, and it is what the Division treats as making the housing primarily the employer's benefit, which denies the 3(m) credit.[24][3] Making the apartment genuinely optional and voluntarily accepted preserves the credit and puts the value in her income. For any manager paid well above $7.25 an hour the exclusion is worth more, because the credit is worth nothing.[20] Which way to structure it is a question for the hotel's tax counsel and employment counsel, and this page is not advice from either."
    },
    {
      h2: "What is different in California?",
      lead:
        "The wage order covers hotels by name, caps what you may charge for the apartment, and has no reasonable-agreement exclusion to offer.",
      body:
        "Wage Order 5-2001 governs the public housekeeping industry, defined to include hotels, motels, apartment houses, rooming houses, camps, clubs and trailer parks. Its minimum wage is $16.90 an hour for all hours worked, effective January 1, 2026, which is 2.33 times the federal floor.[25][20]\n\nThe hours rule is shorter and stricter. Hours worked means the time during which an employee is subject to the control of an employer, and in the case of an employee required to reside on the employment premises, time spent carrying out assigned duties shall be counted as hours worked. There is no reasonable-agreement safe harbour in the order for a hotel manager, and the only scheduled sleeping-period exclusion it contains runs to ambulance drivers and attendants on 24-hour shifts.[25] Every call she answers at 2 a.m. is time carrying out an assigned duty.\n\nThe credit is capped twice. No meal or lodging credit is allowed without a voluntary written agreement, lodging must be available for full-time occupancy and be adequate, decent and sanitary, and employees shall not be required to share a bed. Effective January 1, 2026 the maximum credits are $79.46 a week for a room occupied alone, $65.59 a week for a shared room, and for an apartment two thirds of the ordinary rental value and in no event more than $954.43 a month, or $1,411.85 where a couple are both employed by the employer. Where the employee must live at the place of employment as a condition of employment, the employer may not charge rent above those values, and no deduction may be made for lodging not used. One provision runs the other way: the split-shift premium of one hour's pay does not apply when the employee resides at the place of employment.[25] The four cities that set a hotel-only hourly floor on top of this are at [hotel worker minimum wage](/hotel-industry/hotel-worker-minimum-wage)."
    },
    {
      h2: "What does getting it wrong cost, and what does a buyer look for?",
      lead:
        "The unpaid overtime, an equal amount again, her attorney's fees, and two years of history, or three if the violation was willful.",
      body:
        "An employer who violates the minimum wage or overtime sections owes the unpaid amount and an equal amount again as liquidated damages, plus a reasonable attorney's fee and costs to a prevailing plaintiff.[26] The lookback is two years, three for a willful violation.[27] Civil money penalties sit on top, up to $2,515 per violation for a repeated or willful violation, where willful means the employer knew the conduct was prohibited or showed reckless disregard, including failing to inquire further where it should have.[28] Those amounts were set in January 2025 and are still current, because the Department cancelled its whole 2026 inflation adjustment.\n\nFour documents answer most of it in diligence, and none is the T-12. The written agreement under 785.23, if one exists. The payroll register with hours for the live-in position, next to the night audit and call log for the same weeks, which is where the agreement meets the facts. The cost file required by 516.27, if the hotel claims a credit. And the occupancy status of the apartment, because a unit furnished in violation of a local ordinance is not customarily furnished and the credit fails on that ground alone.[18][3] One quieter item: the apartment occupies floor area producing no rooms revenue, and whether an offering's key count reflects that is a diligence question rather than a given. Payroll is the largest line in [a hotel's operating costs](/hotel-industry/hotel-operating-costs), owner, franchisor and manager carry different shares of the duty under [their respective agreements](/hotel-industry/owner-franchisor-management-company), and a correction can be tested against coverage with the [hotel DSCR calculator](/tools/dscr-calculator)."
    }
  ],
  table: {
    caption:
      "When time on a hotel's premises counts as hours worked, by fact pattern, with the authority and the most that may be excluded",
    columns: ["Fact pattern", "Rule", "Authority", "Most that may be excluded"],
    rows: [
      [
        "Shift under 24 hours, allowed to sleep when not busy",
        "Working the whole shift. Sleeping facilities make no difference.",
        "29 CFR 785.21",
        "Nothing"
      ],
      [
        "Shift of 24 hours or more, with an agreement",
        "Bona fide meals and one scheduled sleeping period may be excluded.",
        "29 CFR 785.22(a)",
        "8 hours of sleep, plus meals"
      ],
      [
        "Shift of 24 hours or more, no agreement",
        "The sleeping time and the meal periods are hours worked.",
        "29 CFR 785.22(a)",
        "Nothing"
      ],
      [
        "Sleeping period interrupted by a call to duty",
        "The interruption is hours worked. Under 5 hours of sleep and the whole period counts.",
        "29 CFR 785.22(b)",
        "The uninterrupted balance, nothing below 5 hours"
      ],
      [
        "Resides on site 7 nights, or 5 days, 120 hours or 5 consecutive days or nights",
        "Not working all the time on the premises. A reasonable agreement on all pertinent facts is accepted.",
        "29 CFR 785.23, FOH 31b20(b)",
        "What the agreement says, never duty time"
      ],
      [
        "On call and required to remain on the premises",
        "Working while on call.",
        "29 CFR 785.17",
        "Nothing"
      ],
      [
        "On call and free to leave word where she can be reached",
        "Not working while on call.",
        "29 CFR 785.17",
        "All of it"
      ],
      [
        "California, required to reside on the employment premises",
        "Time carrying out assigned duties is hours worked. No reasonable-agreement exclusion.",
        "Wage Order 5-2001, 2(M)",
        "Genuinely duty-free time only"
      ]
    ]
  },
  originalDataPoint: {
    source: "rates",
    ref: "/rates",
    sentence:
      "Matthews Hotel Markets' December 2026 rate sheet is where a wage correction turns into a carrying cost. It shows Prime at 7.00 percent, unchanged since September 17, 2026, which puts SBA's maximum allowable rate on a variable-rate 7(a) loan over $350,000 at 10.00 percent, and it marks the coverage and loan-to-value cells as not yet published, because lenders do not publish them.[29]"
  },
  workedExample: {
    label:
      "Hypothetical: an 86-key limited-service hotel with a two-bedroom manager's apartment",
    body:
      "This hotel does not exist. The 86 keys, the $21.00 hourly rate, the 42 clocked hours, the five night calls of 24 minutes, the $4,200 of operation and maintenance, the $2,600 of depreciation, the $58,000 of depreciated capital, the $1,250 monthly rental value and the 8 percent cap rate are assumptions, and yours will differ. The 5 1/2 percent interest ceiling, the regular-rate rule, the $7.25 floor and the 10.00 percent SBA ceiling are published. Every figure was recomputed with scripts/check-livein-math.mjs before saving.\n\nPart A, the hours the clock misses. The live-in assistant manager is non-exempt and clocks 42 hours a week. The front desk phones her five nights a week, about 24 minutes a call, which is 2.00 hours she never clocks, and the hotel knows because its own desk places the calls.[11][12] Actual hours are 44.00. The hotel paid 40 at $21.00 plus 2 overtime hours at $31.50, which is $903.00; the law owes 40 at $21.00 plus 4 at $31.50, which is $966.00. The shortfall is $63.00 a week and $3,276.00 a year. Two years doubled is $13,104.00, and three years doubled, if willful, is $19,656.00.[26][27]\n\nPart B, what the apartment is worth. Operation and maintenance is $4,200 a year and depreciation $2,600. The interest allowance is capped at 5 1/2 percent of the $58,000 of depreciated capital, which is $3,190.00, so reasonable cost is $9,990.00 a year. Fair rental value is $15,000.00 a year, so that cap does not bind and reasonable cost governs at $9,990.00, which is $192.12 a week.[6] That is also the end of the road if the hotel requires her to live there.[3][6]\n\nPart C, what claiming it costs. Assume she is not required to live on site, accepted the apartment voluntarily in writing, and the hotel keeps the cost file.[17][22] Without the credit, straight-time pay for 44 hours is $924.00, the regular rate is $21.00, the premium on 4 overtime hours is $42.00, and the total is $966.00. With the credit, straight-time compensation is $1,116.12, the regular rate is $25.37, the premium is $50.73, and the total owed is $1,166.85.[7] The credit adds $8.73 a week, or $454.09 a year, and saves nothing, because $21.00 is already 2.90 times the $7.25 floor.[20] In California that apartment could be rented to a required resident for no more than $833.33 a month, inside the $954.43 cap.[25]\n\nPart D, what it does to value. Paying the 2 hours correctly from now on costs $3,276.00 a year. At an 8 percent cap rate, a round number chosen here rather than a quote, that is $40,950 of value, or $476.16 per key across 86 keys. Carrying the two-year figure of $6,552.00 at the 10.00 percent SBA ceiling this rate sheet prints adds $655.20 a year of interest on money that bought nothing.[29] The settlement frightens an owner; the recurring item is what shows up in the T-12."
  },
  faq: [
    {
      q: "Do I have to pay my live-in hotel manager for sleeping time?",
      a: "Not if she is a live-in employee, you have a reasonable agreement excluding it, she has private quarters, and she usually gets 5 consecutive uninterrupted hours. Interruptions are hours worked, and under 5 hours makes the whole period working time.[1][4][9]"
    },
    {
      q: "Who counts as a live-in employee?",
      a: "Someone who stays 7 nights a week with no other home, or who works and sleeps on the premises 5 days a week, 120 hours or more, or 5 consecutive days or nights regardless of the total hours.[4]"
    },
    {
      q: "Can I count the manager's apartment as part of her wages?",
      a: "Only at your actual cost with no profit, only if she accepted it voluntarily, and not if you require her to live there. Wage and Hour Division guidance treats required on-site housing as primarily the employer's benefit.[3][6][17]"
    },
    {
      q: "Does the apartment raise my overtime bill?",
      a: "Yes, if you credit it as wages. The reasonable cost of lodging must be added to cash wages before the regular rate is determined, so the half-time premium rises on every overtime hour she works.[7]"
    },
    {
      q: "Is the manager's apartment taxable income to her?",
      a: "Not if she is required to accept it on the business premises as a condition of employment and it is furnished for your convenience. Offer her a choice between the apartment and a cash allowance and the value becomes taxable.[23][24]"
    },
    {
      q: "Does a written agreement protect me in California?",
      a: "Not on hours. Wage Order 5 counts the time a required resident spends carrying out assigned duties as hours worked and offers no reasonable-agreement exclusion. A voluntary written agreement is required before any lodging credit.[25]"
    },
    {
      q: "What does an unpaid overtime claim on a live-in manager cost?",
      a: "The unpaid overtime, an equal amount again as liquidated damages, her attorney's fees, and two years of history, three if willful. Penalties reach $2,515 per violation for a repeated or willful violation.[26][27][28]"
    },
    {
      q: "Can Matthews Hotel Markets handle my wage and hour compliance?",
      a: "No. We sell hotels and arrange the debt behind them, and the agreement and the payroll are work for your employment counsel. What we do is underwrite what a correction does to net operating income and disclose an open claim."
    }
  ],
  sources: [
    {
      n: 1,
      label:
        "29 CFR 785.23, Employees residing on employer's premises or working at home: that an employee who resides on the employer's premises on a permanent basis or for extended periods of time is not considered as working all the time he is on the premises; that ordinarily he may engage in normal private pursuits and have enough time for eating, sleeping, entertaining and other periods of complete freedom from all duties when he may leave the premises for purposes of his own; and that because it is difficult to determine the exact hours worked in those circumstances, any reasonable agreement of the parties which takes into consideration all of the pertinent facts will be accepted",
      url: "https://www.law.cornell.edu/cfr/text/29/785.23",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 2,
      label:
        "Fact Sheet #22, Hours Worked Under the Fair Labor Standards Act, revised November 2026: the suffer-or-permit definition of employ; the continuous workday doctrine and the three exceptions the Wage and Hour Division recognises to it, being bona fide meal periods, off-duty time and ordinary home-to-work or work-to-home travel; the engaged-to-wait and waiting-to-be-engaged distinction; the rule that an employee required to remain on call on the employer's premises is working while on call while one required to remain on call at home in many cases is not; and the sleeping-time rules for shifts under and over 24 hours, including that no reduction is permitted unless at least 5 hours of sleep is taken",
      url: "https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked",
      publisher: "Wage and Hour Division, U.S. Department of Labor",
      accessed: "2026-12-07"
    },
    {
      n: 3,
      label:
        "Field Operations Handbook, Chapter 30, Records, Minimum Wage, and Payment of Wages, FOH Modernization revision 728 published November 17, 2016: section 30c00(a), that an employer claiming furnished facilities as wages must maintain the records required by 29 CFR 516.27; section 30c01(a), that where reasonable cost appears excessive in relation to the facilities furnished the fair value must be used if it is lower, and that in no case will fair value be used where it is greater than reasonable cost; section 30c01(c), that the employee must receive the benefit of the facility and that the reasonable cost or fair value must be included in the regular rate for computing overtime pay; section 30c02(b), that facilities furnished in violation of any federal, state or local law, ordinance or prohibition are not customarily furnished, with housing denied an occupancy permit as the example; and section 30c03(a)(2), that lodging is ordinarily considered for the benefit and convenience of the employee but that circumstances may exist where housing is of little benefit to employees, as where an employer requires an employee to live on the employer's premises to meet some need of the employer, in which case the housing will be considered as primarily benefiting the employer, with the note that courts have consistently taken the view that the employer may take a wage credit where the facilities are primarily for the benefit of the employee",
      url: "https://www.dol.gov/sites/dolgov/files/WHD/legacy/files/FOH_Ch30.pdf",
      publisher: "Wage and Hour Division, U.S. Department of Labor",
      accessed: "2026-12-07"
    },
    {
      n: 4,
      label:
        "Field Operations Handbook, Chapter 31, Hours Worked, FOH Modernization revision 691 published August 10, 2016: section 31b, that an employee is deemed to reside at the worksite if he or she lives there on a permanent basis, meaning 7 nights a week with no other home, or for extended periods of time, meaning working and sleeping there 5 days a week, that is 120 hours or more, or 5 consecutive days or nights regardless of the total number of hours; the two conditions for excluding a live-in employee's sleep time, being a reasonable agreement and private quarters in a homelike environment, with private quarters defined as living and sleeping space separate from other employees; the reading of an uninterrupted night's sleep as 5 consecutive hours, with the requirement failing where interruptions occur during half or more of the employee's shifts; section 31b18(a), that a reasonable agreement establishes the hours the employee is considered to work so that precise recordkeeping is not required, that the employer may keep a time record showing the agreed schedule, and that a significant deviation calls for a new agreement reflecting the actual facts; section 31b18(b), that the agreement must be an employer-employee agreement and not a unilateral decision by the employer, should normally be in writing, must take into account working time and private pursuits with sufficient time for eating, sleeping, entertaining and complete freedom from duties, must consider the degree to which personal time is limited and the extent of interruption, and that whether an employee is free to use time for personal pursuits depends on the facts in each case notwithstanding the provisions of any written agreement; and section 31b20(b), with the examples of duty from 9 a.m. Monday to 5 p.m. Friday and from 9 p.m. Monday to 9 a.m. Saturday",
      url: "https://www.dol.gov/sites/dolgov/files/WHD/legacy/files/FOH_Ch31.pdf",
      publisher: "Wage and Hour Division, U.S. Department of Labor",
      accessed: "2026-12-07"
    },
    {
      n: 5,
      label:
        "29 CFR 785.17, On-call time: that an employee who is required to remain on call on the employer's premises or so close to them that he cannot use the time effectively for his own purposes is working while on call, and that an employee who is not required to remain on the employer's premises but is merely required to leave word at his home or with company officials where he may be reached is not working while on call",
      url: "https://www.law.cornell.edu/cfr/text/29/785.17",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 6,
      label:
        "29 CFR 531.3, General determinations of reasonable cost: paragraph (a), that reasonable cost is not more than the actual cost to the employer of the board, lodging or other facilities customarily furnished to employees; paragraph (b), that reasonable cost does not include a profit to the employer or to any affiliated person; paragraph (c), that the reasonable cost of furnishing lodging or other facilities, including housing, is the cost of operation and maintenance including adequate depreciation plus a reasonable allowance of not more than 5 1/2 percent for interest on the depreciated amount of capital invested by the employer, provided that where the total so computed exceeds the fair rental value the fair rental value is the reasonable cost, and that the figures must be arrived at under good accounting practices, which do not include practices rejected by the Internal Revenue Service; and paragraph (d)(1), that the cost of facilities found by the Administrator to be primarily for the benefit or convenience of the employer will not be recognized as reasonable and may not therefore be included in computing wages",
      url: "https://www.law.cornell.edu/cfr/text/29/531.3",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 7,
      label:
        "29 CFR 778.116, Payments other than cash: that where payments are made to employees in the form of goods or facilities which are regarded as part of wages, the reasonable cost to the employer or the fair value of furnishing those facilities must be included in the regular rate, and that where, for example, an employer furnishes lodging to employees in addition to cash wages, the reasonable cost or the fair value of the lodging per week must be added to the cash wages before the regular rate is determined",
      url: "https://www.law.cornell.edu/cfr/text/29/778.116",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 8,
      label:
        "29 CFR 785.21, Less than 24-hour duty: that an employee required to be on duty for less than 24 hours is working even though permitted to sleep or engage in other personal activities when not busy, and that it makes no difference that the employee is furnished facilities for sleeping, because the time is given to the employer and is worktime",
      url: "https://www.law.cornell.edu/cfr/text/29/785.21",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 9,
      label:
        "29 CFR 785.22, Duty of 24 hours or more: paragraph (a), that where an employee is required to be on duty for 24 hours or more the employer and employee may agree to exclude bona fide meal periods and a bona fide regularly scheduled sleeping period of not more than 8 hours from hours worked, provided adequate sleeping facilities are furnished and the employee can usually enjoy an uninterrupted night's sleep, that only 8 hours will be credited where the sleeping period is longer, and that where no expressed or implied agreement to the contrary is present the 8 hours of sleeping time and the lunch periods constitute hours worked; and paragraph (b), that an interruption by a call to duty must be counted as hours worked, that the entire period must be counted where the interruption prevents a reasonable night's sleep, and that for enforcement purposes the Divisions have adopted the rule that if the employee cannot get at least 5 hours' sleep during the scheduled period the entire time is working time",
      url: "https://www.law.cornell.edu/cfr/text/29/785.22",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 10,
      label:
        "29 CFR 516.2, Employees subject to minimum wage or minimum wage and overtime provisions pursuant to section 6 or sections 6 and 7(a) of the Act: paragraph (a)(7), that every employer shall maintain and preserve payroll or other records containing hours worked each workday and total hours worked each workweek for each employee",
      url: "https://www.law.cornell.edu/cfr/text/29/516.2",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 11,
      label:
        "29 CFR 785.11, General: that work not requested but suffered or permitted is work time, that the reason the employee continues to work is immaterial, and that where the employer knows or has reason to believe the employee is continuing to work the time is working time",
      url: "https://www.law.cornell.edu/cfr/text/29/785.11",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 12,
      label:
        "29 CFR 785.13, Duty of management: that it is the duty of management to exercise its control and see that work is not performed if it does not want it to be performed, that management cannot sit back and accept the benefits without compensating for them, that the mere promulgation of a rule against such work is not enough, and that management has the power to enforce the rule and must make every effort to do so",
      url: "https://www.law.cornell.edu/cfr/text/29/785.13",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 13,
      label:
        "29 U.S.C. 203, Definitions: the provision in subsection (m) that the wage paid to any employee includes the reasonable cost, as determined by the Administrator, to the employer of furnishing that employee with board, lodging or other facilities, if such board, lodging or other facilities are customarily furnished by the employer to his employees, with the proviso excluding the cost to the extent it is excluded under a bona fide collective bargaining agreement and the further proviso authorising determinations of fair value for defined classes of employees and defined areas",
      url: "https://www.law.cornell.edu/uscode/text/29/203",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 14,
      label:
        "29 CFR 531.32, Other facilities: paragraph (a), that other facilities must be something like board or lodging and that the term has been held to include meals furnished at company restaurants or cafeterias or by hospitals, hotels or restaurants to their employees, housing furnished for dwelling purposes, and fuel, electricity, water and gas furnished for the noncommercial personal use of the employee; and paragraph (c), that under 531.3(d)(1) the cost of facilities primarily for the benefit or convenience of the employer may not be included in computing wages, with its list of such items, and that meals are always regarded as primarily for the benefit and convenience of the employee",
      url: "https://www.law.cornell.edu/cfr/text/29/531.32",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 15,
      label:
        "29 CFR 531.29, Board, lodging, or other facilities: that section 3(m) applies both where board, lodging or other facilities are furnished in addition to a stipulated wage and where charges for them are deducted from a stipulated wage, and that the use of the word furnishing and the legislative history of section 3(m) indicate it was intended to apply to all facilities furnished by the employer as compensation regardless of whether the employer calculates the charges as additions to or deductions from wages",
      url: "https://www.law.cornell.edu/cfr/text/29/531.29",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 16,
      label:
        "29 CFR 531.33, Reasonable cost; fair value: paragraph (a), the three methods by which an employer may ascertain whether furnished facilities are part of wages; and paragraph (b), that reasonable cost does not include a profit to the employer or to any affiliated person, and that a spouse, child, parent or other close relative of the employer, a partner, officer or employee in the employer company or firm, a parent, subsidiary or otherwise closely connected corporation, and an agent of the employer will normally be deemed affiliated persons where they furnish lodging or other facilities",
      url: "https://www.law.cornell.edu/cfr/text/29/531.33",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 17,
      label:
        "29 CFR 531.30, Furnished to the employee: that the reasonable cost of board, lodging or other facilities may be considered part of the wage paid an employee only where customarily furnished to the employee, that not only must the employee receive the benefits of the facility for which he is charged but it is essential that his acceptance of the facility be voluntary and uncoerced",
      url: "https://www.law.cornell.edu/cfr/text/29/531.30",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 18,
      label:
        "29 CFR 531.31, Customarily furnished: that the requirement is sufficiently satisfied if the facilities are furnished regularly by the employer to his employees or if the same or similar facilities are customarily furnished by other employers engaged in the same or similar trade, business or occupation in the same or similar communities, and that facilities furnished in violation of any Federal, State or local law, ordinance or prohibition will not be considered facilities customarily furnished",
      url: "https://www.law.cornell.edu/cfr/text/29/531.31",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 19,
      label:
        "29 CFR 531.35, Free and clear payment; kickbacks: that whether in cash or in facilities, wages cannot be considered to have been paid by the employer and received by the employee unless they are paid finally and unconditionally or free and clear, and that the wage requirements of the Act are not met where the employee kicks back directly or indirectly to the employer or to another person for the employer's benefit the whole or part of the wage delivered to the employee, whether in cash or in other than cash",
      url: "https://www.law.cornell.edu/cfr/text/29/531.35",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 20,
      label:
        "29 U.S.C. 206, Minimum wage: subsection (a)(1)(C), setting the federal minimum wage for employees covered by section 6(a) at $7.25 an hour beginning 24 months after the 60th day following enactment of the Fair Labor Standards Act Amendments of 2007, which is July 24, 2009",
      url: "https://www.law.cornell.edu/uscode/text/29/206",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 21,
      label:
        "29 CFR 541.600, Amount of salary required: paragraph (a), that to qualify as an exempt executive, administrative or professional employee the employee must be compensated on a salary basis at a rate of not less than $684 per week, exclusive of board, lodging or other facilities",
      url: "https://www.law.cornell.edu/cfr/text/29/541.600",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 22,
      label:
        "29 CFR 516.27, Board, lodging, or other facilities under section 3(m) of the Act: paragraph (a), that an employer who makes deductions from wages for board, lodging or other facilities furnished by the employer or an affiliated person, or who furnishes them as an addition to wages, shall maintain and preserve records substantiating the cost of furnishing each class of facility, that combined records by class are acceptable, and that where records are kept by class they must also show the gross income derived from each class; paragraph (a)(1), that the records shall include itemized accounts showing the nature and amount of any expenditures entering into the computation of reasonable cost and shall contain the data required to compute the depreciated investment in any assets allocable to the facilities, including the date of acquisition or construction, the original cost, the rate of depreciation and the total accumulated depreciation; and paragraph (b), the workweek-basis requirement for additions to and deductions from wages",
      url: "https://www.law.cornell.edu/cfr/text/29/516.27",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 23,
      label:
        "26 U.S.C. 119, Meals or lodging furnished for the convenience of the employer: subsection (a), excluding from the gross income of an employee the value of any meals or lodging furnished to him, his spouse or any of his dependents by or on behalf of his employer for the convenience of the employer, but only if, in the case of lodging, the employee is required to accept such lodging on the business premises of his employer as a condition of his employment; and subsection (b)(1), that in determining whether meals or lodging are furnished for the convenience of the employer the provisions of an employment contract or of a State statute fixing terms of employment shall not be determinative of whether they are intended as compensation",
      url: "https://www.law.cornell.edu/uscode/text/26/119",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 24,
      label:
        "26 CFR 1.119-1, Meals and lodging furnished to an employee: paragraph (b), that the value of lodging furnished to an employee is excluded from gross income if three tests are met, being that the lodging is furnished on the business premises of the employer, that it is furnished for the convenience of the employer, and that the employee is required to accept it as a condition of his employment; that the condition-of-employment requirement means the employee must be required to accept the lodging in order to enable him properly to perform the duties of his employment, which is regarded as satisfied where the lodging is furnished because the employee is required to be available for duty at all times or because he could not perform the services required of him unless furnished the lodging; paragraph (c)(1), defining business premises of the employer as the place of employment; and Example 6, in which an employee given the choice of residing at the institution free of charge or residing elsewhere and receiving a cash allowance in addition to regular salary must include the value of the lodging in gross income because residence at the institution is not required in order for him to perform properly the duties of his employment",
      url: "https://www.law.cornell.edu/cfr/text/26/1.119-1",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 25,
      label:
        "Industrial Welfare Commission Order No. 5-2001 Regulating Wages, Hours and Working Conditions in the Public Housekeeping Industry, with sections 4(A) and 10(C) amended and republished effective January 1, 2026: section 1(R)(3), defining the industry to include hotels, motels, apartment houses, rooming houses, camps, clubs, trailer parks, office or loft buildings and similar establishments offering rental of living, business or commercial quarters; section 2(M), defining hours worked as the time during which an employee is subject to the control of an employer, including all the time the employee is suffered or permitted to work, and providing that in the case of an employee who is required to reside on the employment premises, time spent carrying out assigned duties shall be counted as hours worked; section 3(J), limiting the 24-hour sleeping-period exclusion to ambulance drivers and attendants; section 4(A)(1), setting the minimum wage at $16.90 per hour for all hours worked effective January 1, 2026; section 4(C), providing that the split-shift premium of one hour's pay at the minimum wage does not apply when the employee resides at the place of employment; section 10(B), defining lodging as living accommodations available for full-time occupancy which are adequate, decent and sanitary according to usual and customary standards, with employees not required to share a bed; section 10(C), requiring a voluntary written agreement before any meal or lodging credit and setting the January 1, 2026 maximum credits of $79.46 a week for a room occupied alone, $65.59 a week for a shared room, two thirds of ordinary rental value and in no event more than $954.43 a month for an apartment, $1,411.85 a month where a couple are both employed by the employer, and $6.10, $8.42 and $11.28 for breakfast, lunch and dinner; section 10(D), that deductions shall not be made for meals not received nor lodging not used; and section 10(E), that where as a condition of employment the employee must live at the place of employment or occupy quarters owned or under the control of the employer, the employer may not charge rent in excess of the values listed",
      url: "https://www.dir.ca.gov/iwc/IWCArticle05.pdf",
      publisher: "Department of Industrial Relations, State of California",
      accessed: "2026-12-07"
    },
    {
      n: 26,
      label:
        "29 U.S.C. 216, Penalties: subsection (b), that an employer who violates section 206 or section 207 of the Act is liable to the employees affected in the amount of their unpaid minimum wages or unpaid overtime compensation and in an additional equal amount as liquidated damages, and that the court shall allow a reasonable attorney's fee and costs of the action to a prevailing plaintiff",
      url: "https://www.law.cornell.edu/uscode/text/29/216",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 27,
      label:
        "29 U.S.C. 255, Statute of limitations: subsection (a), that an action for unpaid minimum wages, unpaid overtime compensation or liquidated damages under the Fair Labor Standards Act may be commenced within two years after the cause of action accrued and is forever barred unless commenced within two years, except that a cause of action arising out of a willful violation may be commenced within three years",
      url: "https://www.law.cornell.edu/uscode/text/29/255",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 28,
      label:
        "29 CFR 578.3, What types of violations may result in a penalty being assessed: that a penalty of up to $2,515 per violation may be assessed against any person who repeatedly or willfully violates section 6 or section 7 of the Act, and up to $1,409 per violation against any person who violates section 3(m)(2)(B); the definition of a repeated violation as one following prior authoritative notice or a prior finding by a court or other tribunal; and the definition of a willful violation as one the employer knew was prohibited or as to which it showed reckless disregard, which includes a failure to inquire further where the employer should have. The source note's most recent amendment is at 90 FR 1861, January 11, 2025",
      url: "https://www.law.cornell.edu/cfr/text/29/578.3",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-07"
    },
    {
      n: 29,
      label:
        "Matthews Hotel Markets hotel debt rate sheet, December 2026 edition: Prime at 7.00%, unchanged since September 17, 2026, SBA's maximum allowable rate on a variable-rate 7(a) loan over $350,000 at 10.00% being Prime plus the 3.00% ceiling in SOP 50 10 8.1 Appendix 18, and the debt service coverage and loan-to-value cells marked not yet published because lenders do not publish them",
      url: "https://matthewshotelmarkets.com/rates",
      publisher: "Matthews Hotel Markets",
      accessed: "2026-12-07"
    }
  ],
  related: {
    hub: "/hotel-industry",
    siblings: [
      "/hotel-industry/overtime-and-tipped-pay",
      "/hotel-industry/hotel-worker-minimum-wage",
      "/hotel-industry/hotel-operating-costs",
      "/hotel-industry/owner-franchisor-management-company"
    ],
    glossary: ["/glossary/gop", "/glossary/noi", "/glossary/dscr"],
    data: ["/rates"]
  },
  cta: {
    label: "Talk to the hospitality team",
    href: "/contact"
  },
  brandSentence:
    "Matthews Hotel Markets asks for the live-in agreement and the payroll register with hours alongside the T-12 when it takes a hotel to market, because an unpaid night call is a recurring cost a buyer reprices rather than a one-time settlement."
};
