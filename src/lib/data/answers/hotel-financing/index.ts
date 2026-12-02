/** Barrel for the hotel-financing cluster. Hub first, then spokes in URL order. */
import { page as a_1031_exchange_hotels } from "./1031-exchange-hotels";
import { page as a_appraisal_requirements } from "./appraisal-requirements";
import { page as a_bank_cre_concentration_limits } from "./bank-cre-concentration-limits";
import { page as a_bank_failure } from "./bank-failure";
import { page as a_brand_conversion_financing } from "./brand-conversion-financing";
import { page as a_bridge_loans } from "./bridge-loans";
import { page as a_c_pace_financing } from "./c-pace-financing";
import { page as a_chapter_11_bankruptcy } from "./chapter-11-bankruptcy";
import { page as a_cmbs_loans } from "./cmbs-loans";
import { page as a_construction_loans } from "./construction-loans";
import { page as a_deduct_or_capitalize_a_renovation } from "./deduct-or-capitalize-a-renovation";
import { page as a_eb_5_financing } from "./eb-5-financing";
import { page as a_extended_stay_financing } from "./extended-stay-financing";
import { page as a_faq } from "./faq";
import { page as a_flood_insurance_requirements } from "./flood-insurance-requirements";
import { page as a_forgiven_debt_tax } from "./forgiven-debt-tax";
import { page as a_historic_tax_credits } from "./historic-tax-credits";
import { page as a_hotel_lenders_by_type } from "./hotel-lenders-by-type";
import { page as a_hotel_loan_rates } from "./hotel-loan-rates";
import { page as a_how_debt_placement_works } from "./how-debt-placement-works";
import { page as a_hub } from "./hub";
import { page as a_interest_deduction_limits } from "./interest-deduction-limits";
import { page as a_interest_only_loans } from "./interest-only-loans";
import { page as a_lenders_under_5_million } from "./lenders-under-5-million";
import { page as a_loan_assumption } from "./loan-assumption";
import { page as a_loan_maturities_2026_2027 } from "./loan-maturities-2026-2027";
import { page as a_loan_requirements } from "./loan-requirements";
import { page as a_loan_workouts } from "./loan-workouts";
import { page as a_new_markets_tax_credits } from "./new-markets-tax-credits";
import { page as a_non_recourse_loans } from "./non-recourse-loans";
import { page as a_prepayment_penalties } from "./prepayment-penalties";
import { page as a_public_incentives_and_tif } from "./public-incentives-and-tif";
import { page as a_opportunity_zones } from "./opportunity-zones";
import { page as a_pip_and_renovation_loans } from "./pip-and-renovation-loans";
import { page as a_refinance_or_sell } from "./refinance-or-sell";
import { page as a_refinance } from "./refinance";
import { page as a_sale_leaseback } from "./sale-leaseback";
import { page as a_sba_7a_vs_504 } from "./sba-7a-vs-504";
import { page as a_sba_franchise_directory } from "./sba-franchise-directory";
import { page as a_sba_size_standards } from "./sba-size-standards";
import { page as a_usda_b_and_i_loans } from "./usda-b-and-i-loans";
import { page as a_capital_stack } from "./capital-stack";
import { page as a_cash_out_refinance } from "./cash-out-refinance";
import { page as a_closing_costs } from "./closing-costs";
import { page as a_covenants_and_cash_management } from "./covenants-and-cash-management";
import { page as a_interest_rate_caps } from "./interest-rate-caps";
import { page as a_mezzanine_debt_and_preferred_equity } from "./mezzanine-debt-and-preferred-equity";
import { page as a_mechanics_liens } from "./mechanics-liens";
import { page as a_interest_rate_swaps } from "./interest-rate-swaps";
import { page as a_foreign_buyer_financing } from "./foreign-buyer-financing";
import type { AnswerPage } from "../types";

export const hub: AnswerPage = a_hub;

export const spokes: AnswerPage[] = [
  a_1031_exchange_hotels,
  a_appraisal_requirements,
  a_bank_cre_concentration_limits,
  a_brand_conversion_financing,
  a_bridge_loans,
  a_c_pace_financing,
  a_chapter_11_bankruptcy,
  a_cmbs_loans,
  a_construction_loans,
  a_deduct_or_capitalize_a_renovation,
  a_eb_5_financing,
  a_extended_stay_financing,
  a_faq,
  a_flood_insurance_requirements,
  a_historic_tax_credits,
  a_hotel_lenders_by_type,
  a_hotel_loan_rates,
  a_how_debt_placement_works,
  a_interest_deduction_limits,
  a_interest_only_loans,
  a_lenders_under_5_million,
  a_loan_assumption,
  a_loan_maturities_2026_2027,
  a_loan_requirements,
  a_loan_workouts,
  a_new_markets_tax_credits,
  a_non_recourse_loans,
  a_prepayment_penalties,
  a_public_incentives_and_tif,
  a_opportunity_zones,
  a_pip_and_renovation_loans,
  a_refinance_or_sell,
  a_refinance,
  a_sale_leaseback,
  a_sba_7a_vs_504,
  a_sba_franchise_directory,
  a_sba_size_standards,
  a_usda_b_and_i_loans,
  a_capital_stack,
  a_cash_out_refinance,
  a_closing_costs,
  a_covenants_and_cash_management,
  a_interest_rate_caps,
  a_mezzanine_debt_and_preferred_equity,
  a_mechanics_liens,
  a_bank_failure,
  a_forgiven_debt_tax,
  a_interest_rate_swaps,
  a_foreign_buyer_financing,
];

export const pages: AnswerPage[] = [hub, ...spokes];

export default pages;
