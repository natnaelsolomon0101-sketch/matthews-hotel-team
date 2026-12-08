/** Barrel for the sell-a-hotel cluster. Hub first, then spokes in URL order. */
import { page as a_1031_without_buying_another_hotel } from "./1031-without-buying-another-hotel";
import { page as a_asset_sale_vs_entity_sale } from "./asset-sale-vs-entity-sale";
import { page as a_broker_fees } from "./broker-fees";
import { page as a_contribute_hotel_to_a_reit } from "./contribute-hotel-to-a-reit";
import { page as a_covid_eidl_when_you_sell } from "./covid-eidl-when-you-sell";
import { page as a_documents_needed } from "./documents-needed";
import { page as a_employees_when_you_sell } from "./employees-when-you-sell";
import { page as a_estate_tax_and_basis_step_up } from "./estate-tax-and-basis-step-up";
import { page as a_faq } from "./faq";
import { page as a_franchise_agreement_expiration } from "./franchise-agreement-expiration";
import { page as a_franchise_transfer } from "./franchise-transfer";
import { page as a_how_long_it_takes } from "./how-long-it-takes";
import { page as a_how_to_choose_a_hotel_broker } from "./how-to-choose-a-hotel-broker";
import { page as a_how_to_sell_a_hotel } from "./how-to-sell-a-hotel";
import { page as a_hub } from "./hub";
import { page as a_irs_liens_and_payroll_taxes } from "./irs-liens-and-payroll-taxes";
import { page as a_liquor_license_transfer } from "./liquor-license-transfer";
import { page as a_off_market_vs_marketed } from "./off-market-vs-marketed";
import { page as a_selling_a_distressed_hotel } from "./selling-a-distressed-hotel";
import { page as a_selling_a_hotel_on_a_ground_lease } from "./selling-a-hotel-on-a-ground-lease";
import { page as a_selling_to_a_foreign_buyer } from "./selling-to-a-foreign-buyer";
import { page as a_tax_clearance_and_withholding } from "./tax-clearance-and-withholding";
import { page as a_taxes_when_selling_a_hotel } from "./taxes-when-selling-a-hotel";
import { page as a_union_pension_withdrawal_liability } from "./union-pension-withdrawal-liability";
import { page as a_what_buyers_look_for } from "./what-buyers-look-for";
import type { AnswerPage } from "../types";

export const hub: AnswerPage = a_hub;

export const spokes: AnswerPage[] = [
  a_1031_without_buying_another_hotel,
  a_asset_sale_vs_entity_sale,
  a_broker_fees,
  a_contribute_hotel_to_a_reit,
  a_covid_eidl_when_you_sell,
  a_documents_needed,
  a_employees_when_you_sell,
  a_estate_tax_and_basis_step_up,
  a_faq,
  a_franchise_agreement_expiration,
  a_franchise_transfer,
  a_how_long_it_takes,
  a_how_to_choose_a_hotel_broker,
  a_how_to_sell_a_hotel,
  a_irs_liens_and_payroll_taxes,
  a_liquor_license_transfer,
  a_off_market_vs_marketed,
  a_selling_a_distressed_hotel,
  a_selling_a_hotel_on_a_ground_lease,
  a_selling_to_a_foreign_buyer,
  a_tax_clearance_and_withholding,
  a_taxes_when_selling_a_hotel,
  a_union_pension_withdrawal_liability,
  a_what_buyers_look_for,
];

export const pages: AnswerPage[] = [hub, ...spokes];

export default pages;
