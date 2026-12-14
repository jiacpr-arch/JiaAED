import { LINE_OA_ID } from "./line";
import { CONSUMABLE_LIFETIME_YEARS, primedicModels, yuwellGpsAed } from "./primedic";
import { products } from "./products";
import { PRIMEDIC_REGULATORY } from "./regulatory";
import { common as enCommon } from "@/lib/i18n/dictionaries/en/common";
import { formatDate, tpl } from "@/lib/i18n/format";
import type { FAQ } from "./faqs";

// English sibling of `faqs` (lib/aed/faqs.ts). Same questions, same order, same catalog-driven numbers —
// only the wording is translated. Thai remains the source of truth; keep the two in step.

const THB = (n: number) => `THB ${n.toLocaleString("en-US")}`;
const modelPrice = (id: string) => primedicModels.find((m) => m.id === id)!.price;
const productPrice = (id: string) => products.find((p) => p.id === id)!.price;

const reg = PRIMEDIC_REGULATORY;
const regText = enCommon.regulatory;

// English counterparts of the Thai catalog phrases (TRAINING_POLICY, consumableLifetimeText, warrantyLine, fdaLine, adLicensesLine).
const trainingPolicy =
  "The Safety Premium package and the Safety Start rent-to-own package include an on-site CPR & AED Mini Course for 5–7 people (2 hrs) in Bangkok · Buying a single unit does not include a course (a training course can be added — ask the sales team)";
const consumableLifetime = `Electrode pads last at least ${CONSUMABLE_LIFETIME_YEARS.pads} years and the battery at least ${CONSUMABLE_LIFETIME_YEARS.battery} years from the date of manufacture (replace according to the expiry date printed on the pouch/battery)`;
const warranty = `Device warranty: ${[
  ...primedicModels.map((m) => `${m.id.replace("primedic-", "").toUpperCase()} ${m.warrantyYears} years`),
  `GPS model ${yuwellGpsAed.warrantyYears} years`,
].join(" · ")}`;
const fdaLineEn = reg.fda
  ? `Thai FDA reg. ${reg.fda}${reg.fdaValidUntil ? ` (valid until ${formatDate(reg.fdaValidUntil, "en")})` : ""}`
  : "";
const adLicensesEn = reg.adLicenses
  .map((l) => tpl(regText.adLicenseItem, { number: l.number, covers: l.covers.replace(/^HeartSave\s+/, "") }))
  .join(regText.adLicenseJoiner);

export const faqsEn: FAQ[] = [
  {
    question: "How much is the Yuwell HeartSave Y2 AED?",
    answer: `The Yuwell HeartSave Y2 (recommended, colour EKG screen) costs ${THB(productPrice("i7"))} (ex VAT), ${THB(productPrice("i7-cabinet"))} for the version with a wall cabinet, and ${THB(productPrice("i7-floor"))} for the version with a floor stand — if you want a model with a lower starting price, there is the PRIMEDIC HeartSave Y0 at ${THB(modelPrice("primedic-y0"))} — ${trainingPolicy} — tax invoices available, with special pricing for organisations, hospitals and government agencies. Ask us on LINE ${LINE_OA_ID}`,
  },
  {
    question: "Is the Yuwell HeartSave Y2 AED Thai FDA registered?",
    answer: reg.published
      ? `Yes — registration ${fdaLineEn} covers the HeartSave Y0/Y8/Y2 family, imported by ${regText.importer} — with medical device advertising licences ${adLicensesEn}, distributed by ${regText.advertiser}`
      : `It is a medical device imported by ${regText.importer} — ${reg.pendingNote}`,
  },
  {
    question: "Is it hard to use? Can someone who has never used one do it?",
    answer:
      "It has step-by-step Thai-language voice prompts with still images on the screen, and users can follow 3 steps (we recommend completing CPR & AED training): turn the device on → apply the electrode pads → press the Shock button as the voice prompt instructs",
  },
  {
    question: "Can an AED be used on children?",
    answer:
      "Yes, on both adults and children (aged 3 and over) — switch modes with the child-mode button on the device. Adult mode uses an escalating shock energy of 200 → 300 → 360 J and child mode 50 → 70 → 100 J. The device analyses the heart rhythm and selects the energy level automatically.",
  },
  {
    question: "Can the shock energy of the Yuwell HeartSave Y2 AED be set manually?",
    answer:
      "No, users cannot set the energy themselves. The device uses a preset escalating protocol based on international guidelines (ILCOR/AHA), starting at a lower energy and increasing step by step (adults 200→300→360J) — the Y2's highlight is the colour EKG screen showing live CPR quality (rate/depth/full recoil) so rescuers can adjust their compressions immediately",
  },
  {
    question: "Does the Yuwell HeartSave Y2 AED need an internet connection?",
    answer:
      "No. The device works with every function and needs no connection, subscription or dashboard login — just turn it on → apply the pads → press Shock as the voice guidance says — usage data is stored in the device (SD card) and can be retrieved via USB when needed. If you want to track location/status in real time via GPS, there is a separate Yuwell AED model (built-in GPS).",
  },
  {
    question: "How many seconds until the shock is ready?",
    answer:
      "The device analyses the heart rhythm and charges ready to shock within ≤ 5 seconds at 200J (≤ 12 seconds when a full 360J charge is needed)",
  },
  {
    question: "How long does the battery last?",
    answer: `The battery is a disposable (non-rechargeable) LiMnO₂ 12V 4.2Ah, good for ≥ 200 shocks at 360J, with automatic self-tests (up to 3,650 records) to make sure the device is ready at all times and that data is fully recorded — ECG 10 hrs · 2,000 events · audio 2 hrs · CPR data 10 hrs · service life: ${consumableLifetime}`,
  },
  {
    question: "Is the Yuwell HeartSave Y2 AED waterproof and dustproof?",
    answer:
      "Yes, it meets the IP55 standard, protected against water spray and dust, and suits a wide range of installation sites, both indoors and semi-outdoors",
  },
  {
    question: "Can you issue tax invoices and quotations?",
    answer: `Yes — we support government, hospital and private-sector procurement with complete documents — quotation, tax invoice, delivery note and Thai FDA / advertising licence documents. Ask us on LINE ${LINE_OA_ID}`,
  },
  {
    question: "Is there after-sales service?",
    answer: `Yes — our Thai technical team provides advice and support throughout the device's life, with nationwide delivery and installation and usage demonstration. ${warranty}. Ask the sales team on LINE ${LINE_OA_ID} for details of the terms`,
  },
  {
    question: "Where should AED devices be installed?",
    answer:
      "Install them where people gather, such as offices, schools, factories, shopping malls, fitness centres, stadiums, villages, condos, government offices and hospitals, in a spot that can be reached within 3 minutes — the Jia Raksa team gives free advice on choosing the installation location",
  },
];
