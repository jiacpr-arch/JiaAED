// English counterparts of the hand-written articles in ./articles.ts — same slugs, same order, same figures (taken from
// the same catalogue modules). Thai is the source of truth; this is a faithful translation, not new copy. Medical and
// regulatory statements are translated literally; do not add claims here that the Thai article does not make.
// The article-gap cron splices new Thai articles into articles.ts only — an article without an entry here simply has no
// English page (`findArticle(slug, "en")` → undefined → 404 under /en).

import { usesEnglishContent } from "@/lib/i18n/pick";
import { LINE_OA_ID } from "./line";
import { CONSUMABLE_LIFETIME_YEARS, primedicModels } from "./primedic";
import { RENTAL_PRICES, STANDARD_MONTHLY, THREE_YEAR_DISCOUNT, rentToOwnBreakdowns, rentToOwnTotal } from "./rental";
import { PRIMEDIC_REGULATORY } from "./regulatory";
import { articles, findArticle as findThaiArticle, type Article } from "./articles";
import { articlesZh } from "./articles-zh";
import { common as enCommon } from "@/lib/i18n/dictionaries/en/common";
import type { Locale } from "@/lib/i18n/config";
import { formatDate } from "@/lib/i18n/format";

const baht = (n: number) => `THB ${n.toLocaleString("en-US")}`;
const modelPrice = (id: string) => primedicModels.find((m) => m.id === id)!.price;
const reg = PRIMEDIC_REGULATORY;
const eReg = enCommon.regulatory;

const regulatoryQuote = reg.published
  ? `> The devices we sell (Yuwell / PRIMEDIC HeartSave) — Thai FDA registration **${reg.fda}**
> (valid until ${formatDate(reg.fdaValidUntil!, "en")}), imported by ${eReg.importer} ·
> advertising licences ${reg.adLicenses.map((l) => `**no. ${l.number}** (${l.covers})`).join(eReg.adLicenseJoiner)}
> held by ${eReg.advertiser}`
  : "> Registration details will be published once the registration is confirmed.";

const rtoPremiums = rentToOwnBreakdowns.map((b) => Math.round((rentToOwnTotal(b) / b.cashPrice - 1) * 100));
const rtoPremiumLabel =
  Math.min(...rtoPremiums) === Math.max(...rtoPremiums)
    ? `${rtoPremiums[0]}%`
    : `${Math.min(...rtoPremiums)}–${Math.max(...rtoPremiums)}%`;

// Same wording as the rental page (RENTAL_TRAINING in ./rental.ts).
const TRAINING_INCLUDED = "Free CPR & AED Mini Course for 5–7 people (e-certificate) at The Street Ratchada";
const TRAINING_ON_SITE = `On-site training ${baht(4_000)} + travel costs`;

export const articlesEn: Article[] = [
  {
    slug: "what-is-aed",
    title: "What is an AED? Why every workplace should have one",
    description:
      "Get to know the AED (Automated External Defibrillator), an automatic electric defibrillator: who can use it and why it is such an important life-saving device.",
    publishedAt: "2025-09-15",
    readMinutes: 4,
    tags: ["AED", "Basics"],
    content: `## What is an AED

An AED (Automated External Defibrillator) is an automatic electric defibrillator designed so that members of the public can use it when someone suffers a sudden cardiac arrest. The device analyses the heart rhythm automatically and guides the rescue with voice and visual prompts.

## How it works

1. The device automatically analyses the patient's heart rhythm through the electrode pads
2. If it detects a shockable abnormal heart rhythm (VF/VT), it advises you to press the Shock button
3. The electric current released can bring the heart back to a normal rhythm

Modern AEDs use a biphasic waveform and adjust the energy automatically to the patient's impedance — the devices we sell deliver 200–360 joules in adult mode and 50–100 joules in child mode.

## Why you need an AED

- For every minute that passes without help, the chance of survival falls by 7-10%
- Rescue teams often take more than 8-10 minutes to arrive
- Having an AED at the scene and using it within 3-5 minutes can raise the chance of survival to as much as 70%

## Who can use it

Everyone — an AED is designed to be easy to use. Switch it on and follow the voice prompts, which are available in Thai. No medical knowledge is required, and the device decides for itself whether a shock is needed, which makes it safe for ordinary users.

## Where should an AED be placed

- Offices and commercial buildings
- Schools and universities
- Factories and warehouses
- Fitness centres, sports venues and swimming pools
- Hotels and large restaurants
- Shopping centres and airports

To ask which model suits your premises, see the [products page](/aed) or [fill in the quotation request form](/quote)`,
  },
  {
    slug: "how-to-use-aed",
    title: "How to use an AED in 5 steps (step by step)",
    description:
      "A concise 5-step guide to using an AED, with precautions and what to do after the shock.",
    publishedAt: "2025-10-01",
    readMinutes: 3,
    tags: ["AED", "How to use", "CPR"],
    content: `## 5 steps to using an AED

### 1. Check that the scene is safe and call for help
- Check that the scene is safe
- Call 1669 immediately
- Shout for the nearest AED

### 2. Check for a response
- Shake the shoulders and call out loudly to the patient
- Check for breathing for no more than 10 seconds
- If there is no response and no breathing → start CPR immediately

### 3. Turn on the AED
- Open the lid / press the Power button
- Follow the voice prompts, which are in Thai
- Attach the electrode pads to the patient's chest (as shown in the pictures on the pads)

### 4. Let the device analyse
- Do not touch the patient while the device is analysing
- If the device advises a shock → shout "Clear!" and press the Shock button (the device tells you when it is ready)
- If the device does not advise a shock → continue CPR

### 5. Resume CPR immediately
- 30 chest compressions + 2 rescue breaths
- Continue until the medical team arrives, or until the device asks to analyse again, every 2 minutes

## Precautions

- Dry the chest before applying the pads
- Move the patient away from wet floors/metal
- The devices we sell can be used on adults and children aged 3 years and over — for a child, press the child-mode button on the device
- The shock energy is preset at the factory and increases automatically (adult 200 → 300 → 360 J · child 50 → 70 → 100 J); the user does not need to adjust it
- For a child under 3 years old, perform CPR and follow the instructions of the 1669 operator

[See the device specification documents and Thai FDA documents](/docs)`,
  },
  {
    slug: "aed-maintenance-checklist",
    title: "AED maintenance checklist to keep it ready at all times",
    description:
      "Weekly, monthly and yearly AED checklists to make sure the device is ready when an emergency happens.",
    publishedAt: "2025-10-20",
    readMinutes: 3,
    tags: ["AED", "Maintenance"],
    content: `## Daily check (automatic self-test)

The AEDs we sell run an automatic self-test every 24 hours. Check the status display on the front of the device:
- The ready-for-use status is shown = normal
- A warning sound/signal, or an error display = needs checking (see the manual supplied with the device for the meaning of the symbols)

## Weekly check

- [ ] The display shows ready-for-use status with no warning signal
- [ ] The device is in its designated place with a clear sign
- [ ] The bag/cabinet is not locked, or a spare key is available

## Monthly check

- [ ] Open the lid and check the condition of the electrode pads (not swollen, not expired)
- [ ] **Check the expiry date of the electrode pads** (shown on the pouch)
- [ ] Record the result in the maintenance logbook

## Yearly check

- [ ] Replace the electrode pads before they expire (devices we sell: lifetime of not less than ${CONSUMABLE_LIFETIME_YEARS.pads} years from the date of manufacture — see the date on the pouch)
- [ ] Check the condition of the battery and replace it before it expires (lifetime of not less than ${CONSUMABLE_LIFETIME_YEARS.battery} years from the date of manufacture)
- [ ] Download the ECG log via USB
- [ ] Run a full self-test

## After a real shock

- Replace the electrode pads immediately (they are disposable)
- Download the ECG log to report to the medical team
- Check the overall condition of the device

Need a maintenance service? [Contact our team](/#contact)`,
  },
  {
    slug: "aed-standards-certifications",
    title: "AED standards and certifications to check before you buy",
    description:
      "What a legally sold AED in Thailand must have: Thai FDA registration, advertising licence, ISO 13485 and CE — and how to verify them before procurement.",
    publishedAt: "2025-11-05",
    readMinutes: 4,
    tags: ["Standards", "Procurement"],
    content: `## Why standards matter

For a Class IIb medical device such as an AED, having complete certification is not about reputation — it is a legal and quality requirement showing that the device has been tested by an independent laboratory and can actually be used in an emergency.

## The 2 things you must have, otherwise it is illegal in Thailand

### 1. Thai FDA registration (medical device notification receipt)
Every AED imported for sale in Thailand must be registered with the Food and Drug Administration.
You can always ask the seller for the registration number — if they cannot give it, you should not buy.

### 2. Advertising licence
**A separate document from the Thai FDA registration.** A seller who advertises medical devices must hold a separate advertising licence,
and the licence specifies the "media" it permits, for example the name of the website.

${regulatoryQuote}

## International standards to look for

### ISO 13485 — medical device quality system
Certifies that the factory has a quality control system across production and after-sales service.

### CE Mark — European safety standard
Has been assessed for conformity under the European Union's medical device regulations.

### The resuscitation guidelines the device follows
It should state clearly which AHA Guideline it follows — the devices we sell follow
the AHA Guideline 2010/2015.

## For government procurement

We have a **technical specification (TOR-ready spec)** document that you can download at [/docs](/docs) — it can be edited and attached to tender documents straight away.

Need other documents or a quotation? [Contact our sales team](/#contact)`,
  },
  {
    slug: "aed-price-guide",
    title: "AED prices in 2026: buy, rent or rent-to-own — which suits your organisation",
    description:
      "Compare the cost of having an AED in all 3 ways — outright purchase, monthly/yearly rental and rent-to-own — with real prices and how to work out which is worthwhile for your organisation.",
    publishedAt: "2026-07-04",
    readMinutes: 6,
    tags: ["AED price", "AED rental", "Buying guide"],
    content: `## How much do AEDs start at

AED prices in Thailand in 2026 are around THB 40,000–90,000 per unit, depending on the brand and features such as CPR feedback sensors, GPS or an online status reporting system. Examples of our outright purchase prices (ex VAT):

- PRIMEDIC HeartSave Y0, unit only — ${baht(modelPrice("primedic-y0"))}
- Yuwell HeartSave Y2, recommended model (colour EKG display) — ${baht(modelPrice("primedic-y2"))}

But the purchase price is only the first part — the cost many organisations forget is "care over the life of the unit": electrode pads and batteries have to be replaced by their expiry dates (the devices we sell have a lifetime of not less than ${CONSUMABLE_LIFETIME_YEARS.pads} years from the date of manufacture) and there is the yearly condition check.

## Option 1: buy outright

Suited to organisations with a one-off purchasing budget and their own team to look after the device. The advantage is the lowest total cost in the long run. The thing to watch is that you must set up a calendar for checking the device and replace consumables yourself so that they never lapse — a device whose pads have expired is a device that cannot save a life.

## Option 2: rent (monthly / yearly)

Suited to organisations that do not want a large investment, or want someone else to look after the device:

- Daily, for events — from ${baht(RENTAL_PRICES.eventFirstDay)} for the first day · weekly ${baht(RENTAL_PRICES.eventWeekly)}
- Monthly — 1 month ${baht(RENTAL_PRICES.oneMonth)} with no minimum · continuous ${RENTAL_PRICES.flexMinMonths}–11 months ${baht(RENTAL_PRICES.flexMonthly)}/month, suited to temporary sites or a trial
- Yearly — ${baht(RENTAL_PRICES.annual)}/year (about ${baht(STANDARD_MONTHLY)}/month on average), including installation, the yearly condition check and a spare unit if it breaks down · a 3-year contract gets ${Math.round(THREE_YEAR_DISCOUNT * 100)}% off
- Monthly and yearly plans: ${TRAINING_INCLUDED} · ${TRAINING_ON_SITE}

The strength of renting is that readiness is the lessor's responsibility — someone replaces expired pads/batteries, and if the unit is used to save a life, the pads are replaced free of charge.

## Option 3: rent-to-own (pay in instalments and own the unit)

You pay monthly as with renting, but at the end of the contract the unit belongs to the organisation. Suited to bodies for which a monthly budget is easier than a capital budget. The total cost is about ${rtoPremiumLabel} higher than paying cash, as is natural with instalments.

## A quick way to choose

- Have a lump-sum budget + have someone to look after it → buy outright
- Do not want to look after it yourself / want 24-hour readiness → yearly rental
- Temporary work / events → daily to monthly rental
- Capital budget not approved but monthly budget is → rent-to-own

See all packages at the [AED packages page](/aed/packages) or the [rental plans](/aed/rental) — for a quotation for your organisation, [fill in the form here](/quote)`,
  },
  {
    slug: "aed-rental-running-events",
    title: "Renting AEDs for running races and events: how many, where to place them and what it costs",
    description:
      "A guide for organisers of running races, concerts and events — why a standard-compliant event needs AEDs at fixed points, how to calculate the number of units, and daily rental options without buying.",
    publishedAt: "2026-07-04",
    readMinutes: 5,
    tags: ["AED rental", "Running races", "Events"],
    content: `## Why events need an AED

Sudden cardiac arrest can happen to people who look healthy — running races are an activity with a steady record of cardiac arrest reports worldwide, especially near the finish line where the body is pushed to its limit. The chance of survival falls by about 7–10% for every minute without defibrillation, while ambulances often reach an incident in the middle of a race route more slowly than usual because of road closures.

Organisers working to international standards therefore plan AEDs so that a collapsed runner can be reached within 3–5 minutes along the whole route, using both fixed points and mobile teams (rescue bicycles/motorcycles).

## How many units do you need

The widely used principle is "time to reach the casualty", not just the number of people:

- Start/finish — at least 1 unit always (the highest-risk point)
- Along the route — place points or mobile teams so that a collapsed runner is reached within 3–5 minutes
- Hall/concert events — 1 unit per main zone, near the first-aid point

A medium-sized 10K race therefore often uses 3–6 units, depending on the nature of the route.

## Renting beats buying for occasional events

For a few events a year it does not pay to buy units and store them (and to keep the pads/batteries from expiring during the year). Our daily rental options:

- First day ${baht(RENTAL_PRICES.eventFirstDay)}/unit · each following day ${baht(RENTAL_PRICES.eventNextDay)}/day
- Lump-sum packages are available for multi-day events and multiple units
- Delivery and collection at the venue, with electrode pads and batteries ready for use
- Free advice on placement points from your event layout

## Organiser's checklist

- Book units at least 1–2 weeks ahead (in the running season, units go quickly)
- Mark the AED points on the event map and brief every team member
- Arrange a CPR-trained team at each point — we can run [CPR & AED training](/training) for your team before the event

See all event rental plans at the [AED rental page](/aed/rental), or get free advice on the placement layout via LINE ${LINE_OA_ID}`,
  },
  {
    slug: "aed-law-thailand",
    title: "AED law in Thailand: which buildings must have one, who can use it, and what organisations must look after",
    description:
      "An easy-to-understand summary of the laws and standards relating to AEDs in Thailand — building requirements, use by the general public, and registration of medical devices.",
    publishedAt: "2026-07-04",
    readMinutes: 6,
    tags: ["Law", "AED", "Basics"],
    content: `## Can the general public use an AED

Yes — Thailand allows members of the public to use an AED to help a person in cardiac arrest, in line with the guidance of the National Institute for Emergency Medicine (NIEM). AEDs are designed to be safe for people with no medical background: the device analyses the heart rhythm itself and releases energy only when it finds a shockable heart rhythm.

Helping in good faith under basic life support principles is something the government supports — worry that "helping will cause me trouble" should not be a reason to stand by, because a person in cardiac arrest who receives no help has almost no chance of survival.

## Which buildings are required to have an AED

The ministerial regulation issued under the Building Control Act (as amended in 2021) requires high-rise buildings and extra-large buildings to provide an AED in the building. In addition, many government agencies promote installation in crowded places such as sports venues, transport stations, shopping centres and educational institutions.

International practice is to place the device where you can fetch it and return to the patient within 3–4 minutes, with a clearly visible AED symbol sign.

The requirements are updated from time to time — please check the latest announcements of the relevant agency, or consult our team free of charge.

## What registrations the device itself needs

- Thai FDA registration — an AED is a medical device and must be registered with the Food and Drug Administration. Before buying, always ask the seller for the registration number.
- Advertising licence — a seller who advertises medical devices must hold an advertising licence.
- International standards — choose a device that has passed CE / ISO 13485 and follows the current AHA/ILCOR CPR guidelines.

## The organisation's responsibilities after installation

"Having a device" is not the same as "being ready to use" — an organisation should have a minimum care system:

- Check the device's status light regularly and record the results
- Replace electrode pads/batteries before their expiry date
- Train staff to use it at least once a year — see the details of the [CPR & AED training course](/training)
- Put up signs showing the location, and make sure every employee knows where the units are installed

Not sure whether your building is covered or how many points to place? [Ask for free advice](/quote) or see the standards overview on the [about us page](/about)`,
  },
];

/** Articles available in a language. Thai = the full catalogue; English / Chinese = only the translated ones. */
export function getArticles(lang: Locale): Article[] {
  if (lang === "zh") return articlesZh;
  return usesEnglishContent(lang) ? articlesEn : articles;
}

/** Look an article up in the page language; an English slug without a translation returns undefined (→ 404). */
export function findArticle(slug: string, lang: Locale = "th"): Article | undefined {
  if (lang === "zh") return articlesZh.find((a) => a.slug === slug);
  return usesEnglishContent(lang) ? articlesEn.find((a) => a.slug === slug) : findThaiArticle(slug);
}
