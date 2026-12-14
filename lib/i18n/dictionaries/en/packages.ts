import type { packages as Th } from "../th/packages";

// English for the packages and ready-to-use sets pages. British spelling; prices are rendered as "THB n".
// Contract wording (ownership, cancellation, warranty) is translated faithfully — owner review recommended.
export const packages: typeof Th = {
  meta: {
    packages: {
      title: "AED + GPS packages — buy outright / rent-to-own / managed rental",
      description:
        "3 ways for an organisation to get an AED: Safety Premium (buy outright), Safety Start (rent-to-own) and Safety Care (complete managed rental), with GPS tracking, storage cabinets and training — free consultation",
      ogTitle: "AED + GPS packages for organisations | JiaAED",
      ogDescription: "Choose the AED safety package that suits your business — buy outright, rent-to-own, or a complete managed rental",
    },
    sets: {
      title: "Ready-to-use AED sets — device + cabinet + course, order online",
      description:
        "3 ready-to-use AED sets from {from} (ex VAT) — a Yuwell device with a wall cabinet, an online CPR & AED course and on-site training. Order and pay online right away, tax invoice available",
    },
  },
  shared: {
    training: "an on-site CPR & AED Mini Course for 5–7 people (2 hrs) in Bangkok",
    eligibility: "This down payment is for registered companies · individuals and small shops: ask about terms",
    ownershipNote:
      "The device remains the property of the company until paid in full. If two consecutive instalments are missed, the company may terminate the contract and take the device back",
    perMonth: "{amount}/month",
    rentToOwnNote: "Down payment {deposit} (registered company) + {monthly}/month × {months} months, then you own it",
    depositNote: "{deposit} (counted towards the price of the device) — {eligibility}",
    gpsUnit: "GPS unit {price}",
    kind: { buy: "Buy outright", "rent-to-own": "Rent-to-own", "managed-rental": "Managed rental" },
    ownerBadge: "Own it",
    bestFor: "Best for:",
    ask: "💬 Ask / request a quote",
    details: "View details →",
  },
  items: {
    "pkg-care": {
      nameLocal: "Complete managed rental",
      tagline: "A team looks after readiness for the whole contract",
      priceLabel: "From {amount}/month",
      priceNote: "Refundable deposit {deposit} · 1-year contract · choose a STANDARD/PRO/ELITE service level",
      deposit: "{deposit} (refunded in full when the contract ends and the device is returned in full condition)",
      features: [
        "Complete service — no need to look after the equipment yourself",
        "A team looks after the battery / pads / reports, plus a spare device if yours fails",
        "Return it when you no longer need it",
      ],
      bestFor: "Organisations that want a team to look after device readiness / short-term projects",
      badge: "Rent · recommended",
      imageAlt: "AED rental with complete service — PRIMEDIC HeartSave",
    },
    "pkg-start-y8": {
      nameLocal: "Rent-to-own",
      tagline: "Gentle instalments, then the device is yours — with a CPR feedback sensor",
      features: [
        "CPR feedback pads — voice prompts on compression rhythm and force during CPR",
        "Network connectivity (GPS 4G) — our team can see location and battery/pad status online, based on the data the device reports",
        "Low monthly instalments spread the investment",
        "Includes {training} (other provinces: ask us)",
        "After {months} months the device is yours with no extra cost",
      ],
      bestFor: "SMEs / new offices that want to own the device but have limited cash flow",
      imageAlt: "Rent-to-own Yuwell/PRIMEDIC HeartSave Y8 AED, built-in GPS model",
    },
    "pkg-start-y2": {
      nameLocal: "Rent-to-own · recommended model",
      tagline: "Pay monthly and get the model with a CPR quality display",
      features: [
        "Colour EKG screen — see CPR quality live (rate/depth/full recoil)",
        "Low monthly instalments spread the investment",
        "Includes {training} (other provinces: ask us)",
        "After {months} months the device is yours with no extra cost",
      ],
      bestFor: "Rescue units/clinics/organisations that want the recommended model with gentle instalments",
      badge: "Instalments · recommended model",
      imageAlt: "Yuwell/PRIMEDIC HeartSave Y2 with the lid open and the EKG screen",
    },
    "pkg-premium": {
      nameLocal: "Buy outright",
      tagline: "Full ownership of the device, paid in one go",
      priceLabel: "Cash {cash}",
      priceNote:
        "Cash {cash} (HeartSave Y0, cabinet not included) / with cabinet {cabinet} · credit/government price {credit} (for long credit terms) · upgrade to the built-in GPS model available ({gps}) · tax invoice available",
      features: [
        "The HeartSave Y0 AED is owned by your organisation",
        "Add a wall-mounted or floor-standing cabinet if you wish (with cabinet {cabinet})",
        "Upgrade to the built-in GPS model with online location/status tracking ({gps})",
        "Includes {training}, taught by our BLS Instructor team (other provinces: ask us)",
        "Training kit + after-sales service",
      ],
      bestFor: "Organisations with a capital (CAPEX) budget that want to own the device",
      imageAlt: "HeartSave Y0 AED",
    },
  },
  rentVsBuy: {
    dimensionHead: "Topic",
    rentHead: "Rent an AED (subscription)",
    buyHead: "Buy an AED outright",
    rentShort: "Rent an AED",
    buyShort: "Buy outright",
    rows: [
      {
        dimension: "Initial investment",
        buy: "Full payment up front (cash {cash} / credit-government {credit})",
        subscribe: "No large upfront payment",
      },
      {
        dimension: "Care and maintenance",
        buy: "Your organisation manages it",
        subscribe: "A team looks after it on a schedule",
      },
      {
        dimension: "Battery / pad expiry alerts",
        buy: "You have to track it yourself",
        subscribe: "Our team tracks and replaces them · email alerts at the {emailTiers} levels",
      },
      {
        dimension: "Staff training",
        buy: "The first training is included in the buy-outright package (Safety Premium) — after that you arrange it yourself / buy extra courses",
        subscribe: "Every level includes training — STANDARD attends a Mini Course at The Street · PRO/ELITE are taught on-site every year",
      },
      {
        dimension: "Best suited to",
        buy: "Organisations with a team that can look after the equipment themselves",
        subscribe: "Organisations that want continuity and professional care",
      },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    categories: [
      {
        category: "About the product and service",
        items: [
          {
            question: "What does your package include?",
            answer:
              "Every package includes an AED and after-sales service according to the package. You can add a standard storage cabinet — Training: Safety Premium and Safety Start include on-site CPR & AED training, while Safety Care trains staff according to the service level ({trainingByTier}) — GPS tracking is included in the Safety Care managed rental package at the {gpsTiers} levels, while with the Safety Premium buy-outright package you can upgrade to the built-in GPS model (ask for the price) — With Safety Premium and Safety Start you own the equipment, while Safety Care is a complete managed rental service.",
          },
          {
            question: "Why pair GPS with an AED?",
            answer:
              "The HeartSave Y8 network-connected model sends its location, self-test results and battery/electrode pad status to the PRIMEDIC CLOUD system, based on the data the device reports. Our team can therefore see every device across your organisation in one system and arrange to replace the battery/pads before they expire — it is not a continuous live tracking system and is not automatically connected to the 1669 emergency centre.",
          },
          {
            question: "Is training needed to use an AED?",
            answer:
              "Training is recommended — according to the device documentation, users should be trained in basic life support and AED use. The device gives step-by-step voice guidance, and training helps you perform CPR alongside using the device correctly — so the Safety Premium buy-outright package and the Safety Start rent-to-own package include on-site training, and the Safety Care managed rental package includes training at every level — {trainingByTier}",
          },
        ],
      },
      {
        category: "Price and payment",
        items: [
          {
            question: "How does the rent-to-own package (Safety Start) differ from ordinary rental?",
            answer:
              "With ordinary rental you keep paying rent and the equipment remains ours, but “rent-to-own” is a way of paying in instalments in order to own it — once you have paid in full under the contract (for example 18 months) the equipment becomes your organisation's asset with no extra cost. It spreads the investment, and you own the device when the instalments are complete.",
          },
          {
            question: "Are there hidden costs or additional maintenance fees?",
            answer:
              "The announced price already includes the basic service — Safety Premium and Safety Start include an initial check and the factory warranty, but there may be consumable costs (battery/electrode pads) when they expire in later years. Safety Care includes everything, covering maintenance, replacement of consumable parts and software updates, with no extra charges during the contract.",
          },
          {
            question: "Is instalment financing with a financial institution available?",
            answer:
              "Yes. For the Safety Premium package (buy outright) we can coordinate with partner financial institutions to offer instalment payments. Tell the sales team to receive the information and suitable interest rates.",
          },
        ],
      },
      {
        category: "Installation, use and service",
        items: [
          {
            question: "How long before the service can start?",
            answer:
              "After agreement and payment, delivery of the equipment and basic training can be scheduled within 3–5 working days. Installing cabinets or more complex systems may be considered case by case.",
          },
          {
            question: "What if the equipment has a problem — how do I get service?",
            answer:
              "There are several channels — phone support for basic problems, on-site service for problems that need a technician, and a spare device swap (in the Safety Care package) for urgent cases. Warranty details are stated clearly in the contract.",
          },
          {
            question: "Can I try or test the device before deciding?",
            answer:
              "Yes. We offer product demonstrations and trials at our office, or can arrange to come to your site, so you can see the quality and suitability before deciding.",
          },
        ],
      },
      {
        category: "Contract terms and other matters",
        items: [
          {
            question: "What happens if I want to cancel the contract midway (Safety Start / Care)?",
            answer:
              "Safety Start (rent-to-own): if you cancel midway, the down payment and instalments already paid are not refunded, and the equipment must be returned in good condition — {ownershipNote} · Safety Care (managed rental): you can give notice of cancellation when the annual contract term ends; the deposit is refunded after the equipment has been received in full and in perfect condition.",
          },
          {
            question: "What insurance or warranty is provided?",
            answer:
              "{warranty} on every new AED. Installation, training and other cover in some packages are as specified in the contract.",
          },
          {
            question: "Can I change packages in the future?",
            answer:
              "Yes — for example upgrading from Safety Care to Safety Start when you want to own the device, or adding AED and GPS units to your existing package. Contact the sales team for a new quote at any time.",
          },
        ],
      },
    ],
    warrantyLine: "Device warranty: {models} · GPS model {gps} years",
  },
  page: {
    breadcrumb: "AED packages",
    hero: {
      eyebrow: "Standard packages",
      title: "3 ways to get an AED\nfor your organisation.",
      description:
        "Buy outright, rent-to-own, or a complete managed rental service, with GPS tracking in one package",
      ctaCompare: "Compare models and prices",
    },
    priceNote: "Prices ex VAT · tax invoice available",
    footnote: "* Prices are starting prices and may change with the number of devices and the form of service — you can request a quote for your organisation",
    rentVsBuyTitle: "Rent or buy outright — which is better value?",
    careLink: "See the complete care packages (STANDARD / PRO / ELITE) →",
    photos: [
      { alt: "CPR and AED training at your organisation", caption: "Training by our BLS Instructor team, taught on-site" },
      { alt: "HeartSave Y8 GPS AED", caption: "HeartSave Y8 GPS — sends location and status to the system" },
      {
        alt: "PRIMEDIC CLOUD screen showing an overview of AED status (customer and location data blurred)",
        caption: "A real system screen — our team sees the status of every device",
      },
    ],
    equipment: {
      title: "Which device do these packages use?",
      subtitle:
        "Rental and rent-to-own use the HeartSave Y8 GPS (the HeartSave Y8 network-connected model + CPR feedback pads) · rent-to-own is also available with the HeartSave Y2 model with a screen",
      link: "See the detailed comparison of every model →",
    },
    lead: {
      title: "Request a quote / free expert advice",
      subtitle: "The team will get back to you within 24 hours.",
      fullQuestion: "Want to give your organisation's details?",
      fullLink: "Request a full quote →",
    },
    final: {
      text: "Interested in a package, or want help choosing — just message us",
      line: "💬 Free consultation on LINE {id}",
    },
  },
  sets: {
    hero: {
      eyebrow: "READY-TO-USE SETS",
      title: "We don't just sell a device — we sell life-saving readiness.",
      description:
        "An AED + wall cabinet + people who know how to use it, in one set, cheaper than buying separately. Order and pay online right away",
      ctaSets: "See the sets and prices",
      ctaQuote: "Request a quote for several devices",
    },
    section: {
      eyebrow: "CHOOSE YOUR SET",
      title: "Choose the right set.",
      text: "Every set includes an AED with Thai voice guidance, electrode pads and a battery · prices ex VAT (7% value added tax not included) · tax invoice available",
    },
    card: {
      recommended: "⭐ Recommended",
      fitsFor: "Best for {bestFor}",
      separately: "Bought separately",
      setPrice: "Set price",
      save: "Save {amount}",
      free: "free",
      lineOnline: "Ask on LINE before buying",
      lineOffline: "Order / request a quote on LINE",
      lineMessage: "Hello, I am interested in the {name} at {price} (ex VAT). Could you send me the details / a quote?",
    },
    note: "Prices ex VAT · 7% VAT is added automatically at payment · “Bought separately” is the sum of the normal selling prices of each device and accessory on this website (free extras not counted) · multiple sets / government agencies:",
    noteLink: "request a quote ↗",
    lead: {
      title: "Want to rent first, or pay monthly?",
      description: "We offer daily, monthly and yearly rental as well as rent-to-own — the team will help you choose what fits your budget",
    },
    parts: {
      machine: "{model} AED (pads + battery)",
      online: "Online CPR & AED course for {n} people (cpr.morroo.com)",
      sign: "AED location sign",
    },
    bundles: {
      "set-y0-start": {
        name: "Y0 Starter set",
        kicker: "Limited budget",
        bestFor: "Shops · small offices that want a ready-to-use AED",
        note: null,
      },
      "set-y2-ready": {
        name: "Y2 Ready-to-use set",
        kicker: "Recommended",
        bestFor: "Offices · schools · fitness centres · condominiums — wall-mounted, ready to grab",
        note: null,
      },
      "set-y2-org": {
        name: "Y2 Organisation set",
        kicker: "Both the device and the people",
        bestFor: "Factories · companies · agencies where staff must really be able to use it",
        note: "On-site training in Bangkok and the surrounding provinces · other provinces incur extra travel charges",
      },
    },
  },
};
