import type { products as Th } from "../th/products";

// English for the AED product pages. British spelling. Regulatory / medical sentences are translated faithfully
// from the Thai source — do not strengthen or soften them (owner review recommended before EN_PUBLISHED).
export const products: typeof Th = {
  meta: {
    index: {
      title: "Buy an AED — compare the Yuwell HeartSave Y2 and HeartSave Y0",
      description: "Compare the price and features of two AED models, with a team to help you choose and request a quote",
    },
    y2: {
      title: "Yuwell HeartSave Y2 AED at {price} — colour EKG screen, matches government procurement specs",
      description:
        "Yuwell HeartSave Y2 AED (You Too), our recommended model: colour EKG screen showing CPR quality live, {price} (ex VAT) or pay in instalments of {monthly}/month × {months} months · specifications that match government procurement documents · Thai FDA registered · CE / ISO 13485 · call 090-979-1212 or LINE {line}",
      ogTitle: "Yuwell HeartSave Y2 AED at {price} — colour EKG screen · buy outright or in instalments",
      ogDescription:
        "Recommended model with a colour EKG screen showing CPR quality live, specifications that match government procurement documents, Thai FDA registered — instalments of {monthly}/month × {months} months",
    },
    primedic: {
      title: "Yuwell HeartSave Y2 / PRIMEDIC HeartSave Y0 AED — compare models and prices",
      description:
        "Semi-automatic AEDs with Thai voice guidance — the recommended Yuwell HeartSave Y2 ({y2}) with CPR feedback pads and a colour screen showing CPR quality live, and the economy Y0 ({y0})",
    },
    compare: {
      title: "Compare AED Y0 / Y8 / Y8 GPS / Y2 — which model should you buy?",
      description:
        "Every model can deliver a shock and has Thai voice guidance; they differ in how much they help you perform CPR correctly — Yuwell HeartSave Y2 {y2} (feedback pads + live display) · HeartSave Y0 {y0} · Y8 {y8Status}",
    },
  },
  shared: {
    exVat: "ex VAT",
    yes: "Yes",
    optional: "With compatible feedback pads (not included)",
    y8Status: "no longer sold",
    years: "{n} years",
    wasPrice: "Previous price",
    home: "Home",
    askQuote: "Request a quote",
    compareModels: "Compare models and prices",
    recommendedStar: "⭐ Recommended",
    mini: {
      subtitle24h: "The Jia Raksa team will get back to you within 24 hours.",
    },
    lineMessages: {
      y2Quote: "Hello, I am interested in the Yuwell HeartSave Y2 AED (colour EKG screen) at {price}. Could you send me a quote?",
      y2Gov:
        "Hello, I am interested in the Yuwell HeartSave Y2 AED for organisational procurement. Could you send the procurement document pack (quotation / spec sheet / Thai FDA documents)?",
      y2Installment: "Hello, I am interested in the Yuwell HeartSave Y2 AED on a {months}-month instalment plan. Could you send me the details?",
    },
  },
  reg: {
    line: "Thai FDA {fda} · Ad licence no. {adLicense}",
    lineFdaOnly: "Thai FDA {fda}",
    adLicense: "Ad licence no. {number}",
    distributedBy: "distributed by {advertiser}",
  },
  certs: {
    fda: "Thai FDA",
    isoSub: "Medical device quality management system",
    ceSub: "European safety conformity",
  },
  gps: {
    keyDiff: "HeartSave Y8 with a network-connected module (GPS 4G) + CPR feedback pads",
    bestFor: "Multi-site organisations · teams that want to track device location and status through an online system",
  },
  specs: {
    fdaStandards: "ISO 13485 · CE · Thai FDA {fda}",
    shared: [
      { label: "Shock waveform", value: "Biphasic Truncated Exponential (BTE)" },
      { label: "Built-in ECG", value: "Single Channel ECG — automatic heart rhythm analysis" },
      { label: "Certified standards", value: "ISO 13485 · CE" },
      { label: "Resuscitation (CPR) guidelines", value: "Per AHA Guidelines 2010/2015" },
      { label: "Housing", value: "Rugged material with built-in carry handle, compact and easy to move" },
      { label: "Automatic self-test", value: "Every 24 hours (results stored for up to 3,650 tests)" },
      { label: "CPR voice guidance languages", value: "4 languages (Thai / English / Chinese / German)" },
      { label: "Status display", value: "Yes — backlit, easy to read even in the dark" },
      { label: "CPR compression metronome", value: "Yes" },
      { label: "Shock button (semi-automatic)", value: "Yes, on Y0 / Y8 / Y2" },
      { label: "Child mode button", value: "Yes" },
      { label: "Adult energy (default)", value: "200 → 300 → 360 J (escalating)" },
      { label: "Child energy (default)", value: "50 → 70 → 100 J" },
      { label: "Analysis to 200J charge ready", value: "≤ 5 seconds" },
      { label: "Analysis to 360J charge ready", value: "≤ 12 seconds" },
      { label: "Lid opened to 200J charge ready", value: "≤ 7 seconds" },
      { label: "Lid opened to 360J charge ready", value: "≤ 14 seconds" },
      { label: "Shocks per battery", value: "≥ 200 at 360J (NRL01C)" },
      { label: "Battery", value: "LiMnO₂ 12V 4.2Ah, disposable (non-rechargeable)" },
      { label: "Battery life", value: "At least {battery} years from the date of manufacture" },
      {
        label: "Data recording",
        value: "16GB SD card · ECG 10 hrs · Events 2,000 · Audio log 2 hrs · CPR data 10 hrs · Self-test 3,650",
      },
      { label: "Data transfer", value: "USB 2.0" },
      { label: "Electrode pads", value: "Disposable, for adults and children (aged 3 and over)" },
      { label: "Electrode pad life", value: "At least {pads} years from the date of manufacture" },
      { label: "Dimensions (W × D × H)", value: "22 × 9.7 × 29.6 cm" },
      { label: "Weight", value: "~2.5 kg (including the battery pack and pads)" },
      { label: "Shelf life", value: "10 years" },
    ],
    diff: {
      shockVoice: "Shock + step-by-step voice guidance in Thai",
      child: "Suitable for children (child mode button)",
      feedback: "Tells you whether compressions are firm/fast enough (CPR feedback pads)",
      live: "Screen showing compression rate / depth / chest release, live",
      ekg: "Colour screen showing the heart rhythm (EKG)",
      warranty: "Device warranty",
      price: "Price (ex VAT)",
      voiceOnly: "Voice prompts",
      voiceAndScreen: "Voice prompts + on screen",
    },
    table: {
      feature: "Feature",
      sharedHeading: "Specifications shared by all models",
      gpsLink: "See the GPS model and rent-to-own →",
      rentLink: "See the rental packages →",
    },
  },
  chooser: {
    "primedic-y2": {
      title: "Choose the Yuwell HeartSave Y2 ⭐ if…",
      pick: [
        "The people who will use it do not perform CPR often — you want the device to tell them whether they are compressing correctly",
        "Hospitals, training centres, rescue units, schools, fitness centres — you need CPR and EKG data on screen",
        "You need a specification document (TOR) for procurement",
      ],
      skip: ["Not necessary if your budget is very tight and your team already trains CPR regularly"],
    },
    "primedic-y0": {
      title: "Choose the HeartSave Y0 if…",
      pick: ["You want a ready-to-use AED on a limited budget", "Offices, shops and condominiums with people trained in CPR"],
      skip: ["Standard pads do not provide CPR feedback; the device supports compatible feedback pads. Confirm kit availability; the Y2 also has a CPR display."],
    },
    "yuwell-gps": {
      title: "Choose the Y8 GPS if…",
      pick: [
        "You have several branches/locations and need to know where each device is and whether it is ready",
        "Nobody walks round to check the device regularly — let our team check it online instead",
      ],
      skip: ["No CPR display screen — if you want to see compression quality on screen, choose the Y2"],
    },
    rent: {
      title: "Not ready to buy — renting is better if…",
      pick: [
        "You need it temporarily (events, projects) or you are not sure yet",
        "You do not want to look after the battery/pads yourself, or do not want a large upfront payment",
      ],
      skip: [],
    },
  },
  accessories: {
    "training-course": {
      name: "CPR & AED training course (on-site)",
      subtitle: "Training service · taught at your site",
      description:
        "Basic life support (CPR) and AED training taught at your site by instructors who have passed the BLS Instructor course. Starting price per class (up to ~20 people).",
      features: [
        "Instructors who have passed the BLS Instructor Course (international standard)",
        "Hands-on practice with real manikins + AED trainer",
        "Training certificates issued to participants",
        "Tax invoice available",
      ],
    },
    "training-kit": {
      name: "Training kit (AED Trainer)",
      subtitle: "Training equipment",
      description:
        "AED trainer for demonstrations and practice — it delivers no real shock — with reusable training pads. Suited to organisations that practise regularly.",
      features: [
        "Genuine product with reusable training pads",
        "Safe — no real shock, ideal for training",
        "Tax invoice available",
      ],
    },
    "cabinet-wall": {
      name: "Wall-mounted AED cabinet (with alarm)",
      subtitle: "Storage cabinet",
      description:
        "Standard wall-mounted cabinet for storing an AED, with an alarm that sounds when the cabinet is opened, so the device is easy to see and can be grabbed immediately in an emergency.",
      features: [
        "Alarm when the cabinet is opened",
        "Easy to install, highly visible",
        "Fits Yuwell / PRIMEDIC AEDs and common models",
      ],
    },
    "cabinet-floor": {
      name: "Floor-standing AED cabinet (stainless steel)",
      subtitle: "Storage cabinet",
      description:
        "Stainless steel floor-standing stand/cabinet for open areas or places where a wall mount is not possible. Movable and clearly visible.",
      features: [
        "Stainless steel — strong and durable",
        "Suited to open areas / lobbies / factories",
        "Can be repositioned",
      ],
    },
    "primedic-pad": {
      name: "PRIMEDIC HeartSave electrode pads",
      subtitle: "PRIMEDIC spare part / consumable",
      description: "Disposable electrode pads for the PRIMEDIC HeartSave (for adults and children)",
      features: [
        "Genuine PRIMEDIC",
        "For adults and children (aged 3 and over)",
        "Replace according to the expiry date printed on the pouch",
      ],
    },
    "primedic-battery": {
      name: "PRIMEDIC HeartSave battery pack",
      subtitle: "PRIMEDIC spare part",
      description: "Spare / replacement battery pack for the PRIMEDIC HeartSave",
      features: ["Genuine PRIMEDIC", "Disposable LiMnO₂", "Ready to use immediately"],
    },
  },
  ladder: {
    cards: {
      "primedic-y0": {
        sub: "Economy, good value",
        imageAlt: "PRIMEDIC HeartSave Y0 AED",
        yes: ["Can deliver a shock", "Thai voice guidance", "Suitable for children"],
        no: ["No feedback pads in the standard kit", "No tracking (GPS)", "No CPR display screen"],
        cta: "Request a quote",
      },
      "primedic-y8": {
        sub: "Model with feedback pads",
        callout: "Y8 = Y0 + Feedback",
        imageAlt: "PRIMEDIC HeartSave Y8 AED (no longer sold)",
        yes: [
          "Can deliver a shock",
          "Thai voice guidance",
          "CPR feedback pads (measure compression quality)",
          "Suitable for children",
        ],
        no: ["No tracking (GPS)", "No CPR display screen"],
      },
      "yuwell-gps": {
        sub: "Location-tracking model (GPS)",
        callout: "Y8 GPS = Y8 + tracking",
        imageAlt: "HeartSave Y8 GPS AED with location tracking",
        yes: [
          "Can deliver a shock",
          "Thai voice guidance",
          "CPR feedback pads",
          "Online tracking of device location and status (ready to use / battery / pads)",
          "Suitable for children",
        ],
        no: ["No CPR display screen"],
        cta: "Buy / rent-to-own / rent",
      },
      "primedic-y2": {
        sub: "Model with CPR display screen",
        callout: "⭐ Recommended",
        imageAlt: "Yuwell HeartSave Y2 AED with the lid open, showing the colour screen and electrode pads",
        yes: [
          "Can deliver a shock",
          "Thai voice guidance",
          "CPR feedback pads",
          "Colour screen showing CPR quality (depth / rate / chest release)",
          "Shows the heart rhythm (EKG)",
          "Suitable for children",
        ],
        no: [],
        cta: "View details",
      },
    },
    know: {
      title: "💡 Did you know? The Y0 · Y8 · Y8 GPS are the same device",
      text: "They differ only in “what comes with it” · The Y2 is a different device with a display screen",
      baseHeartSave: "HeartSave device",
      baseY2: "Yuwell HeartSave Y2 device (with screen)",
      standardPads: "Standard pads",
      feedbackPads: "CPR feedback pads",
      gpsTracking: "GPS tracking",
      footnote: "Y0 supports CPR feedback with compatible pads (not included). Ask the team about kit availability. Feedback pads are not sold separately, except as replacements for existing Y8 / Y8 GPS customers.",
    },
    fitsTitle: "{name} suits",
    fits: {
      y0: "Small organisations on a limited budget, with a team trained in CPR",
      y8gps: "Organisations with several installation points that want to monitor status and manage remotely — available to buy, rent-to-own or rent",
      y2: "Hospitals, training centres, rescue units, schools, fitness centres — anyone who wants CPR and EKG data on screen",
    },
  },
  lineup: {
    guideQuestion: "Which model?",
    guideReview: "Want to know whether the compressions are right (feedback pads + screen) →",
    guideBudget: "Limited budget →",
    guideMulti: "Multiple branches / online tracking →",
    tagY2: "⭐ Recommended · feedback pads + live CPR screen",
    tagY0: "Economy model",
    tagGps: "Built-in GPS",
    warranty: "Device warranty {n} years",
    differs: "What sets it apart",
    fitsFor: "Suited to:",
    ask: "💬 Ask about this model",
    exVat: "Prices ex VAT",
  },
  index: {
    hero: {
      eyebrow: "BUY / COMPARE / DECIDE",
      title: "The right AED for your site.",
      description:
        "See the differences in models, prices and the functions that matter on one page, before you talk to the team about installation and procurement",
      ctaCompare: "Compare models and prices",
      ctaSets: "Ready-to-use sets · buy online",
    },
    choose: {
      eyebrow: "CHOOSE YOUR MODEL",
      title: "How the models differ.",
      text: "Every model has voice guidance in Thai and a semi-automatic shock button. The main differences are the CPR assistance and what is shown on screen",
      fullCompare: "See the full comparison page ↗",
      priceNote:
        "Prices are ex VAT and may change with the equipment set and procurement terms. Request a quote to confirm the price and scope of service",
    },
    glance: {
      eyebrow: "AT A GLANCE",
      title: "How they differ — and which to buy.",
      compareHead: "Compared",
      rentLink: "See the rental packages",
      gpsLink: "See the GPS model and rent-to-own",
      docs: "See documents and specifications ↗",
      askLine: "Ask the team on LINE ↗",
    },
    accessories: {
      eyebrow: "COMPLETE THE SETUP",
      title: "Accessories and extra services.",
      text: "Choose a storage cabinet or training to suit the installation point and your team · or ",
      setsLink: "buy a ready-to-use set — cheaper than buying separately ↗",
      from: "From {price}",
      ask: "Ask and request a price ↗",
    },
    lead: {
      title: "Not sure which model to buy?",
      description: "Tell us the location, number of devices and a rough budget, and the team will help you shortlist the right model",
    },
  },
  y2: {
    breadcrumb: "Yuwell HeartSave Y2 AED",
    eyebrow: "Recommended model · colour EKG screen · You Too",
    h1a: "Yuwell HeartSave Y2 AED",
    h1b: "Automated external defibrillator",
    lead: "{keyDiff} — specifications that match government procurement documents, with a complete document pack: quotation / spec sheet / Thai FDA documents",
    installment: "Or pay in instalments of {priceLabel} × {months} months (down payment {deposit}), then own it",
    perMonth: "{amount}/month",
    ctaAsk: "Ask / request a quote",
    call: "Call {phone}",
    heroAlt: "Yuwell HeartSave Y2 AED with the lid open, showing the colour EKG screen and electrode pads",
    trust: {
      fda: "Thai FDA {fda}",
      ce: "CE / ISO 13485",
      invoice: "Tax invoice available",
      gov: "Government procurement supported",
    },
    why: { before: "Why the ", name: "Yuwell HeartSave Y2" },
    keyFeatures: [
      {
        title: "Colour EKG screen — see CPR quality live",
        desc: "Shows compression rate / depth / full recoil and the EKG waveform in real time, so you can correct your technique straight away",
      },
      { title: "Thai voice guidance", desc: "Step-by-step prompts (4 languages to choose from)" },
      {
        title: "Fast analysis, ready to shock within ≤ 5 seconds",
        desc: "Heart rhythm analysis to a 200J charge ready to shock within ≤ 5 seconds (per manufacturer data)",
      },
      { title: "For children and adults", desc: "Built-in child mode switch — children 50–100J / adults 200–360J" },
    ],
    gallery: {
      title: "Real product photos",
      alts: [
        "Yuwell HeartSave Y2 — lid open showing the EKG screen and electrode pads (recommended model)",
        "Yuwell HeartSave Y2 — electrode pads in the storage compartment inside the lid",
        "Yuwell HeartSave Y2 — the device with the lid open, ready to use",
      ],
    },
    gov: {
      eyebrow: "For government agencies / local administrations / hospitals",
      title1: "Government procurement specs, ",
      title2: "point by point",
      intro:
        "Compared with the general specification in procurement documents for basic life support equipment (AED), automated external defibrillators",
      evidencePrefix: "Yuwell HeartSave Y2: {evidence}",
      fdaPart: " · Thai FDA {fda}",
      cta: "📋 Request the procurement document pack (quotation / spec sheet / Thai FDA documents)",
      rows: [
        {
          spec: "Device including battery made of rugged material, with a built-in carry handle, compact, weighing no more than 3 kilograms",
          evidence: "Weight ~2.5 kg (including the battery pack and pads) · 22 × 9.7 × 29.6 cm · built-in carry handle",
        },
        {
          spec: "Can defibrillate both children and adults",
          evidence: "Child mode button — children 50→70→100J / adults 200→300→360J · pads suitable for children aged 3 and over",
        },
        {
          spec: "Analyses the electrocardiogram and advises on shock automatically, with a voice guidance system",
          evidence: "Single Channel ECG with automatic heart rhythm analysis · step-by-step CPR voice guidance · semi-automatic Shock button",
        },
        {
          spec: "Has an automatic readiness self-test every 24 hours",
          evidence: "Automatic self-test every 24 hours · results stored for up to 3,650 tests",
        },
        {
          spec: "Gives operating instructions as voice prompts in Thai",
          evidence: "Thai voice guidance (4 languages selectable: Thai / English / Chinese / German)",
        },
        {
          spec: "Device standards/registration, and the CPR guidelines the device follows",
          evidence: "CE · ISO 13485{fdaPart} · CPR voice prompts per AHA Guidelines 2010/2015 (per manufacturer documents)",
        },
        {
          spec: "Backlit digital display, easy to use even in the dark",
          evidence: "Backlit colour screen showing the EKG waveform + CPR quality live, easy to read even in the dark",
        },
        {
          spec: "Replaceable battery, with a power button and access to operating history",
          evidence: "Replaceable battery (LiMnO₂, genuine spares available) · history stored on a 16GB SD card, retrievable via USB",
        },
      ],
    },
    specsTitle: "Technical Data",
    showAllSpecs: "See all specifications ({n} items)",
    pay: {
      title: "Choose how to pay",
      subtitle: "Prices ex VAT · tax invoice available · government procurement supported",
      cashBadge: "Pay once",
      cashTitle: "Buy outright",
      save: "save",
      bullets: [
        "Own it immediately, a single payment",
        "Tax invoice / quotation issued",
        "Device warranty {n} years",
        "On-site CPR & AED training can be added (ask the sales team)",
        "Special prices for organisations / multiple units",
      ],
      askInstallment: "Ask about instalments",
    },
    certs: {
      title: "Standards and certifications",
      flyerAlt: "Yuwell HeartSave Y2 — official flyer showing advertising licence no. 2475/2569",
      flyerCaption: "Approved official flyer — advertising licence no. {number}",
      licenceLink: "📄 View the full medical device advertising licence no. {number} (for procurement teams)",
    },
    leadForm: {
      title: "📞 Leave your number to receive a Yuwell HeartSave Y2 quote",
    },
    faqTitle: "Frequently asked questions",
    final: {
      title: "Ready to ship, with full documentation — just ask",
      text: "Quotation / spec sheet / Thai FDA documents for organisational procurement · you can arrange to see the real device",
      line: "💬 Message us on LINE {id}",
    },
  },
  primedic: {
    breadcrumb: "Yuwell / PRIMEDIC HeartSave AED",
    hero: {
      eyebrow: "✨ Premium line",
      title: "Yuwell HeartSave Y2\nand HeartSave Y0.",
      description:
        "The Yuwell HeartSave Y2 has a colour screen showing compression rate, depth and chest recoil during CPR · every model is semi-automatic with Thai voice guidance",
    },
    heroImageAlt: "PRIMEDIC HeartSave with the lid open, with adult and child electrode pads",
    semiBefore: "Every model is ",
    semi: "semi-automatic",
    semiAfter: " (with a Shock button)",
    rowY2: "⭐ Recommended — colour EKG screen to see CPR quality live (rate/depth/full recoil)",
    rowY0: "Economy model — shock + Thai voice guidance (standard kit excludes feedback pads; no CPR display)",
    rowDetail: "See details of this model →",
    ask: "💬 Ask about price / launch date",
    whyTitle: "Why choose the Yuwell HeartSave Y2",
    whyPoints: [
      "An AED shock takes only a few seconds — the rest of the time is chest compressions",
      "People who do not perform CPR often tend to compress too shallowly or too fast without realising — the Y2 shows it on screen straight away so you can correct your technique mid-rescue",
      "The Y2 has both compression-measuring pads and a live display — about THB 10,000 more than the Y0, used over 4 years, which works out at under THB 7 a day",
      "Come and try compressions on a manikin and see the Y2 screen at JIA TRAINER CENTER, The Street Ratchada",
    ],
    whyLink: "See Yuwell HeartSave Y2 details →",
    regPrefix: "✅ PRIMEDIC HeartSave — {line}",
    flyerAlt: "Yuwell HeartSave Y2 — official flyer showing advertising licence no. 2475/2569",
    flyerCaption: "Approved official flyer — advertising licence no. 2475/2569",
    permitsLink: { title: "Advertising licence documents", text: "See the licence numbers and documents by model" },
    gallery: [
      "Yuwell HeartSave Y2 — lid open showing the EKG screen and electrode pads (recommended model)",
      "Yuwell HeartSave Y2 — electrode pads in the storage compartment inside the lid",
      "Yuwell HeartSave Y2 — summary of key features: colour screen, fast analysis and shock, suitable for adults and children",
      "PRIMEDIC HeartSave Y0 — official flyer showing advertising licence no. 2475/2569",
    ],
    permits: {
      title: "Medical device advertising licences (original)",
      view: "{covers} · view the full licence →",
    },
    ladder: {
      title: "How do the models differ?",
      subtitle: "Every model can deliver a shock and has Thai voice guidance — they differ in how much they help you perform CPR correctly",
      link: "See the full comparison page — which model to buy →",
    },
    lineup: {
      title: "Which model should you choose?",
      subtitle: "Choose to suit your use and budget — see what sets each model apart here",
    },
    specsTitle: "Detailed specification comparison — Y2 vs Y0",
    lead: {
      title: "Interested in the PRIMEDIC HeartSave?",
      subtitle: "Leave your number and the team will call back with the price and launch date",
      see: "See ",
      packagesLink: "AED + GPS packages",
      or: "or",
      careLink: "the complete AED care service",
    },
  },
  compare: {
    breadcrumb: { buy: "Buy an AED", compare: "Compare models" },
    hero: {
      eyebrow: "COMPARE / DECIDE",
      title: "Which AED should you choose?",
      description:
        "Every model can deliver a shock and has Thai voice guidance — they differ in how much they help you perform CPR correctly. See it all on one page",
      ctaQuote: "Request a quote",
      ctaLine: "Ask on LINE",
    },
    ladder: {
      eyebrow: "STEP BY STEP",
      title: "4 models, and how they differ.",
      text: "Y0 + feedback pads = Y8 · Y8 + tracking = Y8 GPS · Y2 = the model with a CPR and EKG display",
    },
    table: {
      eyebrow: "SIDE BY SIDE",
      title: "Point by point.",
      head: "Compared",
      y2Head: "Yuwell HeartSave Y2 ⭐ recommended",
      rows: {
        body: {
          label: "Device",
          y0: "HeartSave",
          y8: "HeartSave (same device as the Y0)",
          y2: "Yuwell HeartSave Y2 (model with a screen)",
          gps: "HeartSave Y8 + GPS module",
        },
        shock: "Shock + step-by-step voice guidance in Thai",
        child: "Suitable for children (child mode button)",
        pads: {
          label: "Pads included",
          y0: "Standard",
          y8: "CPR feedback",
          y2: "CPR feedback",
          gps: "CPR feedback",
        },
        feedback: {
          label: "Tells you whether compressions are firm/fast enough",
          y8: "Voice prompts",
          y2: "Voice prompts + on screen",
          gps: "Voice prompts",
        },
        live: "Screen showing compression rate / depth / chest release, live",
        ekg: "Colour screen showing the heart rhythm (EKG)",
        gps: "GPS location tracking + online device status check",
        tor: { label: "Specification document for procurement (TOR)", ask: "Ask us" },
        price: "Price (ex VAT)",
      },
    },
    who: {
      eyebrow: "WHICH ONE FOR YOU",
      title: "Which model to buy — or not.",
      rentLink: "See the rental packages",
      detailLink: "View details",
    },
    whyY2: {
      eyebrow: "WHY Y2",
      title1: "The shock takes only a few seconds.",
      title2: "The rest is chest compressions.",
      text: "People who do not perform CPR often tend to compress too shallowly or too fast without realising. The Y2 shows compression rate, depth and chest release on screen straight away, so you can correct your technique mid-rescue — about THB 10,000 more than the Y0, used over 4 years, which works out at under THB 7 a day",
      link: "See Yuwell HeartSave Y2 details ↗",
      imageAlt: "Yuwell HeartSave Y2 — colour screen guiding CPR in real time",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions.",
      items: [
        {
          q: "How do the Y0, Y8 and Y8 GPS differ?",
          a: "They are the same device and differ in the pads used — the Y0 uses standard pads, the Y8 uses CPR feedback pads that give voice prompts on compression force and rhythm, and the Y8 GPS is a Y8 with location tracking added. The plain Y8 is no longer sold: choose the Y2 if you want feedback, or the Y8 GPS if you want tracking.",
        },
        {
          q: "Can I buy feedback pads to use with a Y0?",
          a: "Y0 supports compatible CPR feedback pads, but the standard kit does not include them. Pads are not sold separately except as replacements for existing Y8 customers. Ask the team about kit options, or choose Y2 with included feedback pads and a built-in display.",
        },
        {
          q: "How does the Y8 GPS differ from the other models?",
          a: "The Y8 GPS is a Y8 (with CPR feedback pads included) with a GPS module added — our team can see its location and battery/pad status online. It suits organisations with several branches and has no CPR display screen like the Y2 · Available to buy outright or rent-to-own.",
        },
        {
          q: "I already have a Y8 — will it still be looked after?",
          a: "Yes, as normal — warranty, replacement pads and batteries, and inspection services all stay exactly the same.",
        },
        {
          q: "Not sure whether to buy — what should I do?",
          a: "You can rent first, by the day, month or year, with our team looking after the battery/pads — or come and try compressions on a manikin and see the Y2 screen at JIA TRAINER CENTER, The Street Ratchada.",
        },
      ],
    },
    lead: {
      title: "Still undecided?",
      description: "Tell us the location, number of people and a rough budget, and the team will help you choose a model or suggest renting",
    },
  },
};
