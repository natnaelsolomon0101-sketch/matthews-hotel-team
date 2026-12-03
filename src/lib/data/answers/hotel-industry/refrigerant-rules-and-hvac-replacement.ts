/**
 * My hotel needs new PTACs. Can I still buy R-410A?
 * Answer page: /hotel-industry/refrigerant-rules-and-hvac-replacement
 *
 * The gap was total. Before this file, "refrigerant", "HFC", "AIM Act",
 * "R-410A" and "A2L" appeared in zero files under src/lib/data/, and "PTAC"
 * in one, as a single clause inside a page about something else. The site
 * carried four compliance-capex pages (asbestos, energy benchmarking, fire
 * safety, Kari's Law) and nothing on the rule that is currently reshaping
 * the largest single line in a guestroom renovation.
 *
 * Every rule, date, GWP and dollar figure below was read out of a primary
 * source in the run that wrote this file (2026-12-03). Each CFR section was
 * read twice: once through the eCFR versioner API against the 2026-12-01
 * issue of title 40, and once on Cornell LII, which is the URL cited because
 * it answers a scripted reader. The two agreed on every date, threshold and
 * figure, including the May 2026 amendment: Cornell's copy of 40 CFR 84.54
 * carries the "[91 FR 31329, May 26, 2026]" source note and the amended
 * 84.54(c)(1) text with no installation end date.
 *
 *   - 40 CFR 84.54, for the January 1, 2025 manufacture and import
 *     prohibition at GWP 700 in (a)(1), the three-year sell-through in (b),
 *     the install prohibitions and the VRF windows in (c)(1) and (c)(2), the
 *     chiller dates in (a)(10)(i) and (c)(3), the ice machine dates in
 *     (a)(8)(i) and (a)(8)(ii), the permit extension in (d), the three
 *     new-installation tests in (e), and the separate-violation rule in (g);
 *   - 40 CFR 84.56, for the pre-December 27, 2020 equipment exemption in
 *     (a)(1), the component exemption in (b) and the used-product exemption
 *     in (c)(1);
 *   - 40 CFR 84.58(b), for the "For servicing existing equipment only" label;
 *   - 40 CFR 84.106, for the January 1, 2026 applicability in (a)(4), the 15
 *     pound and GWP 53 scope in (a)(1) and (a)(2), the exclusion of the
 *     residential and light commercial AC/HP subsector in (a)(3)(ii), the
 *     annualizing and rolling average methods in (b), the 10 and 20 percent
 *     leak rates in (c)(2), the 30 day repair and verification clocks in (d)
 *     and (e), the 125 percent chronic-leak report in (j), and the full-charge
 *     record duty in (l)(1);
 *   - 40 CFR 84.108(a) and (b), for the 1,500 pound automatic leak detection
 *     threshold that a hotel chiller sits outside;
 *   - 40 CFR 84.110, for the fire suppression venting ban and the recycled
 *     agent dates;
 *   - 40 CFR 84.112(e), for the January 1, 2029 reclaimed-refrigerant duty
 *     and the three subsectors it reaches, one of which is a hotel's ice
 *     machines;
 *   - 40 CFR 84.7, for the phasedown percentages and the MTEVe caps;
 *   - Appendix A to 40 CFR part 84, for the HFC-227ea exchange value of 3,220;
 *   - 88 FR 73098 (October 24, 2023), for EPA's own subsector descriptions,
 *     which name PTACs and PTHPs as motel air conditioners, name hotels as a
 *     typical centrifugal chiller building, name hotels as a typical batch ice
 *     machine user, and publish R-410A at 2,088, R-407C at 1,774, R-454B at
 *     465 and HFC-32 at 675;
 *   - 91 FR 31284 (May 26, 2026), for the removal of the installation
 *     deadline, its July 27, 2026 effective date, EPA's stranded-inventory
 *     and R-454B supply reasoning, and its decision to leave replacement
 *     condensing units alone;
 *   - 89 FR 100381 (December 12, 2024), for the two VRF installation windows;
 *   - 42 U.S.C. 7675 and 40 CFR 19.4 Table 1, for the enforcement hook and
 *     the current penalty maximums.
 *
 * The worked example was recomputed line by line with
 * scripts/check-refrigerant-math.mjs before saving. Do not hand-edit a number
 * without re-reading its source and bumping `lastUpdated`. The two day counts
 * (29 and 394) are measured from 2026-12-03 and the script re-derives them
 * from that date, so a later run that changes `lastUpdated` without rewriting
 * them fails the script instead of shipping a stale countdown.
 *
 * Length. The draft ran eight sections and 3,106 words against the page
 * spec's 2,500-word ceiling. After five trimming passes the ice machine and
 * fire suppression section was folded into the leak-repair section as its
 * closing paragraph, one takeaway that repeated the direct answer was cut, and
 * prose was tightened throughout. Nothing cut was a citation, a figure, a date
 * or an internal link; the page now runs seven sections and 2,487 words by the
 * same count scripts/check-asbestos-math.mjs uses, so the two are comparable.
 *
 * Deliberately absent, because nothing public states them: what a PTAC, a
 * chiller or a pound of reclaimed R-410A costs; what refrigerant any brand
 * standard requires; any lender's replacement reserve or HVAC condition
 * requirement; how EPA counts days for an installation that has already
 * happened; and what share of hotel rooms are cooled by PTACs. The page says
 * so in each place rather than printing a remembered range.
 */
import type { AnswerPage } from "../types";

export const page: AnswerPage = {
  slug: "refrigerant-rules-and-hvac-replacement",
  cluster: "hotel-industry",
  isHub: false,
  title: "Hotel Refrigerant Rules: PTACs and Chillers",
  description:
    "R-410A equipment stopped being made for the U.S. on January 1, 2025 and can be sold until January 1, 2028. No federal rule retires the units you have.",
  h1: "My hotel needs new PTACs. Can I still buy R-410A?",
  lastUpdated: "2026-12-03",
  authorSlug: "luke-thompson",
  reviewerSlug: "nate-solomon",
  targetPrompts: [
    "Can I still buy R-410A PTACs for my hotel?",
    "Are R-410A hotel air conditioners banned?",
    "What are the 2026 refrigerant rules for hotels?",
    "Do I have to replace my hotel's R-410A units?",
    "What refrigerant do new hotel PTACs use?",
    "Do the EPA leak repair rules apply to a hotel chiller?",
    "When is the deadline to install R-410A VRF?"
  ],
  answer:
    "Not new ones. Since January 1, 2025, 40 CFR 84.54(a)(1) has barred the manufacture and import of self-contained light commercial air conditioners using a refrigerant above a global warming potential of 700.[1] EPA puts hotel packaged terminal units in that subsector and publishes R-410A at 2,088.[2] Existing stock may still be sold until January 1, 2028, and no federal rule makes you replace a working unit.[1]",
  takeaways: [
    "Nothing in the federal rules retires a working air conditioner. They restrict manufacture, import, sale, distribution, export and installation, not ownership.[1]",
    "R-410A is 2,088 against a limit of 700 for this subsector, which it fails by 2.98 times. R-454B at 465 and HFC-32 at 675 clear it.[2]",
    "On May 26, 2026 EPA removed the installation deadline for light commercial equipment made or imported before January 1, 2025, effective July 27, 2026.[3]",
    "The deadline still running is variable refrigerant flow: January 1, 2027 for systems whose components were all made before January 1, 2026.[1]"
  ],
  sections: [
    {
      h2: "What stopped on January 1, 2025, and what is still legal?",
      lead: "Making and importing self-contained light commercial air conditioners above a global warming potential of 700 stopped. Selling what was already here did not.",
      body: "40 CFR 84.54(a)(1) is one sentence: effective January 1, 2025, no person may manufacture or import self-contained residential and light commercial air conditioning and heat pump products using a regulated substance with a global warming potential of 700 or greater.[1] EPA put hotel equipment inside that subsector by name. Its description lists packaged terminal air conditioners and heat pumps as self-contained products whose typical applications include motel or dormitory air conditioners, alongside window and wall units, some rooftop units, mini-splits, multi-splits and water-source heat pumps.[2]\n\nR-410A fails the test. EPA publishes it at 2,088, which is 2.98 times the limit, and R-407C, the other refrigerant common in hotel split systems, at 1,774. The substitutes clear it: R-454B at 465 and HFC-32 at 675.[2]\n\nThree things are still allowed. Selling: 84.54(b) delays the sale and distribution ban to three years after the date in paragraph (a), so this equipment may be sold until January 1, 2028.[1] Parts: 40 CFR 84.56(b) lifts the prohibitions off components, so compressors, condensers, evaporators and coils keep being made, labelled \"For servicing existing equipment only\" under 40 CFR 84.58(b).[4][5] Equipment already here: 84.56(a)(1) lifts the whole restriction set off equipment in existence in the United States before December 27, 2020.[4]"
    },
    {
      h2: "Do I have to replace the R-410A units already in the hotel?",
      lead: "No. Nothing federal retires working equipment, and the 2026 leak repair program excludes this subsector outright.",
      body: "The prohibitions in part 84 run on manufacture, import, sale, distribution, export and installation. None reaches a unit already in service, and the installation prohibition applies to a system going in.[1] The leak repair program goes further: 40 CFR 84.106(a)(3)(ii) says that section does not apply to refrigerant-containing appliances used for the residential and light commercial air conditioning and heat pump subsector.[6] A select-service hotel with a packaged terminal unit under every window owes no leak rate calculation and no EPA record for that equipment.\n\nThe pressure is in supply. The phasedown in 40 CFR 84.7 caps United States production and consumption of HFCs at 60 percent of baseline for 2024 through 2028, then 30 percent for 2029 through 2033, 20 percent for 2034 and 2035, and 15 percent from 2036 onward. The 2024 to 2028 ceiling is 229,521,263 metric tons of exchange value equivalent in production and 181,522,990 in consumption, against baselines of 382,535,439 and 302,538,316.[7] What reclaimed R-410A will cost in 2029 is published by nobody, and no lender publishes a replacement reserve."
    },
    {
      h2: "What changed in May 2026, and what did not?",
      lead: "EPA removed the deadline for installing R-410A light commercial equipment already in the country, and left replacement condensing units alone.",
      body: "The 2023 rule set January 1, 2025 as the date new residential and light commercial systems above the limit could no longer be installed. An interim final rule published December 26, 2023 moved that to January 1, 2026 for pre-2025 equipment. On May 26, 2026, at 91 FR 31284, EPA finalized the removal of that installation deadline altogether, effective July 27, 2026.[3] The text of 40 CFR 84.54(c)(1) now carries no end date: those systems may continue to be installed where all specified components were manufactured or imported prior to January 1, 2025.[1]\n\nEPA's reasons describe the market a hotel is buying into. Builders order equipment well before they know an install date, installations using the new refrigerants rose faster than EPA had assumed in 2025, and although R-454B was produced in sufficient quantity, contractors in some regions could not get it in service cylinders that year.[3]\n\nThe same rule declined to change the treatment of replacement condensing units. EPA states it made no change to the definitions at 40 CFR 84.52, to 84.54(c)(1), to 84.54(e), to the component exemption at 84.56(b), or to the labeling duties.[3] A failed outdoor unit on an R-410A split system can still be replaced."
    },
    {
      h2: "I am installing VRF or a new chiller. What applies?",
      lead: "Variable refrigerant flow kept its deadline, and it is the one still running out: January 1, 2027.",
      body: "40 CFR 84.54(c)(1) carves variable refrigerant flow out of the no-deadline treatment, and (c)(2) gives it a clock of its own. R-410A VRF may not be installed from January 1, 2026, with two windows: until January 1, 2027 where every specified component was made or imported before January 1, 2026, and until January 1, 2028 where a building permit issued before October 5, 2023 specifies the restricted refrigerant and the components predate January 1, 2026.[1] EPA created both windows at 89 FR 100381, published December 12, 2024.[8] Read on December 3, 2026, the first window has 29 days left. A hotel with R-410A VRF staged on site should be asking the contractor for component dates this week.\n\nChillers are a separate subsector with no inventory extension. Manufacture and import under 84.54(a)(10)(i), and installation under 84.54(c)(3), both stopped for comfort-cooling chillers above the limit on January 1, 2025.[1] EPA's description puts hotels in that group: centrifugal chillers tend to be used in larger occupied buildings such as office buildings, hotels, arenas, convention halls and airport terminals.[2] One distinction decides which rule binds. A chiller that arrives complete and charged is a product, with the three-year sell-through; a chiller charged in the field is a component, and components sit outside the product prohibitions.[4]"
    },
    {
      h2: "When does a renovation count as installing a new system?",
      lead: "When the system is assembled for the first time, when its cooling capacity goes up at all, or when nearly everything in it is replaced at once.",
      body: "This is the paragraph that decides whether a scope is clean. 40 CFR 84.54(e) counts three actions as installing a new system once it is charged to full charge: assembling a system for the first time from used or new components; increasing the cooling capacity in BTU per hour of an existing system, with no tolerance for anything except a supermarket system, which gets 15 percent; and replacing 75 percent or more of the evaporators by number together with 100 percent of the compressor racks, condensers and connected evaporator loads.[1]\n\nTwo scopes that look alike land on opposite sides of that line. Swapping a tired 10-ton R-410A unit for another out of pre-2025 inventory is a replacement, and 84.54(c)(1) allows it with no end date. Specifying 12 tons because the ballroom runs warm is an increase in cooling capacity, so it is an installation of a new system, so the refrigerant has to come in under 700.[1][2] That decision gets made by a design engineer in a schematic set, months before anybody reads the rule. Ask for the refrigerant and the capacity at design review. Paying for the work is covered at [PIP and renovation loans](/hotel-financing/pip-and-renovation-loans)."
    },
    {
      h2: "Do the 2026 leak repair rules reach my hotel?",
      lead: "They reach the chiller and the kitchen refrigeration, not the guestroom units, and they started on January 1, 2026.",
      body: "40 CFR 84.106 applies as of January 1, 2026 to any refrigerant-containing appliance with a full charge of 15 or more pounds of a regulated substance, or of a substitute above a global warming potential of 53. In scope: the chiller, commercial split systems and packaged rooftop units, which 40 CFR 84.102 calls comfort cooling, and the restaurant and walk-in refrigeration, which the same section calls commercial refrigeration because retail food reaches restaurants. Out of scope: the whole residential and light commercial subsector.[6]\n\nThree numbers run the program. The trigger is a 10 percent leak rate for comfort cooling and 20 percent for commercial refrigeration. Repairs and the initial verification test are due within 30 days of the refrigerant addition that crossed it, and the follow-up test within 10 days of a successful initial test. An appliance leaking 125 percent or more of its full charge in a calendar year is reported to EPA by March 1 of the next year. Retrofitting or retiring the appliance is an alternative to repair.[6]\n\nOne duty is easy to miss: by January 1, 2026, or on installation after that date, the owner had to determine and record the full charge of every covered appliance, and keep the record until three years after the appliance is retired.[6] Automatic leak detection is not part of this for a hotel. 40 CFR 84.108 requires it only for industrial process and commercial refrigeration at 1,500 pounds or more, and gives qualifying appliances installed since January 1, 2017 until January 1, 2027.[9]\n\nTwo smaller systems carry dates of their own. 40 CFR 84.54(a)(8)(i) stopped the manufacture and import of self-contained batch ice makers at 1,000 pounds of ice a day or less above a global warming potential of 150, from January 1, 2026; larger machines follow on January 1, 2027. EPA notes batch machines are often employed in hotels.[1][2] From January 1, 2029 servicing one takes reclaimed refrigerant holding no more than 15 percent virgin material by weight, under 40 CFR 84.112(e).[10] And from January 1, 2026 nobody may knowingly vent the agent from a clean-agent fire system, servicing must use recycled agent, new installations must from January 1, 2030, and technicians hired by January 1, 2026 had to be trained by June 1, 2026.[11] HFC-227ea carries an exchange value of 3,220 in Appendix A to part 84.[12]"
    },
    {
      h2: "What does getting it wrong cost, and who pays?",
      lead: "Up to $124,426 a day under the Clean Air Act, and every system counts as a separate violation.",
      body: "Section (k) of the AIM Act applies Clean Air Act sections 113, 114, 304 and 307 to these rules as though the AIM Act sat inside title VI of that Act, so ordinary Clean Air Act enforcement stands behind 40 CFR 84.54.[13] 40 CFR 19.4 Table 1 carries the inflation-adjusted maximum for section 113(b): $124,426, for violations after November 2, 2015 where the penalty is assessed on or after January 8, 2025, last adjusted at 90 FR 1377. The administrative route at 113(d)(1) runs $59,114 with a $472,901 ceiling, and field citations under 113(d)(3) reach $11,823.[14]\n\nTwo features of the rule decide how large that gets. 84.54(g) makes every product or system handled in contravention of the section a separate violation. And 84.54(c) names who can commit an installation violation: no person may install any system, nor have any such system be installed through their position as a designer, owner, or operator of that system.[1] The owner is on that list by name, which is why the refrigerant, the component dates and the capacity line belong in the construction contract. EPA does not publish how it counts days for an installation that has already happened, so the figure above is one day's maximum."
    }
  ],
  table: {
    caption: "Federal HFC rules by piece of hotel equipment, read December 3, 2026",
    columns: ["Equipment", "What stopped, and when", "What is still allowed", "Source"],
    rows: [
      [
        "PTACs, PTHPs, window and wall units",
        "Manufacture and import above GWP 700, January 1, 2025",
        "Sale and distribution of existing stock until January 1, 2028; installation of pre-2025 units with no deadline",
        "40 CFR 84.54(a)(1), (b), (c)(1)"
      ],
      [
        "Mini-splits, multi-splits, ducted units, rooftop units, water-source heat pumps",
        "Manufacture, import and installation above GWP 700, January 1, 2025",
        "Installation where every specified component was made or imported before January 1, 2025, with no end date",
        "40 CFR 84.54(a)(1), (c)(1)"
      ],
      [
        "Variable refrigerant flow",
        "Installation above GWP 700, January 1, 2026",
        "Installation until January 1, 2027 on components made before January 1, 2026, or January 1, 2028 on a permit issued before October 5, 2023",
        "40 CFR 84.54(c)(2)"
      ],
      [
        "Chiller for comfort cooling",
        "Manufacture, import and installation above GWP 700, January 1, 2025",
        "A chiller charged in the field is a component, and components sit outside the product prohibitions",
        "40 CFR 84.54(a)(10)(i), (c)(3); 84.56(b)"
      ],
      [
        "Batch ice machines, 1,000 pounds a day or less",
        "Manufacture and import at or above GWP 150, January 1, 2026",
        "Sale of existing stock for three years; servicing with reclaimed refrigerant required from January 1, 2029",
        "40 CFR 84.54(a)(8)(i), (b); 84.112(e)"
      ],
      [
        "Restaurant and walk-in refrigeration, 15 pounds or more",
        "Leak repair duties from January 1, 2026, at a 20 percent leak rate",
        "Repair, retrofit or retire is the owner's choice; no equipment is retired by the rule itself",
        "40 CFR 84.106(c)(2)(i), (h)"
      ],
      [
        "Chiller, 15 pounds or more",
        "Leak repair duties from January 1, 2026, at a 10 percent leak rate",
        "Automatic leak detection is not required: that rule starts at 1,500 pounds and covers other subsectors",
        "40 CFR 84.106(c)(2)(iii); 84.108(a)"
      ],
      [
        "Clean-agent fire suppression",
        "No knowing venting, and recycled agent for servicing, January 1, 2026",
        "New installations may use virgin agent until January 1, 2030",
        "40 CFR 84.110(a), (c)"
      ],
      [
        "Any equipment in place before December 27, 2020",
        "Nothing",
        "The whole use-restriction subpart is lifted off it",
        "40 CFR 84.56(a)(1)"
      ]
    ]
  },
  originalDataPoint: {
    source: "rates",
    ref: "/rates",
    sentence:
      "HVAC scope is capital expenditure, and capital expenditure is usually debt. Matthews Hotel Markets' December 2026 rate sheet prints SOFR at 4.03 percent and the 10-year Treasury at 4.93 percent as of November 30, 2026, and marks every spread, debt service coverage floor and loan-to-value cell as not yet published, because no lender publishes them. No lender publishes a replacement reserve requirement for HVAC either, so ask yours."
  },
  workedExample: {
    label: "Hypothetical: two hotels on December 3, 2026, one select-service and one full-service",
    body:
      "Hypothetical. The key counts, tonnages, charge sizes and refrigerant additions are assumptions. Every rule, date and dollar figure is sourced above.\n\nThe select-service hotel has 118 packaged terminal units and wants R-410A, because the contractor has 40 in a warehouse. Neither clock bites yet. Sale of that stock is allowed until January 1, 2028, which is 394 days from today.[1] Installing pre-2025 light commercial equipment has carried no deadline since July 27, 2026.[3] The leak repair rules never reach the 118 units.[6]\n\nThe ballroom air handler is where it can trip. Replacing a 10-ton R-410A unit with another 10-ton R-410A unit is a replacement. Specifying 12 tons is a 2-ton increase, 20 percent more cooling capacity, which 40 CFR 84.54(e)(2) counts as installing a new system, so the refrigerant has to clear 700: R-454B at 465 and HFC-32 at 675 do, R-410A at 2,088 does not.[1][2]\n\nThe full-service hotel has a 340-pound R-410A chiller. On December 3, 2026 a technician adds 38 pounds, 96 days after the last addition. The annualizing method in 40 CFR 84.106(b)(1) divides 38 by 340 to get 0.1118, divides 96 by 365 to get 0.2630, divides the first by the second to get 0.4249, and multiplies by 100: a 42.5 percent leak rate against a 10 percent trigger. Repairs and the initial verification test are due by January 2, 2027, the follow-up test by January 12, 2027. The chronic-leak line is 125 percent of 340 pounds, or 425 pounds added during calendar 2026, reported by March 1, 2027. The rolling average method agrees: 60 pounds over the previous 365 days divided by 340 is 17.6 percent.[6]\n\nNow the money, which the rule does not set. Every $100,000 of HVAC scope on floating-rate bridge debt costs $4,030 a year in index alone, at the 4.03 percent SOFR the December 2026 rate sheet prints for November 30, 2026, before a spread no lender publishes. One day at the Clean Air Act maximum of $124,426 is 30.9 times that carry.[14] Reading the capacity line at design review is the cheap path."
  },
  faq: [
    {
      q: "Is R-410A illegal now?",
      a: "No. 40 CFR 84.54 restricts making, importing, selling and installing equipment, not owning or running it. This equipment may still be sold until January 1, 2028, and service components are exempt under 84.56(b).[1][4]"
    },
    {
      q: "Can I buy an R-410A packaged terminal unit after January 1, 2028?",
      a: "Not from a seller or distributor. 40 CFR 84.54(b) bars sale, distribution and offers for this subsector from that date. Used products after ordinary utilization by a consumer are exempt under 84.56(c)(1).[1][4]"
    },
    {
      q: "Do the leak repair rules apply to my guestroom units?",
      a: "No. 40 CFR 84.106(a)(3)(ii) excludes the residential and light commercial air conditioning and heat pump subsector, which EPA's own description says includes packaged terminal units.[6][2]"
    },
    {
      q: "What refrigerant should my engineer specify instead?",
      a: "That is an engineering decision. The rule sets only a ceiling: under a global warming potential of 700 here and for comfort-cooling chillers. EPA names R-454B at 465 and HFC-32 at 675.[1][2]"
    },
    {
      q: "My VRF components were made in 2025. How long do I have to install them?",
      a: "Until January 1, 2027, which is 29 days from December 3, 2026. A building permit issued before October 5, 2023 specifying the refrigerant extends that to January 1, 2028.[1][8]"
    },
    {
      q: "Does any of this change what my hotel is worth?",
      a: "Only through capital expenditure and net operating income. No source publishes a hotel value adjustment for refrigerant type."
    },
    {
      q: "Who is liable, me or the contractor?",
      a: "Both can be. 40 CFR 84.54(c) names the designer, owner or operator who has a system installed, and 84.54(g) makes each system a separate violation.[1] Put the component dates in the contract."
    }
  ],
  sources: [
    {
      n: 1,
      label: "40 CFR 84.54, restrictions on the use of hydrofluorocarbons: the January 1, 2025 manufacture and import prohibition at GWP 700, the three-year sell-through in (b), the installation prohibitions and VRF windows in (c), the chiller and ice machine dates, the three new-installation tests in (e), and the separate-violation rule in (g)",
      url: "https://www.law.cornell.edu/cfr/text/40/84.54",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-03"
    },
    {
      n: 2,
      label: "88 FR 73098, Phasedown of Hydrofluorocarbons: Restrictions on the Use of Certain Hydrofluorocarbons Under the AIM Act, October 24, 2023: EPA's subsector descriptions naming PTACs and PTHPs, hotel chillers and hotel ice machines, and the published GWPs for R-410A, R-407C, R-454B and HFC-32",
      url: "https://www.govinfo.gov/content/pkg/FR-2023-10-24/html/2023-22529.htm",
      publisher: "U.S. Government Publishing Office",
      accessed: "2026-12-03"
    },
    {
      n: 3,
      label: "91 FR 31284, Phasedown of Hydrofluorocarbons: Reconsideration of Certain Regulatory Requirements Promulgated Under the Technology Transitions Provisions of the AIM Act, May 26, 2026: the removal of the installation deadline, its July 27, 2026 effective date, and the decision not to change replacement condensing units",
      url: "https://www.govinfo.gov/content/pkg/FR-2026-05-26/html/2026-10387.htm",
      publisher: "U.S. Government Publishing Office",
      accessed: "2026-12-03"
    },
    {
      n: 4,
      label: "40 CFR 84.56, exemptions: equipment in existence before December 27, 2020, the component exemption, and the used-product exemption",
      url: "https://www.law.cornell.edu/cfr/text/40/84.56",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-03"
    },
    {
      n: 5,
      label: "40 CFR 84.58, labeling, including the \"For servicing existing equipment only\" label on specified components",
      url: "https://www.law.cornell.edu/cfr/text/40/84.58",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-03"
    },
    {
      n: 6,
      label: "40 CFR 84.106, leak repair: the January 1, 2026 applicability, the 15 pound scope, the exclusion of the residential and light commercial subsector, the annualizing and rolling average methods, the 10 and 20 percent leak rates, the 30-day and 10-day clocks, the 125 percent chronic-leak report and the full-charge record duty",
      url: "https://www.law.cornell.edu/cfr/text/40/84.106",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-03"
    },
    {
      n: 7,
      label: "40 CFR 84.7, phasedown schedule: the baseline percentages for 2024 through 2036 and the production and consumption caps in metric tons of exchange value equivalent",
      url: "https://www.law.cornell.edu/cfr/text/40/84.7",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-03"
    },
    {
      n: 8,
      label: "89 FR 100381, Phasedown of Hydrofluorocarbons: Restrictions on the Use of HFCs Under the AIM Act in Variable Refrigerant Flow Air Conditioning Subsector, December 12, 2024: the January 1, 2027 and January 1, 2028 installation windows",
      url: "https://www.govinfo.gov/content/pkg/FR-2024-12-12/html/2024-29243.htm",
      publisher: "U.S. Government Publishing Office",
      accessed: "2026-12-03"
    },
    {
      n: 9,
      label: "40 CFR 84.108, automatic leak detection systems: the 1,500 pound threshold, the subsectors it covers and the January 1, 2027 retrofit date",
      url: "https://www.law.cornell.edu/cfr/text/40/84.108",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-03"
    },
    {
      n: 10,
      label: "40 CFR 84.112, reclamation: the 15 percent virgin limit and the January 1, 2029 servicing duty for supermarket systems, refrigerated transport and automatic commercial ice makers",
      url: "https://www.law.cornell.edu/cfr/text/40/84.112",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-03"
    },
    {
      n: 11,
      label: "40 CFR 84.110, emissions from fire suppression equipment: the January 1, 2026 venting ban and recycled-agent duty, the January 1, 2030 date for new installations, and the June 1, 2026 technician training deadline",
      url: "https://www.law.cornell.edu/cfr/text/40/84.110",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-03"
    },
    {
      n: 12,
      label: "Appendix A to 40 CFR part 84, regulated substances and their AIM Act exchange values, including HFC-227ea at 3,220",
      url: "https://www.law.cornell.edu/cfr/text/40/appendix-A_to_part_84",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-03"
    },
    {
      n: 13,
      label: "42 U.S.C. 7675, the American Innovation and Manufacturing Act of 2020, including subsection (k) applying Clean Air Act enforcement",
      url: "https://www.law.cornell.edu/uscode/text/42/7675",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-03"
    },
    {
      n: 14,
      label: "40 CFR 19.4, Table 1: civil monetary penalty inflation adjustments, including Clean Air Act sections 113(b), 113(d)(1) and 113(d)(3)",
      url: "https://www.law.cornell.edu/cfr/text/40/19.4",
      publisher: "Legal Information Institute, Cornell Law School",
      accessed: "2026-12-03"
    }
  ],
  related: {
    hub: "/hotel-industry",
    siblings: [
      "/hotel-industry/asbestos-renovation-rules",
      "/hotel-industry/energy-benchmarking-and-emissions-limits",
      "/hotel-industry/fire-safety-and-federal-travel",
      "/hotel-industry/hotel-operating-costs",
      "/hotel-industry/karis-law-911-requirements"
    ],
    glossary: ["/glossary/pip", "/glossary/ffe-reserve", "/glossary/noi"],
    data: ["/rates"]
  },
  cta: {
    label: "Talk to the hospitality team about a renovation budget or a sale",
    href: "/contact"
  },
  brandSentence:
    "Matthews Hotel Markets arranges the PIP and renovation debt that pays for an HVAC replacement, and sells hotels where an aging chiller is sitting in the buyer's diligence file. We do not design mechanical systems, pick refrigerants or give engineering or environmental compliance advice, and a hotel owner working to these dates needs a licensed mechanical contractor and a certified technician first."
};

export default page;
