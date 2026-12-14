import type { rental as Th } from "../th/rental";

export const rental: typeof Th = {
  englishNotice: "This English version is provided for convenience. In case of any discrepancy, the Thai version prevails.",
  thaiOriginal: "Read the Thai original",
  deposits: {
    flex: "{flex} (companies {corporate})",
    annual: "{annual} (can be waived with a PO)",
  },
  page: {
    meta: {
      title: "AED rental: daily, weekly, monthly, annual and rent-to-own — prices and terms",
      description:
        "Rent a HeartSave Y8 GPS AED to suit how long you need it: daily for events, weekly, monthly, or a fixed annual installation with a care team — plus rent-to-own if you want to own the unit.",
    },
    breadcrumb: { home: "Home", aed: "AED", rental: "AED rental" },
    hero: {
      eyebrow: "AED RENTAL",
      title: "Rent an AED for as long as you need it.",
      description:
        "From a one-day event to a fixed annual installation with a care team. Every unit is a HeartSave Y8 GPS, supplied with pads and a battery.",
      choose: "Choose a rental period",
      line: "Chat on LINE {id}",
      gps: "AED GPS 4G + unit-care system",
    },
    tabs: {
      aria: "Choose a rental period",
      short: { small: "① Short term", title: "Day · week · month", from: "From {price}/day" },
      yearly: { small: "② Fixed installation", title: "Annual contract", from: "From {price}/month" },
      own: { small: "③ Own the unit", title: "Rent-to-own · buy outright", from: "From {price}/month" },
    },
    short: {
      eyebrow: "① Short term",
      title1: "Events, work sites",
      title2: "or a trial.",
      lead: "Rent only for as long as you use it, with delivery and collection and a briefing on use. {creditNote}",
      depositLabel: "Deposit: {deposit}",
      day: {
        kicker: "Daily",
        title: "1-day event",
        unit: "/ first day",
        lines: [
          "Each extra day {nextDay}/day (rentable for 1–{maxDays} days)",
          "Fun runs, concerts, sports events, film sets",
          "Delivery and collection to the event (charged by distance)",
        ],
        deposit: "A card hold of {cardHold} where eligible, or {cash} cash",
        cta: "Check event-pack availability on LINE",
      },
      week: {
        kicker: "Weekly",
        title: "7 days",
        unit: "/ 7 days",
        lines: ["Multi-day events, camps, off-site training", "With electrode pads + battery", "A briefing on use before the event starts"],
        deposit: "{cash} cash (a card hold is not possible because it exceeds {maxDays} days)",
        cta: "Book via LINE",
      },
      month: {
        kicker: "Monthly",
        title: "1 month",
        unit: "/ month",
        lines: ["No minimum term", "Short-term sites, temporary offices, trials", "With electrode pads + battery"],
        cta: "Book via LINE",
      },
      catalogPre: "Want to choose the unit yourself? ",
      catalogLink: "See rental prices on JIA Rental",
      catalogPost:
        " That system charges rent and deposit by the items and dates you select, and is a separate channel from the event packs above.",
      otherPre:
        "Other packs are available: 3 days (Friday–Sunday) {weekend} · 14 days {fortnight} · continuous use for {flexMin}–11 months {flexMonthly}/month — ",
      otherLink: "ask us",
      otherPost: " · prices ex VAT",
    },
    yearly: {
      eyebrow: "② Fixed installation",
      title1: "Annual contract",
      title2: "with a care team throughout.",
      lead: "Every tier uses a HeartSave Y8 GPS unit, including installation, battery and pad replacement as they age, a replacement unit if it fails, and free pads after a real rescue.",
      imageAlt: "AED rental, {tier} tier",
      bestFor: "Best for {bestFor}",
      average: "Average",
      perMonthLabel: "Per month",
      perMonth: "/month",
      threeYear: "3-year contract {price}/month",
      cta: "Request a quote for this plan",
      multiTitle: "More units, lower price",
      multiUnits: ["1 unit", "2–4 units", "5+ units"],
      multiLine: "{units} {price}/unit/year",
      multiPrefix: "STANDARD {tiers}",
      threeYearTitle: "3-year contract, {pct}% off",
      threeYearText: "Lock in the price for 3 years with no need to renew every year",
      expenseTitle: "An expense, not an asset",
      note: "Prices ex VAT · deposit {deposit} · ",
      noteLink: "See the service-tier comparison table ↗",
    },
    machine: {
      eyebrow: "THE MACHINE YOU RENT",
      title: "Which model do you get when you rent?",
      leadPre: "Rental units are the ",
      leadBold: "HeartSave Y8 GPS",
      leadPost:
        " — the network-enabled HeartSave Y8, using CPR-feedback pads. Our team can see the location and battery/pad status through the online system, according to the data the unit reports · If you would prefer a model with a CPR display screen (HeartSave Y2), please ask our team.",
      compare: "See a detailed comparison of every model ↗",
    },
    why: {
      eyebrow: "MORE THAN A DEVICE",
      title1: "Rent from us",
      title2: "and get more than a device.",
      lead: "An AED is designed to be used by people who have been trained. We are a training centre, an online-course provider and an equipment shop within the same group, so your team is ready from day one.",
      colItem: "What you get",
      colJia: "Renting with JiaAED",
      cprText: "Staff learn on their phones and receive a theory certificate; every annual plan includes places according to its tier",
      firstAidText: "24 short lessons and 40 simulated scenarios; send the link to your whole organisation",
      accessoriesText: "Wall cabinets, installation-point signs, and spare pads and batteries for AEDs",
    },
    own: {
      eyebrow: "③ Own the unit",
      title1: "Pay it off",
      title2: "and own it.",
      lead: "For organisations that want the unit as their own asset, with the total over the whole contract known before you decide",
      kicker: "Rent-to-own",
      perMonthLabel: "Per month",
      times: "× {months} months",
      down: "Down payment {deposit} (companies)",
      total: "Total over the contract {total} · {cashLabel}",
      cabinet: "Add a wall cabinet +{price}, included in the instalment contract",
      training: "Includes {perk}",
      owner: "Once paid off, the unit is yours",
      cta: "Request rent-to-own terms",
      buyKicker: "Buy outright",
      buyTitle: "Pay once",
      buyFrom: "From",
      buyUnit: "ex VAT",
      buyLines: ["Compare Y0 / Y8 / Y2", "Delivery, installation and usage training", "Tax invoice available"],
      buyCta: "See models and purchase prices",
      notePost:
        " · Once the contract is paid in full, the unit belongs to the hirer. Service and tax terms are confirmed in the quotation · ",
      noteLink: "Read the sample rent-to-own contract",
    },
    faq: {
      eyebrow: "BEFORE YOU DECIDE",
      title: "Questions about renting.",
      terms: "Read the full rental terms",
    },
    form: {
      eyebrow: "LET’S PLAN",
      title1: "Tell us the date and place",
      title2: "and our team will help you choose a plan.",
      lead: "Leave your number for a call back, or send the details of your site through the form",
      full: "Fill in the detailed form ↗",
      compare: "Compare models to buy",
      miniTitle: "Leave your number and we will call you back",
    },
    lead: {
      title: "Ready to rent an AED for your site?",
      description: "Our team will summarise the plan, price, deposit and total cost before you decide",
    },
    faqs: {
      minDays: {
        question: "What is the minimum rental, and how long can I rent for?",
        answer:
          "You can rent from 1 day ({firstDay}) up to an annual contract (for daily rental of 1–{maxDays} days, message us on LINE to check availability and confirm the event-pack terms). There are also packs of 3 days at {weekend} · 14 days at {fortnight} · continuous use for {flexMin}–11 months at {flexMonthly}/month, and a 3-year contract is {pct}% off",
      },
      credit: { question: "If I rent short term and then want an annual contract, do I get a discount?" },
      deposit: {
        question: "How much deposit do I need to pay?",
        answer:
          "Daily (1–{maxDays} days): a card hold of {cardHold} or {cash} cash · weekly / 14 days: {cash} cash · monthly: {month} · annual: {annual}. The deposit is refunded in full when the unit is returned complete and in good condition",
      },
      expense: { question: "Can a flat rental be treated as a company expense?" },
      rentVsBuy: {
        question: "What is the difference between renting and rent-to-own?",
        answer: "With a rental plan you return the unit at the end of the contract; with rent-to-own you pay for {months} months and then the unit is yours",
      },
    },
  },
  terms: {
    meta: {
      title: "AED rental terms — deposit, late return, cancellation and damage",
      description:
        "Rental terms for every Jia Raksa AED rental plan: deposit, late return, early cancellation, renewal, replacement units, and compensation for damage or loss.",
    },
    breadcrumb: { home: "Home", rental: "AED rental", terms: "Rental terms" },
    hero: {
      eyebrow: "RENTAL TERMS",
      title: "Rental terms.",
      description: "Every plan on one page. Know before you rent when the deposit is refunded, what a late return costs, whether you can cancel, and who is responsible if the unit is damaged",
      plans: "See rental plans and prices",
      line: "Request the actual contract on LINE {id}",
    },
    glance: {
      eyebrow: "AT A GLANCE",
      title1: "Compare the terms",
      title2: "of every plan.",
      lead: "The rent and deposit for each plan are on the rental page. All prices are ex VAT",
      colTopic: "Topic",
      colShort: "Short term (event / 1 month)",
      colFlex: "FLEX",
      colAnnual: "Annual",
      noteSuffix: " · No charge for failure under normal use",
    },
    full: {
      eyebrow: "FULL TERMS",
      title1: "The full rental",
      title2: "contract clauses.",
      lead: "The rental contract is made between Jia Raksa Co., Ltd. (the lessor) and the lessee. For the event plan, a signed quotation may be used in place of the full contract",
      notePre:
        "This document is a sample for consideration. The binding terms are those of the signed contract or quotation · Want to own the unit? ",
      noteLink: "See the sample rent-to-own contract",
    },
    lead: {
      title: "Ready to rent, or want your procurement team to review the contract first?",
      description: "Send the plan you are interested in and the number of units, and our team will issue a quotation with the actual contract",
    },
  },
  contract: {
    meta: {
      title: "Sample AED rent-to-own contract — the terms before you sign",
      description:
        "Read Jia Raksa's sample AED rent-to-own contract before you decide: down payment, instalments, ownership, warranty, default and the documents required.",
    },
    breadcrumb: { home: "Home", rental: "AED rental", contract: "Sample rent-to-own contract" },
    hero: {
      eyebrow: "RENT-TO-OWN CONTRACT",
      title: "Sample rent-to-own contract.",
      description:
        "Read all the terms before you decide. The figures in this sample are for the Y8 at the price on the website; for other models or an added cabinet, our team will calculate them in the quotation",
      line: "Request the actual contract on LINE {id}",
      prices: "See rent-to-own prices for every model",
    },
    glance: {
      eyebrow: "AT A GLANCE",
      title1: "The terms",
      title2: "on one page.",
    },
    summary: {
      asset: { k: "Property", v: "AED, {model} · a wall cabinet +{cabinet} can be included in the contract" },
      down: { k: "Down payment (on the contract date)", v: "{deposit} + VAT" },
      monthly: { k: "Instalment", v: "{monthly} × {months} months + VAT" },
      total: { k: "Total hire-purchase price", v: "{total} + VAT ({withVat} including VAT)" },
      ownership: { k: "Ownership", v: "Passes to the hirer immediately on payment in full, at no additional cost" },
      warranty: { k: "Unit warranty", v: "{years} years" },
      care: { k: "Unit care", v: "Built-in GPS; location and readiness checked online 24 hours throughout the contract · our team visits the site when the system raises an alert" },
      training: { k: "Free training" },
      guarantor: { k: "Guarantor", v: "1 director authorised to sign" },
    },
    schedule: {
      title: "Sample payment schedule",
      colInstalment: "Instalment",
      colPrice: "Hire-purchase price",
      colVat: "VAT 7%",
      colTotal: "Total payable",
      down: "Down payment (on the contract date)",
      monthly: "Instalments 1–{months} (monthly)",
      total: "Total over the contract",
    },
    full: {
      eyebrow: "FULL TERMS",
      title1: "The full contract",
      title2: "clauses.",
      lead: "The contract is made between Jia Raksa Co., Ltd. (the hire-purchase lessor) and the hirer, a juristic person, in two copies, signed in the presence of witnesses",
    },
    paperwork: {
      eyebrow: "PAPERWORK",
      title1: "Documents",
      title2: "to prepare.",
      lead: "Have these ready on the day of the contract. Our team sends the actual contract for you to review in advance of signing",
      notePre:
        "This document is a sample for consideration only. The binding terms are those of the contract signed by the parties; the price and details of the property will be stated in the quotation and the actual contract · ",
      noteLink: "See rent-to-own prices",
    },
    lead: {
      title: "Want the actual contract to review first?",
      description: "Send your company name and the model you are interested in, and our team will issue a quotation and a draft contract for your procurement or legal team to review",
    },
  },
  subscription: {
    meta: {
      title: "Complete AED care service (Safety Care) — from {price}/month",
      description:
        "A complete AED care service for organisations (Safety Care) — including an AED, a HeartSave Y8 GPS at every tier, Cloud Dashboard, battery/pad expiry alerts, replacement units and staff training. Choose from 3 tiers: STANDARD / PRO / ELITE.",
      ogTitle: "Complete AED care service (Safety Care) | JiaAED",
      ogDescription:
        "Safety Care — an AED care service that includes the unit, a care team, a GPS system and a Cloud Dashboard, so you can be confident your unit is ready to use.",
    },
    hero: {
      eyebrow: "Safety Care — complete AED care service",
      title: "An AED care system\nready for use throughout the contract.",
      description:
        "\"Having a unit is not the same as having a unit that is ready to use\" — we look after readiness throughout the contract, and track the status of the unit through an online system",
      quote: "Request a quote",
      compare: "Compare models and prices",
    },
    breadcrumb: { home: "Home", subscription: "Complete-service rental (Safety Care)" },
    figcaption:
      "A per-unit data screen from the live system — our team sees the electrode-pad and battery expiry dates of every unit · ",
    figcaptionLink: "See the online unit-checking system",
    benefits: [
      { icon: "📡", title: "GPS + Cloud Dashboard", desc: "See the location and status of every unit on one screen, according to the data the unit reports ({tiers} tiers)" },
      { icon: "🔔", title: "Automatic alerts", desc: "The system alerts us when a battery or electrode pads are nearing expiry, and our team arranges the replacement" },
      { icon: "♻️", title: "A replacement unit if it fails", desc: "A replacement unit is sent within 24–48 hours according to the service level in the contract" },
      {
        icon: "🎓",
        title: "On-site staff training",
        desc: "Our BLS Instructor team teaches AED + CPR to your staff (PRO/ELITE are taught on site · STANDARD takes the Mini Course at The Street)",
      },
    ],
    priceNote:
      "* Price per month, ex VAT · STANDARD is paid annually at {annual} (average ~{monthly}/month) · 1-year contract · deposit {deposit} (refunded at the end of the contract)",
    matrix: {
      colItem: "Item",
      perMonth: "/month",
      choose: "Choose this plan",
    },
    gps: {
      badge: "📍 AED + GPS",
      title: "Know the location and status of every AED",
      subtitle:
        "The network-enabled HeartSave Y8 (GPS 4G) sends the unit's location and status to the system, according to the data the unit reports",
      imageAlt: "AED with a GPS tracking system",
    },
    cloud: {
      badge: "☁️ Cloud Monitoring",
      title: "Rent an AED with a Cloud Dashboard",
      subtitle:
        "Our team checks the self-test results and battery/pad status of every unit through the online system, then arranges a fix before the day it is needed",
      link: "See the live system screens our team uses to check units →",
      caption: "A live-system screen as of {date} (not live data) · customer data and per-unit locations have been blurred",
    },
    rentVsBuy: {
      title: "Rent or buy outright: which is better value for an organisation?",
      cta: "See the options to buy outright / rent-to-own →",
      colDimension: "Topic",
      colRent: "AED rental (subscription)",
      colBuy: "Buy an AED outright",
      rentLabel: "AED rental",
      buyLabel: "Buy outright",
    },
    form: {
      title: "Request a quote for an AED care service for your organisation",
      subtitle: "Let us design an AED care programme that suits your organisation",
      morePre: "Want to specify the number of units or details of your organisation? ",
      moreLink: "Request the full quote form →",
    },
    faqTitle: "Frequently asked questions — complete AED care service",
    finalCta: {
      text: "Let us help assess how many AEDs suit your organisation",
      button: "💬 Free expert advice",
    },
  },
};
