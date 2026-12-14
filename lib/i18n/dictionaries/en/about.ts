import type { about as ThAbout } from "../th/about";

export const about: typeof ThAbout = {
  meta: {
    title: "About JiaAED and Jia Raksa",
    description:
      "The Jia Raksa team looks after AEDs for organisations, with help choosing devices, installation and CPR training",
  },
  hero: {
    eyebrow: "ABOUT JIAAED",
    title: "Ready to use, because someone looks after it.",
    description:
      "Jia Raksa helps organisations from choosing an AED and its installation points through to training the people who will use it and after-sales care.",
    ctaStory: "Get to know us",
    ctaTalk: "Talk to the team",
  },
  story: {
    photoAlt: "Jia Raksa team teaching CPR and AED use",
    eyebrow: "WHO WE ARE",
    title1: "Looking after you from selection",
    title2: "to truly ready to use.",
    body: "We help teams choose the device that fits their use and know how to use it when they need to help someone.",
    steps: [
      { n: "01", title: "Choose and source the device", text: "Compare models by location, budget and number of installation points" },
      { n: "02", title: "Delivery, installation and training", text: "We help place the unit where it is easy to grab" },
      { n: "03", title: "Ongoing care", text: "Rental options and care services per the plan agreed" },
    ],
  },
  explore: {
    eyebrow: "EXPLORE SERVICES",
    title: "Start with what you need.",
    buy: {
      title: "Buy an AED",
      text: "Compare HeartSave Y0, Y8 and Yuwell HeartSave Y2 with starting prices",
      link: "See models and prices ↗",
    },
    rental: {
      title: "Rent or rent-to-own",
      text: "Choose the term and cost structure that suits your site",
      link: "See rental plans ↗",
    },
    training: {
      title: "CPR & AED training",
      text: "Hands-on practice with our team at your location",
      link: "See courses ↗",
    },
  },
  lead: {
    title: "Let our team help plan your AED.",
    description: "Send the type of venue and the number of installation points, and the team will recommend suitable options.",
  },
};
