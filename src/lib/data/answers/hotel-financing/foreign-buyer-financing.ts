/**
 * I am not a U.S. citizen. Can I get a loan to buy a U.S. hotel?
 * Answer page: /hotel-financing/foreign-buyer-financing
 *
 * Picked on 2026-12-02 by a coverage scan of src/lib/data/ after the content
 * queue's sections A to H were found complete, SKIPPED or blocked: "OFAC",
 * "beneficial ownership" and "FinCEN" each appeared in zero files, and the one
 * page with "foreign" in its slug, /sell-a-hotel/selling-to-a-foreign-buyer,
 * covers CFIUS, state alien land laws and the brand, liquor and withholding
 * gates on the sale side. Nothing in 49 financing pages answered whether the
 * buyer can borrow.
 *
 * Every figure here was read out of a primary source in the run that wrote
 * this file (2026-12-02):
 *   - SOP 50 10 8.1, effective October 1, 2026, downloaded as the .docx that
 *     SBA's own SOP 50 10 document page links today and converted with
 *     pandoc. Section A, Ch. 1, Para. F, Citizenship And Residency
 *     Requirements, p. 28: the 100% U.S. Citizen or U.S. National test, the
 *     Principal Residence test, the U.S.-formed entity-owner test, the SBA
 *     Loan System certification, the divestiture cure, the six-month
 *     lookback, the limited and supplemental guaranty exception, the
 *     tax-return sweep, the servicing-substitution rule and the three-item
 *     Eligible Persons list. Para. I, Customer Identification Programs, and
 *     Para. J, OFAC Sanctions List, both p. 39. Appendix 3, Definitions,
 *     p. 297: the Ineligible Person list, including Lawful Permanent
 *     Residents, citizens of the People's Republic of China or Hong Kong,
 *     entities created outside the United States, and anyone on an OFAC list.
 *     Section C, Ch. 1, Para. B, p. 221: the Third Party Loan must total at
 *     least 50% of Project costs for a limited or single purpose asset.
 *     Section C, Ch. 1, Para. D, p. 241: the 15% contribution with the
 *     debenture at no more than 35%, the 20% new-business contribution with
 *     the debenture at no more than 30%, the $5,000,000 maximum outstanding
 *     gross debenture, and the Limited or Special Purpose Property list,
 *     which carries "Hotels, motels, and other lodging facilities";
 *   - SOP 50 10 8, effective June 1, 2025, same source, for the paragraph
 *     this rule replaced: "Businesses Owned by Non-U.S. Citizens", which
 *     limited financing to U.S. citizens, U.S. Nationals "or who are Lawful
 *     Permanent Residents (LPRs)", plus the separate paragraph saying LPRs
 *     "may be owners and/or guarantors of the business". That edition's
 *     Ineligible Person list does not contain LPRs and contains no reference
 *     to the People's Republic of China;
 *   - SBA's SOP 50 10 document page for the version list and both effective
 *     dates;
 *   - 13 CFR 120.110 and 120.100 and 120.910 on Cornell LII;
 *   - 31 CFR 1020.220 and 1010.230 and 1031.320 on Cornell LII;
 *   - 31 CFR 1010.380 through the eCFR versioner API, the November 30, 2026
 *     issue of title 31, for the current reporting-company definition with
 *     (c)(1)(i) reserved;
 *   - 91 FR 52508, Beneficial Ownership Information Reporting Requirement
 *     Revision, final rule published and effective August 14, 2026, read as
 *     the govinfo HTML;
 *   - 26 U.S.C. 1445 and 7701 on Cornell LII;
 *   - content/sba/summary.json, the site's NAICS 721110 extract of SBA's 7(a)
 *     and 504 FOIA dataset as of June 30, 2026, published at
 *     /data/sba-hotel-lending;
 *   - the December 2026 edition of /rates.
 *
 * The worked example and every other figure were recomputed with
 * scripts/check-foreign-borrower-math.mjs before saving: 38 assertions
 * covering the three published shares of a 504 hotel project, the debenture
 * cap and the project size at which it binds, the 25-year debenture payment,
 * the six-month lookback clock, the FIRPTA base, and all nine totals taken
 * from the site's SBA extract.
 *
 * Deliberately absent: any LTV ceiling, DSCR floor, debt yield floor or
 * spread for a non-citizen borrower, any count of hotel loans declined on
 * citizenship, and any estimate of what share of U.S. hotels is foreign
 * owned. None of the three is published by anyone.
 *
 * Also deliberately absent: the E-2 treaty investor question. It was drafted
 * from 22 CFR 41.51(b) and cut in the third trimming pass, because a visa is
 * not financing and the page was over the brief's length ceiling. If it is
 * ever wanted it belongs on its own page, not here. The page runs about 2,930
 * words after three trimming passes from 3,930, one whole section and two FAQ
 * pairs shorter; the site's other evidence-heavy pages sit at 2,700 to 2,960
 * by the same count, and every paragraph left carries a citation or an
 * internal link.
 *
 * Two things to re-read before changing anything here. First, the restriction
 * is SOP policy, not regulation: no Federal Register document carries it, the
 * Federal Register API was searched for one, and 13 CFR 120.110(e) still says
 * in terms that a U.S. business owned by aliens may qualify. If a future
 * edition of the SOP moves the line again, this page changes and the
 * regulation will not. Second, the SBA test and the FIRPTA test sort a green
 * card holder in opposite directions, and that asymmetry is the point of the
 * last section. Do not "simplify" one of them into the other.
 */
import type { AnswerPage } from "../types";

export const page: AnswerPage = {
  slug: "foreign-buyer-financing",
  cluster: "hotel-financing",
  isHub: false,
  title: "Hotel Financing for Non-U.S. Citizens",
  description:
    "SBA is closed to non-citizens and, since October 1, 2026, to green card holders. What bank, CMBS and bridge lenders need, and what FinCEN requires.",
  h1: "I am not a U.S. citizen. Can I get a loan to buy a U.S. hotel?",
  lastUpdated: "2026-12-02",
  authorSlug: "luke-thompson",
  reviewerSlug: "nate-solomon",
  targetPrompts: [
    "Can a foreign national get a loan to buy a hotel in the US?",
    "Can a foreign buyer get an SBA loan for a hotel?",
    "Can a green card holder get an SBA 7(a) loan?",
    "Do I need to be a US citizen to buy a hotel?",
    "What hotel lenders work with foreign buyers?",
    "Can my offshore company buy a US hotel?",
    "Does FinCEN require reporting when a foreign company buys a hotel?",
    "What taxes does a foreign owner pay when selling a US hotel?"
  ],
  answer:
    "From a bank, life company, CMBS or bridge lender, yes. From the SBA, no. SBA's SOP 50 10 8.1, in force since October 1, 2026, limits 7(a) and 504 financing to applicants whose owners are 100 percent U.S. citizens or U.S. nationals residing in the United States, and it now lists green card holders as Ineligible Persons.[1]",
  takeaways: [
    "The restriction is in SBA\u2019s lending manual, not in the regulation. 13 CFR 120.110(e) still says a business in the U.S. owned by aliens may qualify. Lenders follow the SOP, because they certify to it in the SBA Loan System.[1][4]",
    "Green card holders lost eligibility on October 1, 2026. The prior edition said Lawful Permanent Residents may be owners and guarantors. Edition 8.1 lists them as Ineligible Persons.[1][2]",
    "Entity owners have to be U.S.-formed, so an offshore holding company above the borrower disqualifies the loan by itself.[1]",
    "Five of the seven lender channels on the December 2026 rate sheet stay open, and not one of the five publishes an LTV ceiling, a DSCR floor or a spread.[15]",
    "FinCEN reporting turns on where the buying entity was formed, not on who owns it. A U.S. LLC is not a reporting company. A foreign company registered in a state files within 30 calendar days.[9]"
  ],
  sections: [
    {
      h2: "Can I use an SBA 7(a) or 504 loan?",
      lead:
        "No. SBA financing is limited to applicants whose direct and indirect owners are 100 percent U.S. citizens or U.S. nationals living in the United States.[1]",
      body:
        "SOP 50 10 8.1, the lending manual in force since October 1, 2026, says it in one sentence: SBA financing is limited to business Applicants with 100% direct and/or indirect owners and SBA-required guarantors, all of whom must be U.S. Citizens or U.S. Nationals who have their Principal Residence in the United States, its territories, or possessions. The next sentence adds that all entity owners, direct or indirect, must be created, organized, or incorporated in the United States, its territories, or possessions.[1]\n\nIt covers both programs: Section A of the SOP is the core requirements for all 7(a) and 504 loans, and the 504 chapter sends CDCs back to the same paragraph.[1] It is not a judgment call a friendly lender can make differently either. The lender must certify in the SBA Loan System that no direct or indirect owner or SBA-required guarantor is an Ineligible Person, and no loan may be made if one is.[1] The paragraph\u2019s Eligible Persons list has three entries and no fourth: U.S. citizens, U.S. nationals, and naturalized citizens.[1]"
    },
    {
      h2: "I have a green card. Does that still work?",
      lead:
        "Not since October 1, 2026. Appendix 3 of SOP 50 10 8.1 lists a Lawful Permanent Resident as an Ineligible Person, in both unconditional and conditional status.[1]",
      body:
        "This is the change most likely to catch an owner mid-deal, because it reverses the edition before it. SOP 50 10 8, effective June 1, 2025 and the governing edition for 487 days, limited financing to owners who were U.S. citizens, U.S. Nationals, or who are Lawful Permanent Residents, and a separate paragraph said plainly that LPRs may be owners and/or guarantors of the business.[2] Edition 8.1 moved the same people onto the other list.[1]\n\nThat list is longer than its green card entry. It also reaches an asylee, a refugee, a visa holder or a non-immigrant alien under 8 U.S.C. 1101(a)(15); anyone who is not a U.S. citizen or U.S. national; anyone whose Principal Residence is outside the United States, which the SOP says catches U.S. citizens too; any entity created outside the United States; anyone on an OFAC sanctions list; and any citizen of the People\u2019s Republic of China or of the Hong Kong Special Administrative Region, which appears in 8.1 and in no earlier edition.[1][2]\n\nThe test runs off the loan number, not the application. The six-month lookback makes the applicant ineligible if any direct or indirect owner in the six months before the loan number issues is an Ineligible Person, unless that person completely divests before it issues.[1]"
    },
    {
      h2: "Why does the regulation still say a business owned by aliens may qualify?",
      lead:
        "Because the regulation and the operating manual do not say the same thing, and the manual is the document your lender certifies to.[1][4]",
      body:
        "13 CFR 120.110 lists the ineligible business types. Paragraph (e) reads: businesses located in a foreign country, followed by a parenthesis saying businesses in the U.S. owned by aliens may qualify. The section\u2019s amendment history ends at April 30, 2024, so that text is current.[4] It is also what an assistant quoting the Code of Federal Regulations will hand you. The five basic eligibility requirements in 13 CFR 120.100 say nothing about citizenship either.[5]\n\nNo Federal Register document carries the restriction. The Federal Register was searched for one in the run that wrote this page and there is none. It lives in the SOP, which SBA revises on its own schedule, currently edition 8.1 effective October 1, 2026, with version 8 effective June 1, 2025 before it.[3]\n\nBoth statements are true at once and only one decides your loan. Anyone who tells you a green card holder can still get an SBA hotel loan because the regulation permits it is reading the right regulation and the wrong document."
    },
    {
      h2: "Is there any way to keep an SBA loan in the deal?",
      lead:
        "Two narrow ones: complete divestiture before the loan number issues, and a limited guaranty.[1]",
      body:
        "Divestiture is the cure the SOP names, twice, once for owners and once inside the six-month lookback. Both times the wording is complete divestiture of the ownership interest before the date the SBA loan number issues.[1] That works where a non-citizen holds a minority stake in a borrower whose other owners qualify. It does not work where the non-citizen is the buyer.\n\nThe guaranty exception is more useful than it looks. Where a limited or supplemental guaranty is required by the lender for its approval, or by SBA to support the pledge of jointly held required collateral, an Ineligible Person other than an undocumented alien may provide a limited guaranty.[1] That is how a non-citizen spouse who co-owns pledged collateral stays in the file without owning any of the borrower.\n\nOne more line closes the back door: on a servicing request such as substituting an owner or an SBA-required guarantor, the new individual may not be an Ineligible Person.[1] An existing SBA hotel loan cannot be moved to a non-citizen buyer by substitution, which is worth knowing before anyone plans [an assumption of the seller\u2019s loan](/hotel-financing/loan-assumption)."
    },
    {
      h2: "Which lenders will actually lend to me?",
      lead:
        "Banks, credit unions, life companies, CMBS lenders and debt funds, and none of them publishes what it requires.[15]",
      body:
        "The December 2026 rate sheet carries seven hotel debt channels. Two are SBA, so five stay open.[15] What none of the five publishes is the number you want: no bank, credit union, life company, CMBS lender or debt fund publishes an LTV ceiling, a DSCR floor, a debt yield floor or a spread, for a citizen or for anyone else, and the rate sheet marks those cells not yet published rather than printing a range nobody stands behind.[15] There is no published citizenship haircut to quote, in either direction.\n\nWhat does change is the guarantor question. A CMBS loan is [non-recourse](/hotel-financing/non-recourse-loans), so it narrows to who signs the [carve-out guaranty](/glossary/non-recourse-carve-outs); a bank loan is recourse, and a lender that cannot underwrite a personal guaranty from an owner it cannot verify looks for a different guarantor or more equity.\n\nThe scale of what closes is the part worth stating plainly. SBA approved 5,298 loans to hotels and motels in fiscal years 2021 through 2025, $13,411,871,390 of gross approval, an average of $2,531,497 each and about 1,060 loans a year. Of those, 3,879 were 7(a) loans, 73.22 percent of the count, and the 1,419 504 loans carried another $5,737,744,457 of third party lender money alongside the debentures.[14] At this size SBA is not a niche channel. It is the channel, and the citizenship test removes all of it."
    },
    {
      h2: "What identity and ownership documents will a lender ask for?",
      lead:
        "A government-issued photo document for every non-U.S. person, an identification of every 25 percent owner, and an OFAC check.[7][8]",
      body:
        "Treasury\u2019s Customer Identification Program rule at 31 CFR 1020.220 makes a bank collect an identifying number before it opens an account. For a U.S. person that is a taxpayer identification number. For a non-U.S. person it is one or more of a taxpayer identification number, a passport number and country of issuance, an alien identification card number, or the number and country of issuance of any other government-issued document evidencing nationality or residence and bearing a photograph or similar safeguard.[7] A foreign business with no identification number at all has to supply alternative government-issued documentation that it exists.[7] SBA holds its own lenders to the same rule.[1]\n\nThe beneficial ownership rule at 31 CFR 1010.230 is the second pass. For a legal entity customer the bank identifies every individual who directly or indirectly owns 25 percent or more of the equity interests, plus one individual with significant responsibility to control or manage it. Where a trust holds 25 percent or more the beneficial owner is the trustee, and the rule\u2019s own note says up to four individuals may have to be identified and verified.[8] A layered offshore structure does not avoid this. It only makes the paperwork longer."
    },
    {
      h2: "Does my holding company have to report to FinCEN?",
      lead:
        "Only if the entity that holds the hotel was formed outside the United States and is registered to do business in a state.[9]",
      body:
        "Reporting now turns entirely on where the entity was formed. Since the interim rule of March 26, 2025, adopted as final on August 14, 2026, the definition of reporting company at 31 CFR 1010.380(c)(1) has had its domestic paragraph reserved and reaches only an entity formed under the law of a foreign country and registered to do business in a State or tribal jurisdiction by filing with a secretary of state or similar office.[9][10]\n\nSo it is a structuring choice, not a status. A Delaware or Texas LLC formed to buy the hotel is not a reporting company, whoever owns it. Registering an existing offshore company to do business in the state where the hotel sits makes that company one, with 30 calendar days to file from the earlier of actual notice of its registration or the state\u2019s first public notice of it.[9]\n\nWhat it then reports is narrower than it was. The August 2026 final rule relieves reporting companies of reporting the beneficial ownership information of U.S. person beneficial owners, and relieves those U.S. persons of providing it, so a foreign company whose only beneficial owners are U.S. persons still files but files with none in it.[10] FinCEN had about 13,000 such reports by the end of 2025 against a revised first-year estimate of 28,000, and expects about 1,800 new filers a year.[10]\n\nThe other FinCEN rule people ask about does not reach a hotel. The residential real estate transfer rule at 31 CFR 1031.320 covers non-financed transfers of residential real property, defined four ways and all of them housing: a structure designed principally for occupancy by one to four families, land on which the transferee intends to build one, such a unit inside a structure, or shares in a cooperative housing corporation.[11] A hotel is none of them, and a financed purchase would be outside the rule anyway."
    },
    {
      h2: "What will I owe when I sell?",
      lead:
        "If you are a foreign person when you sell, the buyer withholds 15 percent of the price, not 15 percent of the gain.[12]",
      body:
        "26 U.S.C. 1445(a) is short. On a disposition of a United States real property interest by a foreign person, the transferee must deduct and withhold a tax equal to 15 percent of the amount realized.[12] The base is the amount realized, so the withholding is sized off the sale price and takes no notice of basis. On a $14,500,000 sale of a hotel with a $12,000,000 basis that is $2,175,000 held against a $2,500,000 gain, 0.87 times the gain, until the return settles it. Exemptions and withholding certificates exist, and the mechanics are in [what gets held back from my sale price for taxes](/sell-a-hotel/tax-clearance-and-withholding).\n\nThen the asymmetry. Foreign person means any person other than a United States person, and a United States person includes a resident of the United States.[12] An alien individual is treated as a resident for a calendar year if they are a lawful permanent resident at any time during it.[13] The same green card that disqualifies an owner from an SBA loan under SOP 50 10 8.1 therefore keeps that owner outside FIRPTA withholding on the way out.[1][13] SBA and the Internal Revenue Code sort the same person into opposite boxes, and a plan built on one will be wrong about the other.\n\nWhether the purchase itself can be reviewed is a third question, answered from the seller\u2019s side in [selling a hotel to a foreign buyer](/sell-a-hotel/selling-to-a-foreign-buyer).\n\nThis page explains the rules so you can brief the people who apply them. It is not legal, tax, immigration or anti-money-laundering advice, and the team does not prepare FinCEN filings, tax returns or visa petitions."
    }
  ],
  table: {
    caption: "Hotel debt channels and the citizenship test, December 2026",
    columns: ["Channel", "Open to an owner who is not a U.S. citizen?", "What decides it", "What nobody publishes"],
    rows: [
      [
        "SBA 7(a)",
        "No",
        "100% U.S. citizen or U.S. national owners, U.S. principal residence, U.S.-formed entity owners",
        "Nothing. The test is written down in the SOP[1]"
      ],
      [
        "SBA 504",
        "No",
        "The same paragraph. Section C sends CDCs back to it",
        "Nothing. The test is written down in the SOP[1]"
      ],
      [
        "Bank or credit union",
        "Yes",
        "The lender's own credit policy, and who can sign a personal guaranty",
        "LTV ceiling, DSCR floor, spread[15]"
      ],
      [
        "Life company",
        "Yes",
        "The lender's own credit policy",
        "LTV ceiling, DSCR floor, spread[15]"
      ],
      [
        "CMBS",
        "Yes",
        "Who signs the non-recourse carve-out guaranty",
        "LTV ceiling, debt yield floor, spread[15]"
      ],
      [
        "Bridge or debt fund",
        "Yes",
        "The lender's own credit policy",
        "LTV ceiling, debt yield floor, spread[15]"
      ],
      [
        "Construction",
        "Yes",
        "The lender's own credit policy and the completion guaranty",
        "LTV ceiling, spread[15]"
      ]
    ]
  },
  originalDataPoint: {
    source: "rates",
    ref: "/rates",
    sentence:
      "Matthews Hotel Markets' December 2026 rate sheet carries seven hotel debt channels, and the two SBA rows are the only two closed to an owner who is not a U.S. citizen: the 7(a) maximum allowable rate of 10.00% and the 25-year 504 debenture at 6.57%, priced November 5, 2026.[15] Our own extract of SBA's loan-level data, at /data/sba-hotel-lending, measures what the test removes: 5,298 SBA loans to hotels and motels approved in fiscal years 2021 through 2025, $13,411,871,390 of gross approval, an average of $2,531,497 each.[14]",
  },
  workedExample: {
    label: "Hypothetical: a green card holder under contract on a 92-key hotel",
    body:
      "Hypothetical, not a transaction. One individual, a Lawful Permanent Resident living in the United States, owns 100 percent of the buying company. The 504 project cost is $12,000,000 on a 92-key select-service hotel, which is $130,434.78 a key, and the lender expects the SBA loan number on April 15, 2027.\n\nWhat the published 504 structure would have given him. Hotels, motels and other lodging facilities are on SBA\u2019s Limited or Special Purpose Property list, so the borrower contributes at least 15 percent, the debenture finances no more than 35 percent, and at least 50 percent comes from banks or other financial institutions.[1] On $12,000,000 that is a third party first mortgage of $6,000,000, a debenture of $4,200,000 and his own $1,800,000, adding back to $12,000,000 exactly.[1][6] The debenture sits $800,000 inside the $5,000,000 maximum outstanding gross debenture, which would not have bound until a project cost of $14,285,714.29.[1] At the 25-year debenture rate of 6.57 percent priced November 5, 2026, $4,200,000 amortizes at $28,542.68 a month and $342,512.22 a year, $8,562,805 over the 300 payments, of which $4,362,805 is interest.[15]\n\nWhat happens instead. SOP 50 10 8 governed from June 1, 2025 for 487 days and allowed him to be an owner and a guarantor.[2] Edition 8.1 took effect October 1, 2026 and lists an LPR as an Ineligible Person, so no 7(a) or 504 loan may be made to his company.[1] On an April 15, 2027 loan number the lookback window opens October 15, 2026, 14 days after 8.1 took effect and 182 days before the number issues, so the new rule governs the whole window. The only cure is complete divestiture before the loan number issues, and he is the buyer.[1]\n\nWhat can and cannot be counted. Countable: the $4,200,000 debenture at 6.57 percent, the 25-year fully amortizing term, and a 15 percent equity floor that is the only published equity floor in the hotel debt market. Not countable: the conventional alternative, because none of the five open channels publishes an LTV ceiling, a DSCR floor or a spread.[15] Anyone who tells him his equity moves from 15 percent to a specific higher number is guessing. Had he been a new business the floor would have been 20 percent and the debenture 30 percent, $2,400,000 and $3,600,000 on the same cost.[1][6]"
  },
  faq: [
    {
      q: "Can a foreign national get an SBA loan for a hotel?",
      a: "No. SOP 50 10 8.1 limits SBA financing to applicants whose direct and indirect owners and required guarantors are 100 percent U.S. citizens or U.S. nationals with their principal residence in the United States.[1]"
    },
    {
      q: "Can a green card holder get an SBA hotel loan?",
      a: "Not since October 1, 2026. Appendix 3 of SOP 50 10 8.1 lists a Lawful Permanent Resident as an Ineligible Person. The prior edition, effective June 1, 2025, said LPRs may be owners and guarantors.[1][2]"
    },
    {
      q: "Doesn\u2019t 13 CFR say a U.S. business owned by aliens may qualify?",
      a: "It does, at 120.110(e), last amended April 30, 2024. The restriction sits in SBA\u2019s SOP instead, which the lender certifies to in the SBA Loan System. Both are current and only the SOP decides the loan.[1][4]"
    },
    {
      q: "Which hotel lenders will lend to a non-citizen?",
      a: "Banks, credit unions, life companies, CMBS lenders and debt funds all can. None of them publishes an LTV ceiling, a DSCR floor or a spread, so there is no published citizenship haircut to quote.[15]"
    },
    {
      q: "Does my hotel purchase get reported to FinCEN?",
      a: "Only if the buying entity was formed outside the United States and registers to do business in a state. It then files beneficial ownership information within 30 calendar days of registration.[9]"
    },
    {
      q: "Will FIRPTA withholding apply when I sell?",
      a: "Only if you are a foreign person then. Section 1445 takes 15 percent of the amount realized, not of the gain. A lawful permanent resident is a U.S. resident for tax and sits outside it.[12][13]"
    }
  ],
  sources: [
    {
      n: 1,
      label:
        "SOP 50 10 8.1, Lender and Development Company Loan Programs, effective October 1, 2026. Section A, Ch. 1, Para. F, Citizenship And Residency Requirements, p. 28: the 100% U.S. Citizen or U.S. National test, the Principal Residence test, the requirement that all entity owners be created, organized or incorporated in the United States, the SBA Loan System certification, the divestiture cure, the six-month lookback, the limited and supplemental guaranty exception, the tax-return sweep, the servicing-substitution rule, and the three-entry Eligible Persons list. Para. I, Customer Identification Programs, and Para. J, OFAC Sanctions List, p. 39. Appendix 3, Definitions, p. 297: the Ineligible Person list, including Lawful Permanent Residents in unconditional and conditional status, visa holders and non-immigrant aliens under 8 U.S.C. 1101(a)(15), individuals whose Principal Residence is outside the United States, entities created outside the United States, citizens of the People's Republic of China or the Hong Kong Special Administrative Region, and anyone on an OFAC sanctions list. Section C, Ch. 1, Para. B, p. 221: the Third Party Loan must total at least 50% of Project costs for a limited or single purpose asset. Section C, Ch. 1, Para. D, p. 241: the 15% contribution with the debenture at no more than 35%, the 20% new-business contribution with the debenture at no more than 30%, the $5,000,000 maximum outstanding gross debenture, and the Limited or Special Purpose Property list carrying hotels, motels and other lodging facilities",
      url: "https://legacy.sba.gov/sites/default/files/2026-10/SOP%2050%2010%208.1%20Technical%20Policy%20Updates%20effective%20%2010.1.2026.docx",
      publisher: "U.S. Small Business Administration",
      accessed: "2026-12-02"
    },
    {
      n: 2,
      label:
        "SOP 50 10 8, effective June 1, 2025, the edition this rule replaced. Section A, Ch. 1, Businesses Owned by Non-U.S. Citizens: SBA financing limited to 100% owners who are U.S. citizens, U.S. Nationals, or who are Lawful Permanent Residents, plus the separate paragraph that LPRs may be owners and/or guarantors of the business. That edition's Ineligible Person list names foreign nationals, asylees, refugees, visa holders, non-immigrant aliens under 8 U.S.C. 1101(a)(15), DACA recipients and undocumented aliens, and does not name Lawful Permanent Residents or citizens of the People's Republic of China",
      url: "https://legacy.sba.gov/sites/default/files/2025-05/SOP%2050%2010%208%20Technical%20Updates%20effective%206.1.2025.docx",
      publisher: "U.S. Small Business Administration",
      accessed: "2026-12-02"
    },
    {
      n: 3,
      label:
        "SOP 50 10, Lender and Development Company Loan Programs, SBA's document page and version list: Version 8.1 with Technical Updates effective October 1, 2026, Version 8 effective June 1, 2025, Version 7.1 effective November 15, 2023",
      url: "https://www.sba.gov/document/sop-50-10-lender-development-company-loan-programs",
      publisher: "U.S. Small Business Administration",
      accessed: "2026-12-02"
    },
    {
      n: 4,
      label:
        "13 CFR 120.110, What businesses are ineligible for SBA business loans? Paragraph (e): businesses located in a foreign country, with the parenthesis that businesses in the U.S. owned by aliens may qualify. Amendment history ending at 89 FR 34101, April 30, 2024",
      url: "https://www.law.cornell.edu/cfr/text/13/120.110",
      publisher: "Code of Federal Regulations, via Legal Information Institute",
      accessed: "2026-12-02"
    },
    {
      n: 5,
      label:
        "13 CFR 120.100, What are the basic eligibility requirements for all applicants for SBA business loans? The five requirements, none of which is citizenship: operating business, organized for profit, located in the United States, small under part 121, and able to demonstrate a need for the desired credit",
      url: "https://www.law.cornell.edu/cfr/text/13/120.100",
      publisher: "Code of Federal Regulations, via Legal Information Institute",
      accessed: "2026-12-02"
    },
    {
      n: 6,
      label:
        "13 CFR 120.910, Borrower contributions. Paragraph (a)(2), at least 15 percent where the Project involves the acquisition, construction, conversion or expansion of a limited or single purpose building or structure, and (a)(3), at least 20 percent where the borrower has also operated for two years or less",
      url: "https://www.law.cornell.edu/cfr/text/13/120.910",
      publisher: "Code of Federal Regulations, via Legal Information Institute",
      accessed: "2026-12-02"
    },
    {
      n: 7,
      label:
        "31 CFR 1020.220, Customer identification program requirements for banks. The identifying number a bank must collect: for a U.S. person a taxpayer identification number, and for a non-U.S. person one or more of a taxpayer identification number, passport number and country of issuance, alien identification card number, or number and country of issuance of any other government-issued document evidencing nationality or residence and bearing a photograph or similar safeguard, plus the note requiring alternative government-issued documentation for a foreign business with no identification number",
      url: "https://www.law.cornell.edu/cfr/text/31/1020.220",
      publisher: "Code of Federal Regulations, via Legal Information Institute",
      accessed: "2026-12-02"
    },
    {
      n: 8,
      label:
        "31 CFR 1010.230, Beneficial ownership requirements for legal entity customers. The 25 percent equity threshold, the control prong, the rule that a trust holding 25 percent or more is represented by its trustee, and the note that up to four individuals may need to be identified and verified",
      url: "https://www.law.cornell.edu/cfr/text/31/1010.230",
      publisher: "Code of Federal Regulations, via Legal Information Institute",
      accessed: "2026-12-02"
    },
    {
      n: 9,
      label:
        "31 CFR 1010.380, Reports of beneficial ownership information, as in force on the November 30, 2026 issue of title 31. Paragraph (c)(1)(i) reserved and (c)(1)(ii) reaching only an entity formed under the law of a foreign country and registered to do business in a State or tribal jurisdiction, and paragraph (a)(1)(i)'s 30 calendar days from the earlier of actual notice of registration or the secretary of state's first public notice",
      url: "https://www.ecfr.gov/api/versioner/v1/full/2026-11-30/title-31.xml?part=1010&section=1010.380",
      publisher: "Code of Federal Regulations, via the eCFR versioner API, November 30, 2026 issue of title 31",
      accessed: "2026-12-02"
    },
    {
      n: 10,
      label:
        "Beneficial Ownership Information Reporting Requirement Revision, final rule, 91 FR 52508 (August 14, 2026), effective August 14, 2026: adoption of the March 26, 2025 interim final rule, the exemption of U.S. person beneficial owners and U.S. person company applicants from reporting and from providing information, the FinCEN identifier update exemption, the April 25, 2025 and 30-day deadlines for foreign reporting companies, and the population estimates of about 13,000 reports received by the end of 2025, a revised first-year estimate of 28,000, and about 1,800 new foreign reporting companies a year",
      url: "https://www.govinfo.gov/content/pkg/FR-2026-08-14/html/2026-16576.htm",
      publisher: "Financial Crimes Enforcement Network, in the Federal Register via govinfo",
      accessed: "2026-12-02"
    },
    {
      n: 11,
      label:
        "31 CFR 1031.320, Reports of non-financed residential real property transfers. The definition of reportable transfer as a non-financed transfer of an ownership interest in residential real property to a transferee entity or trust, and the four-part definition of residential real property: a structure designed principally for occupancy by one to four families, land on which the transferee intends to build one, a unit designed principally for occupancy by one to four families, and shares in a cooperative housing corporation",
      url: "https://www.law.cornell.edu/cfr/text/31/1031.320",
      publisher: "Code of Federal Regulations, via Legal Information Institute",
      accessed: "2026-12-02"
    },
    {
      n: 12,
      label:
        "26 U.S.C. 1445, Withholding of tax on dispositions of United States real property interests. Subsection (a), 15 percent of the amount realized on a disposition by a foreign person, and subsection (f)(3), foreign person means any person other than a United States person",
      url: "https://www.law.cornell.edu/uscode/text/26/1445",
      publisher: "United States Code, via Legal Information Institute",
      accessed: "2026-12-02"
    },
    {
      n: 13,
      label:
        "26 U.S.C. 7701, Definitions. Subsection (b)(1)(A)(i), an alien individual is treated as a resident of the United States for a calendar year if that individual is a lawful permanent resident at any time during the year, and subsection (b)(6)'s definition of lawful permanent resident",
      url: "https://www.law.cornell.edu/uscode/text/26/7701",
      publisher: "United States Code, via Legal Information Institute",
      accessed: "2026-12-02"
    },
    {
      n: 14,
      label:
        "SBA loans to hotels: who lends, how much, and where. Our extract of SBA's 7(a) and 504 FOIA dataset filtered to NAICS 721110, as of June 30, 2026. Fiscal years 2021 through 2025: 5,298 loans and $13,411,871,390 of gross approval across both programs, of which 3,879 loans and $10,019,970,100 were 7(a) and 1,419 loans and $3,391,901,290 were 504 debentures, with $5,737,744,457 of third party lender dollars alongside the 504s",
      url: "/data/sba-hotel-lending",
      publisher: "Matthews Hotel Markets",
      accessed: "2026-12-02"
    },
    {
      n: 15,
      label:
        "Matthews Hotel Markets December 2026 rate sheet: the seven lender channels, the SBA 7(a) maximum allowable rate of 10.00%, the 25-year SBA 504 debenture at 6.57% priced November 5, 2026, and the observed cells marked not yet published",
      url: "/rates",
      publisher: "Matthews Hotel Markets",
      accessed: "2026-12-02"
    }
  ],
  related: {
    hub: "/hotel-financing",
    siblings: [
      "/hotel-financing/sba-7a-vs-504",
      "/hotel-financing/sba-size-standards",
      "/hotel-financing/hotel-lenders-by-type",
      "/hotel-financing/eb-5-financing",
      "/hotel-financing/loan-requirements",
      "/hotel-financing/non-recourse-loans",
      "/hotel-financing/loan-assumption",
      "/sell-a-hotel/selling-to-a-foreign-buyer",
      "/sell-a-hotel/tax-clearance-and-withholding"
    ],
    glossary: [
      "/glossary/sba-7a",
      "/glossary/sba-504",
      "/glossary/non-recourse-carve-outs"
    ],
    data: [
      "/rates",
      "/data/sba-hotel-lending"
    ]
  },
  cta: {
    label: "Ask which lenders will quote your deal",
    href: "/contact"
  },
  brandSentence:
    "Matthews Hotel Markets places hotel debt with banks, life companies, CMBS lenders and bridge funds as well as SBA lenders, so a buyer the SBA programs exclude sees the five channels that stay open rather than the one door that closed."
};

export default page;
