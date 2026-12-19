import type { home as ThHome } from "../th/home";

export const home: typeof ThHome = {
  meta: {
    title: "AED Rental for Organisations, Fully Managed | Rent · Rent-to-Own · Buy · JiaAED",
    description:
      "Ready-to-use AED rental for organisations: our team looks after batteries, pads, backup units and CPR training throughout the contract — or choose rent-to-own or outright purchase of Yuwell HeartSave Y0, Y8, Y2. Request a quote from JiaAED.",
  },
  hero: {
    eyebrow: "AED rental for organisations and public spaces",
    title: "Rent an AED\nready to use, no upkeep.",
    description:
      "No large upfront payment. The JiaAED team installs the unit, looks after the battery and pads, provides a backup unit if it fails, and trains your team in CPR throughout the contract.",
    ctaRental: "Choose a rental term",
    ctaQuote: "Request a quote",
    ctaLine: "Chat on LINE {id}",
    rentFrom: "Rent from",
    perMonth: "/month",
    buyFrom: "Buy from",
    exVat: "ex VAT",
  },
  trust: {
    fda: "Thai FDA reg. {fda}",
    backup: "Backup unit if it fails",
    consumables: "Battery/pads replaced throughout the contract",
    taxInvoice: "Tax invoices available",
  },
  rental: {
    eyebrow: "RENT & RELAX",
    title1: "3 rental levels",
    title2: "Choose the readiness you need.",
    intro:
      "Every level uses the HeartSave Y8 GPS unit, including installation, battery and pad replacement as they age, a backup unit if it fails, and CPR training. 1-year contract, deposit refundable.",
    tierAlt: "AED rental, {name} level",
    bestFor: "Best for {text}",
    average: "Average",
    monthly: "Per month",
    perMonthExVat: "/month ex VAT",
    detail: "View this plan",
    shortcutShort: "Short-term: daily {day} · weekly {week} · monthly {month}",
    shortcutYearly: "3-year contract: {pct}% off",
    shortcutOwn: "Want to own it? Rent-to-own {monthly}/month",
  },
  models: {
    eyebrow: "PREFER TO OWN?",
    title1: "Prefer to own the device?",
    title2: "Buy outright.",
    intro:
      "For organisations with a capital budget that can look after the device themselves. Every model's price is shown clearly, with delivery, installation and usage training.",
    cardAlt: "{name} AED",
    recommendedTag: "Recommended",
    wasPrice: "Previous price",
    from: "From",
    exVat: "ex VAT",
    detail: "View details and request a price",
    compareAll: "Compare all models ↗",
    priceNote: "Starting prices ex VAT; they depend on the equipment set and purchasing terms.",
    specsLink: "See the model and spec comparison ↗",
    kickers: { "primedic-y2": "RECOMMENDED", "primedic-y0": "ESSENTIAL", "yuwell-gps": "MULTI-SITE" },
    fits: {
      "primedic-y0": "Suited to offices, shops and common areas — semi-automatic model with voice guidance",
      "yuwell-gps": "Suited to multi-site organisations that want to track device location and status online",
      "primedic-y8": "Suited to schools, fitness centres and factories that want help during CPR",
      "primedic-y2": "Recommended — has a screen showing chest-compression quality during CPR",
    },
    features: {
      "primedic-y0": ["Shock button + step-by-step Thai-language voice guidance", "Standard kit excludes CPR feedback pads; compatible feedback pads enable feedback. No CPR display; confirm availability."],
      "yuwell-gps": ["Built-in GPS location tracking", "Our team can see device status online"],
      "primedic-y8": ["Semi-automatic with CPR feedback pads", "The Y2 adds a screen showing CPR quality"],
      "primedic-y2": [
        "Compression-measuring pads + a screen showing live rate, depth and chest release",
        "Helps rescuers adjust their compressions while performing CPR",
      ],
    },
  },
  help: {
    title: "Not sure whether to rent or buy?",
    text: "Tell us the type of venue and your budget and the team will help you compare renting, rent-to-own and outright purchase.",
    cta: "Ask us on LINE ↗",
  },
  more: {
    eyebrow: "MORE THAN A DEVICE",
    title1: "Get the device.",
    title2: "Get the readiness.",
    body:
      "The AED is designed to be used by people who have been trained. JiaAED belongs to the same group as JIA TRAINER CENTER, online courses and an equipment shop, so your team is ready from day one.",
    photoAlt: "Instructors teaching hands-on CPR",
    videoTitle: "Never used an AED? Turn it on, attach the pads, follow the voice (Thai)",
    steps: [
      { n: "01", title: "Choose the right device", text: "Compare models and functions by location, budget and team" },
      { n: "02", title: "Delivery and installation", text: "We prepare a spot where the unit is visible and easy to grab" },
      { n: "03", title: "CPR & AED training", text: "Online learning for the whole organisation plus hands-on practice with real instructors" },
    ],
    link: "What else renting with us gets you ↗",
  },
  start: {
    eyebrow: "EASY TO START",
    title1: "Start with one question",
    title2: "“Where will it be installed?”",
    body:
      "Send the type of venue, the number of installation points and a rough budget, and get a model recommendation with a quote that fits your needs.",
    form: "Fill in the form ↗",
    call: "Call {phone}",
    compare: "Compare rent · rent-to-own · buy",
  },
  faq: {
    eyebrow: "QUICK ANSWERS",
    title: "Before you decide.",
    text: "Short answers about renting and buying AEDs for organisations",
  },
  contact: {
    eyebrow: "LET’S TALK",
    title1: "Let our team",
    title2: "get back to you.",
    text:
      "Leave your number and tell us the type of venue or the model you are interested in. The team will help narrow down suitable options.",
    formTitle: "Leave your number, we will call you back",
    formSubtitle: "Or request a detailed quote on the form page",
  },
};
