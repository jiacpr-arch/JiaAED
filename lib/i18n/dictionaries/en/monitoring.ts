import type { monitoring as Th } from "../th/monitoring";

export const monitoring: typeof Th = {
  meta: {
    title: "Online AED monitoring — how our team keeps your unit ready",
    description: "AEDs cared for by Jia Raksa run an automatic self-test {interval} and send the result to the PRIMEDIC CLOUD system. Our team sees the battery, electrode-pad and self-test status of every unit and makes contact to fix any problem before the day it is needed.",
    ogTitle: "Jia Raksa online AED monitoring",
    ogDescription: "See the real system our team uses to check that every AED is ready",
  },
  snapshotBadge: "Screenshot as of {date} · not live data",
  breadcrumb: {
    home: "Home",
    rental: "AED rental",
    monitoring: "Online monitoring",
  },
  stats: {
    total: "All units",
    normal: "Normal",
    alert: "Alert",
  },
  hero: {
    eyebrow: "PRIMEDIC CLOUD · ONLINE MONITORING",
    title1: "Your AED is checked every day.",
    title2: "Our team sees the result for every unit.",
    description: "This page shows the real system the Jia Raksa team uses to look after customers' AEDs: the unit tests itself, sends the result to the online system, and our team makes contact to fix any problem before the unit is no longer ready for use.",
    how: "See how the checks work",
    screens: "See the real system screens",
  },
  how: {
    eyebrow: "HOW IT WORKS",
    title: "How we check your unit",
  },
  screens: {
    eyebrow: "REAL SYSTEM SCREENS",
    title: "See which units are ready and which need attention",
    description: "Screenshots from the PRIMEDIC CLOUD system of the group of units Jia Raksa looks after, with customer names, addresses, unit numbers and per-unit locations blurred.",
    mapTitle: "Overview of all units (AED map)",
    mapCaption: "Figures are as of the date shown and are not updated automatically. A unit showing Alert is one our team must follow up and fix.",
    deviceTitle: "Per-unit data",
    deviceCaption: "Model, manufacture date and the expiry dates of each unit's electrode pads and battery, used by our team to schedule replacements in advance.",
    gallerySnapshot: "screenshot as of {date}",
  },
  items: {
    eyebrow: "WHAT THE SYSTEM SHOWS",
    title: "The data our team sees for every unit",
    description: "There is no need to wait for someone to walk up and check the status light on the unit. Our team sees this information from the system and gets back in touch when something needs attention.",
  },
  app: {
    eyebrow: "MOBILE APP {app}",
    title: "People nearby can find the unit on the day it is really needed",
    description: "Besides our team seeing the status of each unit in the back office, installation points that are open to the public are also shown in PRIMEDIC's {app} app, so that people nearby can search for the closest AED and see the route to it.",
  },
  contact: {
    title: "Want our team to look after your units like this?",
    pre: "This service comes with the GPS-model AEDs in Jia Raksa's rental and care plans. See the plan details at ",
    rentalLink: "AED rental",
    mid: " and ",
    careLink: "AED care service",
    post: ", or ask our team to walk you through the real system.",
    line: "Message us on LINE {id}",
    phone: "Call {phone}",
  },
  form: {
    title: "Ask our team to show you the system",
    subtitle: "We will call you back within 24 hours.",
    submit: "Send",
  },
  footnote: {
    device: "AED HeartSave Y8 (With networking function) · {fda} · imported by {importer} · advertising licence {licence}",
    provider: " · unit care service provided by Jia Raksa Co., Ltd.",
  },
};
