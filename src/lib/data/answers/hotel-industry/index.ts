/** Barrel for the hotel-industry cluster. Hub first, then spokes in URL order. */
import { page as a_ada_requirements } from "./ada-requirements";
import { page as a_chain_scales_and_classes } from "./chain-scales-and-classes";
import { page as a_how_hotels_make_money } from "./how-hotels-make-money";
import { page as a_hub } from "./hub";
import { page as a_industry_size_2026 } from "./industry-size-2026";
import { page as a_outlook_2026_2027 } from "./outlook-2026-2027";
import { page as a_owner_franchisor_management_company } from "./owner-franchisor-management-company";
import { page as a_revpar_adr_occupancy } from "./revpar-adr-occupancy";
import { page as a_who_owns_hotels } from "./who-owns-hotels";
import { page as a_hotel_management_agreements } from "./hotel-management-agreements";
import { page as a_hotel_operating_costs } from "./hotel-operating-costs";
import { page as a_extended_stay_hotels } from "./extended-stay-hotels";
import { page as a_cost_to_build_a_hotel } from "./cost-to-build-a-hotel";
import { page as a_who_buys_hotels } from "./who-buys-hotels";
import { page as a_how_hotel_reits_work } from "./how-hotel-reits-work";
import { page as a_resort_fees } from "./resort-fees";
import { page as a_hotel_worker_minimum_wage } from "./hotel-worker-minimum-wage";
import { page as a_energy_benchmarking_and_emissions_limits } from "./energy-benchmarking-and-emissions-limits";
import { page as a_fire_safety_and_federal_travel } from "./fire-safety-and-federal-travel";
import { page as a_asbestos_renovation_rules } from "./asbestos-renovation-rules";
import { page as a_karis_law_911_requirements } from "./karis-law-911-requirements";
import { page as a_franchise_territory_and_encroachment } from "./franchise-territory-and-encroachment";
import { page as a_property_insurance_of_last_resort } from "./property-insurance-of-last-resort";
import { page as a_franchise_default_and_termination } from "./franchise-default-and-termination";
import { page as a_refrigerant_rules_and_hvac_replacement } from "./refrigerant-rules-and-hvac-replacement";
import { page as a_overtime_and_tipped_pay } from "./overtime-and-tipped-pay";
import { page as a_live_in_manager_pay } from "./live-in-manager-pay";
import type { AnswerPage } from "../types";

export const hub: AnswerPage = a_hub;

export const spokes: AnswerPage[] = [
  a_ada_requirements,
  a_chain_scales_and_classes,
  a_how_hotels_make_money,
  a_industry_size_2026,
  a_outlook_2026_2027,
  a_owner_franchisor_management_company,
  a_revpar_adr_occupancy,
  a_who_owns_hotels,
  a_hotel_management_agreements,
  a_hotel_operating_costs,
  a_extended_stay_hotels,
  a_cost_to_build_a_hotel,
  a_who_buys_hotels,
  a_how_hotel_reits_work,
  a_resort_fees,
  a_hotel_worker_minimum_wage,
  a_energy_benchmarking_and_emissions_limits,
  a_fire_safety_and_federal_travel,
  a_asbestos_renovation_rules,
  a_karis_law_911_requirements,
  a_franchise_territory_and_encroachment,
  a_property_insurance_of_last_resort,
  a_franchise_default_and_termination,
  a_refrigerant_rules_and_hvac_replacement,
  a_overtime_and_tipped_pay,
  a_live_in_manager_pay,
];

export const pages: AnswerPage[] = [hub, ...spokes];

export default pages;
