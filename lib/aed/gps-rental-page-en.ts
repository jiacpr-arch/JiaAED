// English sibling of ./gps-rental-page.ts (the /aed/gps-rental landing copy). Same structure, same order, numbers
// read from the same price/terms/tier modules. Thai remains the source of truth; keep the two in step.
//
// The brief the Thai module enforces applies equally here: nothing promises live GPS tracking, the patient's exact
// position, an automatic 1669 link, 24-hour service beyond what a tier offers, free training on every plan, or
// unproven site/rescue counts; no government body is named (gps-rental-page-en.test.ts checks it).
import type { FAQ } from "./faqs";
import { yuwellGpsAed, primedicSharedSpecs } from "./primedic";
import { RENTAL_DEPOSITS } from "./rental";
import { RENTAL_LATE_RETURN_PER_DAY, RENTAL_PRICES, STANDARD_MONTHLY, THREE_YEAR_DISCOUNT } from "./rental-prices";
import { subscriptionMatrix, tiersWith } from "./subscription";
import { SURVIVOR_REWARD_ENABLED } from "./promotion";
import { FROM_MONTHLY, PRODUCT_NAME, type Photo, type Pkg, type QuoteNeed } from "./gps-rental-page";
import { SELF_TEST_INTERVAL_EN } from "./monitoring-page-en";

const thb = (n: number) => `THB ${n.toLocaleString("en-US")}`;
const pct = (n: number) => `${Math.round(n * 100)}%`;
const spec = (label: string) => primedicSharedSpecs.find((s) => s.label === label)?.value ?? "";
const matrix = (feature: string) => subscriptionMatrix.find((r) => r.feature === feature)?.values;
// "ทุก 24 ชั่วโมง (บันทึกผลได้ 3,650 ครั้ง)" → the log size, language-neutral digits.
const selfTestLog = spec("Self-test อัตโนมัติ").match(/\(.*?([\d,]{3,}).*?\)/)?.[1] ?? "";

export const PRICE_FROM_EN = thb(FROM_MONTHLY);
export const PRICE_NOTE_EN =
  `Choose to pay monthly at ${thb(RENTAL_PRICES.annualMonthly)}/month (${RENTAL_PRICES.annualMonthlyMinMonths}-month contract) or annually at ${thb(RENTAL_PRICES.annual)}/year · excluding 7% VAT · ` +
  `deposit ${thb(RENTAL_DEPOSITS.flex)} for monthly / ${thb(RENTAL_DEPOSITS.annual)} for annual (may be waived for annual when there is a PO) · ` +
  "delivery, advance payments and additional services as set out in the quotation and rental contract";

export const PRODUCT_PHOTOS_EN: Pick<Photo, "alt" | "caption">[] = [
  { alt: "Red Yuwell HeartSave Y8 GPS AED with the OK status light on top", caption: "Angled view" },
  { alt: "HeartSave AED from the front, lid closed", caption: "Front" },
  { alt: "HeartSave Y8 with the lid open, showing the electrode pads and the chest-compression sensor (CPR feedback)", caption: "Lid open" },
  { alt: "HeartSave Y8 electrode pads", caption: "Electrode pads" },
];

export const RENT_AUDIENCES_EN = [
  "Housing estates / juristic-person managers",
  "Condominiums / apartment buildings",
  "Factories / industrial estates",
  "Companies / offices",
  "Hotels, resorts, golf courses",
  "Schools, universities, public places",
  "Event organisers (short or long term)",
];

export const PAIN_POINTS_EN: { title: string; desc: string }[] = [
  { title: "The battery has run out or is due for replacement", desc: "The person responsible may not know until the day it is needed" },
  { title: "Electrode pads have expired", desc: "Pads have an expiry date and must be replaced on schedule" },
  { title: "The unit has a fault but nobody checks", desc: "It is not inspected on a schedule" },
  { title: "AEDs at many locations are hard to track", desc: "Tracking and managing the equipment becomes a burden on staff" },
];
export const PAIN_NOTE_EN =
  "A monitoring system reduces the burden of tracking but does not replace on-site checks entirely — every plan still includes scheduled on-site inspections under the contract";

export const PRODUCT_FEATURES_EN: { title: string; desc: string }[] = [
  { title: "For adults and children", desc: `Child-mode button — child energy ${spec("พลังงานเด็ก (ค่าเริ่มต้น)")} according to the manual` },
  { title: "Voice guidance", desc: "CPR voice guidance in 4 languages (Thai / English / Chinese / German) · semi-automatic Shock button" },
  { title: "Automatic self-test", desc: `${SELF_TEST_INTERVAL_EN.replace(/^every/, "Every")} (logs up to ${selfTestLog} results)` },
  { title: "Chest-compression sensor (CPR feedback)", desc: "Supplied with the HeartSave Y8; tells you the rhythm and force of compressions by voice" },
  { title: "Data over the 4G network", desc: "Depending on model and settings — check the unit's status remotely through a supported system" },
  { title: "Event reports and GPS location", desc: "When the system receives data from the unit (not continuous live tracking)" },
];

export const CLOUD_CAPABILITIES_EN: { title: string; desc: string }[] = [
  { title: "Cloud Monitoring", desc: "Check the status of units at many locations through an online system" },
  { title: "Battery / Pad Monitoring", desc: "Battery and pad information as reported by the unit and the system" },
  { title: "Self-test", desc: "The unit's self-test results, according to the data cycle received" },
  { title: "Device Alert", desc: "Events and fault alerts that the system supports" },
  { title: "GPS Location", desc: "The unit's location according to the coordinates and time the system receives" },
  { title: "Event History", desc: "A history of switch-on events and recorded activity" },
];

export const GPS_SCENARIO_EN = [
  "An AED is installed at point A",
  "Someone has collapsed 300–500 metres away",
  "A rescuer takes the AED to the scene",
  "The AED is switched on next to the patient",
  "The unit sends the event data and detected coordinates over the 4G network",
  "The system shows the latest location data as received",
];
export const GPS_LIMITS_EN = [
  "The AED's coordinates do not confirm the patient's location in every case",
  "Accuracy depends on signal and surroundings",
  "It is not a continuous, live GPS tracking system",
  "The system is not automatically connected to the 1669 emergency centre",
];
export const EMERGENCY_REMINDER_EN = "If you find someone unconscious and not breathing: call 1669 · start CPR · use an AED as soon as one is available";

const monthMin = RENTAL_PRICES.flexMinMonths;
export const PACKAGES_EN: Pkg[] = [
  {
    id: "gps-monthly",
    name: "AED GPS — pay monthly",
    price: `${PRICE_FROM_EN}/month`,
    priceNote: `Paid monthly · ${RENTAL_PRICES.annualMonthlyMinMonths}-month contract · excluding VAT`,
    points: [
      `${yuwellGpsAed.name} with electrode pads and battery`,
      "Status checked through the monitoring system, according to the services supported",
      `Deposit ${thb(RENTAL_DEPOSITS.flex)} · advance payment under the contract`,
      "Suited to organisations that want to pay in monthly instalments",
    ],
    cta: "Request a monthly quote",
    need: "rent",
    featured: true,
  },
  {
    id: "gps-annual",
    name: "AED GPS — pay annually",
    price: `${thb(RENTAL_PRICES.annual)}/year`,
    priceNote: `Paid annually · average ${thb(STANDARD_MONTHLY)}/month · excluding VAT`,
    points: [
      `${yuwellGpsAed.name} with the monitoring system`,
      `Save ${thb(RENTAL_PRICES.annualMonthly * 12 - RENTAL_PRICES.annual)}/year compared with paying monthly 12 times`,
      `Deposit ${thb(RENTAL_DEPOSITS.annual)} (may be waived when there is a PO)`,
      `3-year contract ${pct(THREE_YEAR_DISCOUNT)} off, subject to terms`,
    ],
    cta: "Request an annual quote",
    need: "rent",
  },
  {
    id: "gps-cabinet",
    name: "AED GPS + Cabinet",
    price: "As per quotation",
    priceNote: "Depends on the type of cabinet and the contract",
    points: ["AED GPS with a wall-mounted or free-standing cabinet (your choice)", "Monitoring system", "Installed at the points you specify"],
    cta: "Request a price with a cabinet",
    need: "rent",
  },
  {
    id: "corporate",
    name: "Corporate / Government",
    price: "Quoted per project",
    priceNote: `Annual, multiple units: 2–4 units ${thb(RENTAL_PRICES.annual2to4Units)} · 5 or more units ${thb(RENTAL_PRICES.annual5PlusUnits)} per unit/year`,
    points: ["Rent or purchase many units", "Track the status of many locations in one system", "Installation and maintenance", "A CPR/AED training plan"],
    cta: "Request a project quotation",
    need: "project",
  },
];
export const PACKAGE_FINE_PRINT_EN =
  `The ${thb(RENTAL_PRICES.annualMonthly)}/month plan is a ${RENTAL_PRICES.annualMonthlyMinMonths}-month contract paid monthly; the ${thb(RENTAL_PRICES.annual)}/year plan is paid annually · excluding VAT · ` +
  `cabinets, delivery/installation outside Bangkok and additional services as per the quotation · late return is charged at ${thb(RENTAL_LATE_RETURN_PER_DAY)} per day · ` +
  `short-term rental has daily, weekly and FLEX plans (FLEX ${thb(RENTAL_PRICES.flexMonthly)}/month, minimum ${RENTAL_PRICES.flexMinMonths} months)`;

const sla = matrix("เปลี่ยนเครื่องเมื่อเสีย (SLA)");
const visits = matrix("ตรวจเช็กหน้างาน (ครั้ง/ปี)");
export const SERVICE_ITEMS_EN: { title: string; desc: string }[] = [
  { title: "Scheduled checks of unit data", desc: "Our team reviews the unit's status in the system" },
  { title: "Alerts when something looks wrong", desc: `Our team contacts the person responsible for the unit · email alerts on the ${tiersWith("แจ้งเตือนทางอีเมล (Email Alert)")} tiers` },
  { title: "Tracking consumable replacement dates", desc: "On the annual and flexible plans, the lessor keeps the battery and electrode pads ready for use throughout the contract" },
  { title: "A replacement unit if the unit fails", desc: `From normal use, within ${sla?.["managed-basic"]?.toString().replace("ชม.", "hrs")} (STANDARD/PRO) · ${sla?.["managed-elite"]?.toString().replace("ชม.", "hrs")} (ELITE) under the contract` },
  { title: "On-site inspection", desc: `STANDARD/PRO ${visits?.["managed-basic"]?.toString().replace("ครั้ง/ปี", "visit per year")} · ELITE ${visits?.["managed-elite"]?.toString().replace("ครั้ง/ปี", "visits per year")}` },
  { title: "Installation and training by package", desc: "Delivery and installation are included in the annual plan · training depends on the service level you choose" },
];

export const TRAINING_COURSES_EN = ["CPR / AED", "BLS", "First Aid", "Training at JIA TRAINER CENTER", "Training at your workplace", "Online courses and refresher learning"];
export const TRAINING_NOTE_EN =
  "Training in the rental plans: STANDARD Mini Course at The Street · PRO 1 session/year on site · ELITE 2 sessions/year on site — " +
  "ask for a price if you want more training or a package of unit plus training";

export const SURVIVOR_ENABLED_EN = SURVIVOR_REWARD_ENABLED;
export const SURVIVOR_EN = {
  title: "JIA supports people who step in to save a life",
  body: "We are confident in our units and training — if someone uses a JIA CPR AED to save a life successfully (the patient survives), we give THB 10,000, in celebration of every life saved.",
  note: "Terms are as set by the company · must be genuine use in a real emergency that can be verified · ask for details on LINE · not a guarantee of the outcome of a rescue · no patient information is disclosed",
};

export const ENTERPRISE_GROUPS_EN = [
  "Emergency medical services",
  "Local government organisations",
  "Hospitals and public-health agencies",
  "Managers of AED programmes of tens to thousands of points",
  "Organisations that want a system with long-term care",
];
export const ENTERPRISE_ITEMS_EN = [
  "Manage a large number of units through the cloud",
  "GPS 4G and event data",
  "Training for the person responsible at each point",
  "Maintenance to the SLA in the contract",
  "Reports for the organisation",
  "Total-cost assessment over the life of the project, comparing buying outright with long-term rental",
];

export const QUOTE_NEEDS_EN: { id: QuoteNeed; label: string }[] = [
  { id: "rent", label: "Rent" },
  { id: "buy", label: "Buy" },
  { id: "consult", label: "Ask for advice" },
  { id: "demo", label: "Book a system demo" },
  { id: "proposal", label: "Proposal document for organisations" },
  { id: "project", label: "Project quotation" },
];

export const GPS_RENTAL_FAQS_EN: FAQ[] = [
  {
    question: "How much does it cost to rent an AED?",
    answer: `Choose to pay monthly at ${thb(RENTAL_PRICES.annualMonthly)}/month (${RENTAL_PRICES.annualMonthlyMinMonths}-month contract) or annually at ${thb(RENTAL_PRICES.annual)}/year (about ${thb(STANDARD_MONTHLY)}/month on average), excluding VAT · 2–4 units ${thb(RENTAL_PRICES.annual2to4Units)} and 5 or more units ${thb(RENTAL_PRICES.annual5PlusUnits)} per unit/year · the final price is as per the quotation`,
  },
  {
    question: "Do I need to pay a deposit?",
    answer: `The monthly plan on a ${RENTAL_PRICES.annualMonthlyMinMonths}-month contract has a deposit of ${thb(RENTAL_DEPOSITS.flex)} · the annual plan has a deposit of ${thb(RENTAL_DEPOSITS.annual)} (may be waived when there is a PO) · advance-payment terms and the refund of the deposit are as set out in the contract`,
  },
  {
    question: "What is the minimum rental in months?",
    answer: `The monthly-payment plan at ${thb(RENTAL_PRICES.annualMonthly)} has a ${RENTAL_PRICES.annualMonthlyMinMonths}-month contract (it is not the price of a rental of just 1 month) · the annual-payment plan has a minimum contract of 1 year · FLEX has a minimum of ${monthMin} months, and there are separate short-term rental plans`,
  },
  {
    question: "How does the GPS 4G system work?",
    answer:
      "The unit sends its self-test results, battery/electrode-pad status, and event data with any coordinates it detects, over the 4G network to the PRIMEDIC CLOUD system, depending on model and settings. Our team sees the latest data the system has received — it is not continuous live tracking of location",
  },
  {
    question: "Will the system know if the unit is taken out of its cabinet?",
    answer:
      "When the unit is switched on, it records the event and sends it to the system when there is a signal. An immediate alert when the cabinet door is opened depends on the type of cabinet chosen — ask our team about the cabinet model",
  },
  {
    question: "What happens if the unit has no 4G signal?",
    answer:
      "The AED can still deliver a shock and give voice guidance as normal, because a rescue does not need a signal. Data reaches the system when the unit can connect, and there are still on-site checks on the schedule in the contract",
  },
  {
    question: "Who looks after the battery or pads when they are nearing expiry?",
    answer:
      "On the annual and flexible plans, the lessor keeps the battery and electrode pads ready for use throughout the contract; our team tracks the expiry dates in the system and arranges the replacement",
  },
  {
    question: "Is there any extra cost if the AED is used in a real rescue?",
    answer: `The annual STANDARD and FLEX plans have terms for replacing pads after a real rescue, under the contract · for the monthly plan on a 12-month contract and for the event plan, please confirm the cost with our team according to the package · there is a THB 10,000 programme when a patient survives, subject to the conditions set`,
  },
  {
    question: "Do you provide installation and training outside Bangkok?",
    answer: "Yes — delivery, installation and travel for training outside Bangkok are as per the quotation. Give your province in the form so our team can price it for you",
  },
  {
    question: "Can I rent many units and see them in one dashboard?",
    answer: `Yes — our team sees every unit in one system · organisations can view the Dashboard themselves on the ${tiersWith("ระบบควบคุม Cloud Dashboard")} tier · the price per unit falls with more units`,
  },
];

export const PRODUCT_NAME_EN = PRODUCT_NAME;
