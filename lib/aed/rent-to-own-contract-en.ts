// English sibling of ./rent-to-own-contract.ts — a convenience translation of the SAMPLE rent-to-own contract.
// The Thai text prevails. Numbers come from the same SAMPLE_CONTRACT_TERMS as the Thai.

import { SAMPLE_CONTRACT_TERMS, type ContractClause } from "./rent-to-own-contract";

const thb = (n: number) => `THB ${n.toLocaleString("en-US")}`;
const BLANK = "……………………";
const s = SAMPLE_CONTRACT_TERMS;

// English counterparts of the catalogue phrases the Thai contract reads from other modules.
export const SAMPLE_CONTRACT_MODEL_EN = "Yuwell (PRIMEDIC HeartSave) Model Y8 with built-in GPS";
const TRAINING_PERK_EN = "an on-site CPR & AED Mini Course for 5–7 people (2 hrs) in Bangkok";

export const sampleContractClausesEn: ContractClause[] = [
  {
    title: "Clause 1 Hire-purchased property",
    items: [
      `1.1 The hire-purchase lessor lets out the property and undertakes that ownership will pass to the hirer once the contract has been paid in full. The property is an AED, ${SAMPLE_CONTRACT_MODEL_EN}, with a CPR feedback sensor, serial number (S/N) ${BLANK}, one set of adult electrode pads, one battery, a carry bag and a Thai-language manual, installed at ${BLANK}.`,
      "1.2 If a storage cabinet is also hire-purchased, the cabinet forms part of the hire-purchased property and is subject to the same terms on ownership, default and return as the unit itself.",
    ],
  },
  {
    title: "Clause 2 Hire-purchase price and payment",
    items: [
      `2.1 The total hire-purchase price is ${thb(s.total)}, excluding value added tax, payable as follows: (a) a down payment (the first instalment) of ${thb(s.deposit)} on the date of the contract, which forms part of the hire-purchase price and is not a deposit or security; (b) monthly instalments, ${s.months} in total, of ${thb(s.monthly)} each, under the payment schedule attached.`,
      "2.2 The hirer pays value added tax at the rate required by law on top of each instalment. The lessor issues a tax invoice when each instalment falls due and a receipt when payment is received.",
      "2.3 Payment is made by transfer to the account of Jia Raksa Co., Ltd. stated in the contract, and proof of transfer must be sent each time.",
      "2.4 If the hirer withholds tax, the withholding tax certificate must be sent within 15 days of the payment date of each instalment.",
    ],
  },
  {
    title: "Clause 3 Ownership",
    items: [
      "3.1 Ownership of the property remains with the lessor until the hirer has paid in full.",
      "3.2 Once paid in full, the property passes to the hirer immediately at no additional cost, and the lessor issues a letter confirming the transfer of ownership within 15 days and stops receiving the unit's location data, unless the hirer chooses to continue the status-alert service.",
      '3.3 The lessor affixes a label reading "Property of Jia Raksa Co., Ltd. until paid in full" with the serial number to the unit and cabinet, and removes it when ownership is transferred.',
    ],
  },
  {
    title: "Clause 4 Delivery",
    items: [
      "4.1 The lessor delivers to the installation site within the period stated in the contract, counting from the date the down payment is received.",
      "4.2 The hirer inspects and signs the delivery note. Any defect found must be notified in writing within 7 days.",
      "4.3 The lessor demonstrates how to use the unit to the hirer's representative on the day of delivery.",
      `4.4 The lessor provides ${TRAINING_PERK_EN} for the hirer's staff once during the term of the contract at no charge (outside Bangkok, travel costs are as stated in the quotation).`,
    ],
  },
  {
    title: "Clause 5 Hirer's obligations",
    items: [
      "5.1 Store the unit as the manual directs and check its readiness status light regularly.",
      "5.2 Do not move the unit permanently away from the installation site without prior written notice (except to use it to save a life in an emergency).",
      "5.3 Do not sell, pledge, sub-let, transfer or encumber the property until ownership has passed.",
      "5.4 The lessor checks the battery status, electrode pad status, readiness and location of the unit through the online GPS system throughout the term at no charge, and visits the site when the system raises an alert or when it sees fit, giving not less than 3 working days' notice.",
      "5.5 Notify the lessor within 3 days if the property is lost or damaged. The hirer bears the risk from the date of delivery and must continue to pay the hire-purchase price.",
      "5.6 Do not remove, cover or destroy the ownership label and serial number, do not remove, disable or alter the unit's GPS and status-monitoring system, and do not modify the unit.",
    ],
  },
  {
    title: "Clause 6 Warranty, consumables and limitation of liability",
    items: [
      `6.1 The unit is warranted for ${s.warrantyYears} years from the date of delivery against manufacturing defects under normal use.`,
      "6.2 The warranty does not cover damage from drops, impact, liquids, fire, natural disasters, misuse or repair by an unauthorised person.",
      "6.3 Electrode pads and batteries are consumables. The hirer must replace them when they expire or have been used.",
      "6.4 If the unit is used in a real rescue and the lessor is notified with evidence within 7 days, the lessor replaces one set of electrode pads at no charge.",
      "6.5 The storage cabinet (if any) is warranted for 1 year from the date of delivery.",
      "6.6 The lessor is not liable for the treatment outcome or survival of any patient, or for damage from use contrary to the manual or failure to keep the unit ready. Total liability is limited to the hire-purchase price, except where caused by the lessor's wilful misconduct or gross negligence.",
    ],
  },
  {
    title: "Clause 7 Default and termination by the lessor",
    items: [
      `7.1 If payment is late, the hirer pays default interest at ${s.lateInterestPct}% per year on the amount overdue, and a collection fee of ${thb(s.collectionFee)} each time.`,
      "7.2 If the hirer defaults on two consecutive instalments, or breaches Clause 5.3 or 5.6, the lessor may terminate the contract by written notice, allowing 15 days to remedy. If the hirer ceases business, is adjudged bankrupt, is placed in receivership, or the property is seized or attached, the lessor may terminate immediately.",
      `7.3 When the contract ends, the hirer returns the property within 7 days. Amounts already paid belong to the lessor. The hirer consents to the removal of any cabinet fixed to the building. If the property is not returned by the deadline, the hirer pays compensation for loss of use of ${thb(s.nonReturnPerDay)} per day, and if it cannot be returned, compensates the lessor in an amount equal to the hire-purchase price still outstanding.`,
      "7.4 If the property is returned damaged beyond normal wear and tear, the hirer pays the actual cost of repair.",
    ],
  },
  {
    title: "Clause 8 Termination by the hirer",
    items: ["The hirer may terminate the contract at any time by returning the property in working condition at its own expense. Amounts already paid are not refunded."],
  },
  {
    title: "Clause 9 Early settlement",
    items: ["The hirer may pay the entire remaining balance early, with no discount. Once paid in full, ownership passes under Clause 3.2."],
  },
  {
    title: "Clauses 10–13 General terms",
    items: [
      "The hirer may not assign its rights under the contract without written consent · Notices are sent to the address or email in the contract · The hirer consents to the lessor collecting the unit's status and location data throughout the term (data about the unit, not the tracking of individuals) · Personal data is collected and used only as necessary, in accordance with the Personal Data Protection Act B.E. 2562 (2019) · Stamp duty is borne by the hirer · Thai law applies",
    ],
  },
  {
    title: "Clause 14 Guarantee",
    items: [
      "At least one director authorised to sign for the hirer provides a letter of guarantee on the date of the contract, for an amount not exceeding the total hire-purchase price including value added tax, together with default interest and collection fees.",
    ],
  },
];

export const sampleContractDocumentsEn = [
  "Company affidavit issued not more than 3 months ago",
  "Copy of the ID card of the authorised signing director",
  "Copy of the ID card and house registration of the guarantor director",
  "VAT registration certificate (Por Por 20), if available, for issuing tax invoices",
];
