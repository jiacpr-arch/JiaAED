// English sibling of the rental / subscription catalogue copy (./rental.ts, ./subscription.ts, ./ecosystem.ts,
// the rent-to-own notes in ./packages.ts and the subscription FAQ in ./faqs.ts).
// Same ids, same order, same numbers (read from the same constants) — only the wording is translated.
// Thai remains the source of truth; keep the two in step. The Thai modules stay untouched because bots, llms.txt
// and tests read them.

import { PRIMEDIC_REGULATORY } from "./regulatory";
import { common as enCommon } from "@/lib/i18n/dictionaries/en/common";
import { formatDate } from "@/lib/i18n/format";
import { SAFETY_PREMIUM_PRICING } from "./packages";
import { RENTAL_CREDIT_DAYS, RENTAL_PRICES, STANDARD_MONTHLY } from "./rental-prices";
import { subscriptionTiers, tiersWith, type SubscriptionTierId } from "./subscription";
import type { FaqCategory } from "./faqs";

const thb = (n: number) => `THB ${n.toLocaleString("en-US")}`;

export const RENTAL_CREDIT_NOTE_EN = `Rent already paid is credited as a discount if you sign an annual contract within ${RENTAL_CREDIT_DAYS} days`;
export const RENTAL_EXPENSE_NOTE_EN =
  "Rent can be booked as a business expense rather than capitalised as an asset (confirm with your own accountant)";

// ── Rent-to-own notes (English counterparts of ./packages.ts / ./promotion.ts) ──
export const RENT_TO_OWN_ELIGIBILITY_EN = "This down payment is for registered companies · individuals and shops, please ask about terms";
export const RENT_TO_OWN_OWNERSHIP_NOTE_EN =
  "The unit belongs to the company until paid in full; if two consecutive instalments are missed, the company may terminate the contract and take the unit back";
export const PACKAGE_TRAINING_PERK_EN = "a CPR & AED Mini Course for 5–7 people (2 hrs), taught on site in Bangkok";

const RTO_SHORT_NAME: Record<string, string> = { "pkg-start-y8": "Y8 GPS", "pkg-start-y2": "Y2" };
/** "Buy outright Y8 GPS THB 44,900" — English counterpart of RentToOwnBreakdown.cashPriceLabel. */
export const rtoCashPriceLabelEn = (packageId: string, cashPrice: number) => `Buy outright ${RTO_SHORT_NAME[packageId]} ${thb(cashPrice)}`;

// ── Ecosystem (./ecosystem.ts) ──
export const SISTER_LABELS_EN = {
  onlineCpr: "Online CPR & AED course",
  onlineFirstAid: "Online first-aid course (free)",
  accessories: "Cabinets and AED accessories",
} as const;

export const rentalAdvantagesEn: { item: string; jiaaed: string }[] = [
  { item: "AED with electrode pads and battery", jiaaed: "✓ HeartSave Y8 GPS" },
  { item: "Battery/pad replacement on expiry + replacement unit", jiaaed: "✓ Throughout the contract" },
  { item: "Staff learn CPR & AED online", jiaaed: "✓ 10 people – unlimited" },
  { item: "Hands-on training with real instructors", jiaaed: "✓ Our own training centre" },
  { item: "Online first-aid course", jiaaed: "✓ Free, 24 lessons" },
  { item: "Cabinets, signs and accessories", jiaaed: "✓ All in the same group" },
];

// ── Subscription tiers / matrix (./subscription.ts) ──
export const subscriptionTierEn: Record<SubscriptionTierId, { bestFor: string; badge: string | null; specialNote: string | null }> = {
  "managed-basic": { bestFor: "SMEs · shops · fitness centres · condominiums", badge: null, specialNote: `Paid annually, THB ${RENTAL_PRICES.annual.toLocaleString("en-US")}` },
  "managed-pro": { bestFor: "Schools · factories · offices", badge: "Recommended", specialNote: null },
  "managed-elite": { bestFor: "Large organisations / multi-branch", badge: null, specialNote: null },
};

export type FeatureMatrixRowEn = { feature: string; values: Record<SubscriptionTierId, string | boolean> };
// Same row order and the same ✓ / – pattern as the Thai matrix (checked in rental-en.test.ts).
export const subscriptionMatrixEn: FeatureMatrixRowEn[] = [
  { feature: "HeartSave Y8 GPS location tracking", values: { "managed-basic": true, "managed-pro": true, "managed-elite": true } },
  { feature: "Online CPR & AED course for staff (cpr.morroo.com)", values: { "managed-basic": "10 people", "managed-pro": "30 people", "managed-elite": "Unlimited" } },
  { feature: "Replacement if the unit fails (SLA)", values: { "managed-basic": "48 hrs", "managed-pro": "48 hrs", "managed-elite": "24 hrs" } },
  { feature: "Annual report + hotline", values: { "managed-basic": true, "managed-pro": true, "managed-elite": true } },
  { feature: "On-site inspection (visits/year)", values: { "managed-basic": "1 visit/year", "managed-pro": "1 visit/year", "managed-elite": "2 visits/year" } },
  { feature: "Staff training (sessions/year)", values: { "managed-basic": "Mini Course at The Street", "managed-pro": "1 session/year on site", "managed-elite": "2 sessions/year on site" } },
  { feature: "Develop in-house instructors", values: { "managed-basic": false, "managed-pro": false, "managed-elite": true } },
  { feature: "Email alerts", values: { "managed-basic": false, "managed-pro": true, "managed-elite": true } },
  { feature: "Cloud Dashboard control system", values: { "managed-basic": false, "managed-pro": false, "managed-elite": true } },
  { feature: "Installation-point signs", values: { "managed-basic": false, "managed-pro": false, "managed-elite": "2 signs with cabinet" } },
];

/** Tier names that include a feature (language-neutral: STANDARD/PRO/ELITE), looked up by the Thai feature key. */
export const tiersWithEn = tiersWith;

export const rentVsBuyEn: { dimension: string; buy: string; subscribe: string }[] = [
  {
    dimension: "Up-front investment",
    buy: `Pay in full immediately (cash ${thb(SAFETY_PREMIUM_PRICING.cash)} / credit-government ${thb(SAFETY_PREMIUM_PRICING.credit)})`,
    subscribe: "No large lump sum",
  },
  { dimension: "Care and maintenance", buy: "The organisation manages it", subscribe: "A team looks after it on a schedule" },
  {
    dimension: "Battery / pad expiry alerts",
    buy: "You have to track them yourself",
    subscribe: `Our team tracks and replaces them · email alerts on the ${tiersWith("แจ้งเตือนทางอีเมล (Email Alert)")} tiers`,
  },
  {
    dimension: "Staff training",
    buy: "The first training is included in the outright-purchase package (Safety Premium) — later sessions are arranged by you / extra courses bought",
    subscribe: "Every tier includes training — STANDARD takes the Mini Course at The Street · PRO/ELITE are taught on site every year",
  },
  {
    dimension: "Best suited to",
    buy: "Organisations with a team able to look after the equipment",
    subscribe: "Organisations that need continuity and professional care",
  },
];

// ── Subscription page FAQ (English counterpart of subscriptionFaqCategories in ./faqs.ts) ──
const trainingRow = subscriptionMatrixEn.find((r) => r.feature === "Staff training (sessions/year)")!;
const tierTraining = subscriptionTiers
  .filter((t) => trainingRow.values[t.id] !== false)
  .map((t) => `${t.name} ${trainingRow.values[t.id]}`)
  .join(" · ");

const reg = PRIMEDIC_REGULATORY;
const regText = enCommon.regulatory;
const fdaLineEn = reg.fda
  ? `Thai FDA reg. ${reg.fda}${reg.fdaValidUntil ? ` (valid until ${formatDate(reg.fdaValidUntil, "en")})` : ""}`
  : "";

export const subscriptionFaqCategoriesEn: FaqCategory[] = [
  {
    category: "About the AED rental service",
    items: [
      {
        question: "What is the AED rental service, and who is it for?",
        answer:
          "It is a service in which an organisation gets an AED with a full care system, paying monthly instead of making a large purchase. It suits organisations that need the unit to be ready at all times without looking after the equipment themselves.",
      },
    ],
  },
  {
    category: "Price, contract and value",
    items: [
      {
        question: "How much does rental start at, and how long is the contract?",
        answer: `From an average of THB ${STANDARD_MONTHLY.toLocaleString("en-US")} per month (STANDARD, paid annually at THB ${RENTAL_PRICES.annual.toLocaleString("en-US")}). The standard contract is 1 year. Choose from the ${subscriptionTiers.map((t) => t.name).join(" / ")} service levels to suit your organisation.`,
      },
    ],
  },
  {
    category: "Installation and care of the AED",
    items: [
      {
        question: "Who looks after the unit and checks that it is ready?",
        answer:
          "Our team looks after it on a schedule, checking the battery, electrode pads and the unit's operation, and replacing consumables and providing a replacement unit when necessary, according to the service level.",
      },
    ],
  },
  {
    category: "Emergencies and real use",
    items: [
      {
        question: "What should we do after the unit has been used in a real rescue?",
        answer:
          "After any real use, a new set of electrode pads must be fitted — tell our team so we can arrange replacement supplies and check that the unit is quickly ready for use again.",
      },
    ],
  },
  {
    category: "Back-office system and alerts",
    items: [
      {
        question: "How do the dashboard and alerts work?",
        answer:
          "The Cloud Dashboard shows the status of units at many locations on one screen, lets us check the battery, pads and self-test results online, and sends automatic alerts when a component is nearing expiry or has a problem (depending on the service level).",
      },
    ],
  },
  {
    category: "Training and staff readiness",
    items: [
      {
        question: "Is staff training provided, and how often?",
        answer: `Yes, at every service level — ${tierTraining}. It is taught by instructors who have completed the BLS Instructor Course, and the ELITE level also helps develop in-house instructors within your organisation.`,
      },
    ],
  },
  {
    category: "Law and registration documents",
    items: [
      {
        question: "Are the rental units compliant with standards and the law?",
        answer: reg.published
          ? `The HeartSave AED units we provide are registered — ${fdaLineEn} — imported by ${regText.importer}. Registration documents and specifications are available for procurement; our team can advise on choosing installation points.`
          : `The HeartSave AED units are medical devices imported by ${regText.importer} — ${reg.pendingNote}`,
      },
    ],
  },
];
