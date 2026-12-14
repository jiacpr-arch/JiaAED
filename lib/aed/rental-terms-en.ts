// English sibling of ./rental-terms.ts (rental terms table + contract clauses).
// A convenience translation: the Thai text prevails (the page says so). Numbers come from the same constants as the Thai.
// Same rows, same order, same clause numbering — keep the two in step.

import {
  ANNUAL_EARLY_TERMINATION_SHARE,
  RENEWAL_REMINDER_DAYS,
  RENTAL_LATE_RETURN_PER_DAY,
  RENTAL_PRICES,
  RENTAL_REPLACEMENT_VALUE,
  THREE_YEAR_DISCOUNT,
} from "./rental-prices";
import { RENTAL_DEPOSITS } from "./rental";
import { subscriptionTiers } from "./subscription";
import type { RentalClause, RentalTermsRow } from "./rental-terms";

const thb = (n: number) => `THB ${n.toLocaleString("en-US")}`;
const pct = (n: number) => `${Math.round(n * 100)}%`;
const tierNames = subscriptionTiers.map((t) => t.name).join(" / ");

export const rentalTermsTableEn: RentalTermsRow[] = [
  {
    topic: "Rental period",
    short: "Daily, weekly, 14 days or 1 month",
    flex: `Continuous, ${RENTAL_PRICES.flexMinMonths}–11 months`,
    annual: `1 or 3 years (${pct(THREE_YEAR_DISCOUNT)} off) · ${tierNames}`,
  },
  {
    topic: "Deposit (refundable)",
    short: `Event: credit-card hold of ${thb(RENTAL_DEPOSITS.eventCardHold)} (released within 6 days) or ${thb(RENTAL_DEPOSITS.eventCash)} cash — 7 days or more: cash only · 1 month: ${thb(RENTAL_DEPOSITS.flex)} (companies ${thb(RENTAL_DEPOSITS.flexCorporate)})`,
    flex: `${thb(RENTAL_DEPOSITS.flex)} (companies ${thb(RENTAL_DEPOSITS.flexCorporate)})`,
    annual: `${thb(RENTAL_DEPOSITS.annual)} (can be waived with a purchase order)`,
  },
  {
    topic: "Ownership",
    short: "The unit remains the lessor's property throughout the contract",
    flex: "The unit remains the lessor's property throughout the contract",
    annual: "The unit remains the lessor's property throughout the contract",
  },
  {
    topic: "Late return",
    short: `Rent is charged at ${thb(RENTAL_LATE_RETURN_PER_DAY)} per day until the unit is returned`,
    flex: `Rent is charged at ${thb(RENTAL_LATE_RETURN_PER_DAY)} per day after the contract ends`,
    annual: `Rent is charged at ${thb(RENTAL_LATE_RETURN_PER_DAY)} per day after the contract ends`,
  },
  {
    topic: "Early termination",
    short: "No refund of rent for the period booked",
    flex: `The minimum of ${RENTAL_PRICES.flexMinMonths} months must be paid in full; after that, give notice before the next billing cycle`,
    annual: `Pay ${pct(ANNUAL_EARLY_TERMINATION_SHARE)} of the rent for the remaining months`,
  },
  {
    topic: "Renewal",
    short: "Does not renew automatically",
    flex: "Does not renew automatically; can be switched to an annual plan",
    annual: `Does not renew automatically; a reminder is sent ${RENEWAL_REMINDER_DAYS} days before the end`,
  },
  {
    topic: "Unit fails under normal use",
    short: "A replacement unit is provided",
    flex: "A replacement unit within 24–48 hours",
    annual: "A replacement unit within 24–48 hours + one condition check per year",
  },
  {
    topic: "Used in a real rescue",
    short: "Pads charged at cost",
    flex: "Pads replaced free of charge",
    annual: "Pads replaced free of charge",
  },
  {
    topic: "Unit lost, or damaged by misuse",
    short: "Compensation at replacement value, deducted from the deposit first",
    flex: "Compensation at replacement value, deducted from the deposit first",
    annual: "Compensation at replacement value, deducted from the deposit first",
  },
];

export const replacementValueLineEn = `Replacement value: unit ${thb(RENTAL_REPLACEMENT_VALUE.unit)} · electrode pads ${thb(RENTAL_REPLACEMENT_VALUE.pads)} · battery ${thb(RENTAL_REPLACEMENT_VALUE.battery)}`;

export const rentalContractClausesEn: RentalClause[] = [
  {
    title: "Clause 1 Leased property and rental plan",
    items: [
      "1.1 The lessor leases an AED together with electrode pads, a battery, a carry bag and a manual, in the quantity, with the serial number(s) and at the place of use stated in the contract.",
      "1.2 The rental plan, term, rent and deposit are as stated in the contract and the quotation.",
    ],
  },
  {
    title: "Clause 2 Rent and payment",
    items: [
      "2.1 Rent excludes value added tax and is paid in advance for the billing period stated (daily / monthly / annual), before delivery or before the period starts.",
      "2.2 The lessor issues a tax invoice for each payment cycle. A lessee that withholds tax must send the withholding tax certificate within 15 days.",
    ],
  },
  {
    title: "Clause 3 Deposit",
    items: [
      "3.1 The lessee pays the deposit under the plan on the date of the contract or before delivery.",
      "3.2 The lessor refunds the deposit in full within 15 days after the unit is returned complete and in normal condition, or deducts damages, unpaid rent or late-return charges before refunding the balance.",
      "3.3 Where the deposit is a credit-card hold and the lessee has not returned the unit before the hold expires, the lessor may charge the full hold amount and refund the balance after the unit is returned, deducting rent, late-return charges, damages and the card fee on the amount refunded (the payment provider does not refund that fee). The lessee bears this fee.",
    ],
  },
  {
    title: "Clause 4 Ownership and use",
    items: [
      "4.1 The unit is the lessor's property throughout the contract. The lessee must not sell, pledge or sub-let it, or take it out of the stated place of use without notice (except to use it to save a life in an emergency).",
      "4.2 The lessee must store the unit as the manual directs, check the readiness status light, and notify the lessor within 24 hours if the unit gives a warning, is faulty, is lost or has been used.",
      "4.3 The lessee must not remove, cover or destroy the unit's labels and serial number, and must not remove or disable the unit's tracking system.",
    ],
  },
  {
    title: "Clause 5 Care and replacement unit",
    items: [
      "5.1 If the unit fails under normal use, the lessor repairs it or provides a replacement unit within 24–48 hours at no charge.",
      "5.2 Annual and flexible plans: the lessor keeps the battery and electrode pads ready for use throughout the contract and replaces the pads free of charge when the unit is used in a real rescue. Event and monthly plans charge for pads at cost.",
    ],
  },
  {
    title: "Clause 6 Damage and loss",
    items: [
      `6.1 If the unit or equipment is lost, or damaged by misuse, a drop, impact, liquid or fire, the lessee compensates at replacement value — ${replacementValueLineEn} — deducted from the deposit first.`,
      "6.2 The lessor is not liable for the treatment outcome or survival of any patient, or for damage from use contrary to the manual. Total liability is limited to the rent received under the contract, except where caused by the lessor's wilful misconduct or gross negligence.",
    ],
  },
  {
    title: "Clause 7 Return and late return",
    items: [
      `7.1 The lessee returns the unit with all equipment on the day the contract ends. If it is returned late, rent is charged at ${thb(RENTAL_LATE_RETURN_PER_DAY)} per day until it is returned.`,
      "7.2 The cost of collecting and delivering the unit is as stated in the quotation.",
    ],
  },
  {
    title: "Clause 8 Early termination",
    items: [
      "8.1 Event and monthly plans: no refund of rent for the period booked.",
      `8.2 Flexible plan: the lessee must pay the minimum of ${RENTAL_PRICES.flexMinMonths} months in full; after that, the lessee may cancel by giving notice before the next billing cycle.`,
      `8.3 Annual plan: the lessee may terminate before the end of the term by paying a termination fee of ${pct(ANNUAL_EARLY_TERMINATION_SHARE)} of the rent for the remaining months, at the rental rate in the contract.`,
      "8.4 The lessor may terminate the contract if the lessee is more than 30 days in arrears or breaches Clause 4, and may take the unit back immediately.",
    ],
  },
  {
    title: "Clause 9 Renewal",
    items: [`The contract does not renew automatically. The lessor sends a reminder ${RENEWAL_REMINDER_DAYS} days before the end. Any renewal requires a new contract or purchase order.`],
  },
  {
    title: "Clause 10 General terms",
    items: [
      "The lessee may not assign its rights under the contract without written consent · Personal data is collected and used only as necessary, in accordance with the Personal Data Protection Act B.E. 2562 (2019) · Thai law applies",
    ],
  },
];
