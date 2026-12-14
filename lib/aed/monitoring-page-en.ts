// English sibling of the display copy in ./monitoring-page.ts. Same steps, items and screenshots; only the wording
// (and the alt text / captions) is translated. Nothing here is live data. Thai remains the source of truth.

import { CLOUD_GALLERY, CLOUD_SNAPSHOT, SELF_TEST_INTERVAL, type Screenshot } from "./monitoring-page";
import { tiersWith } from "./subscription";

// "every 24 hours" — the Thai interval is "ทุก 24 ชั่วโมง", so take the number from it rather than re-typing it.
export const SELF_TEST_INTERVAL_EN = `every ${SELF_TEST_INTERVAL.match(/\d+/)?.[0] ?? "24"} hours`;

export const monitoringStepsEn: { title: string; desc: string }[] = [
  {
    title: "The unit tests itself",
    desc: `The AED runs an automatic self-test ${SELF_TEST_INTERVAL_EN}, checking the battery, the electrode pads and the internal circuitry`,
  },
  {
    title: "Results are sent to the online system",
    desc: "Models with a GPS module send the self-test result, battery status and electrode-pad status to the PRIMEDIC CLOUD system",
  },
  {
    title: "Our team sees every unit on one screen",
    desc: "Normal units are separated from units with an alert at every installation point, with the battery and electrode-pad expiry dates of each unit",
  },
  {
    title: "We make contact and fix it before the day it is needed",
    desc: "When there is an alert, our team contacts the person responsible for the unit and arranges a battery or electrode-pad replacement, or sends a replacement unit, as the service terms provide",
  },
];

export const monitoredItemsEn: { title: string; desc: string }[] = [
  { title: "Latest self-test result", desc: "Passed (Normal) or a problem — viewable per unit" },
  { title: "Battery", desc: "Expiry date, time remaining, capacity percentage, temperature and voltage" },
  { title: "Electrode pads", desc: "Status and expiry date" },
  { title: "Installation point", desc: "Location on the map and the installation date record of every unit" },
];

export const DASHBOARD_ACCESS_NOTE_EN = `Organisations can view the Cloud Dashboard themselves on the ${tiersWith("ระบบควบคุม Cloud Dashboard")} tier · on other tiers our team monitors the system and informs you`;

export const CLOUD_SCREENSHOT_ALT_EN = `PRIMEDIC CLOUD map screen, overview of units: Normal ${CLOUD_SNAPSHOT.normal} · Alert ${CLOUD_SNAPSHOT.alert} (per-unit location pins and the account phone number have been blurred)`;
export const CLOUD_DEVICE_SCREENSHOT_ALT_EN =
  "PRIMEDIC CLOUD per-unit data screen for a Y8, showing the electrode-pad and battery expiry dates (the unit number, battery number and location have been blurred)";

// Same order as CLOUD_GALLERY.
export const CLOUD_GALLERY_EN: { alt: string; caption: string }[] = [
  {
    alt: `PRIMEDIC CLOUD satellite map, summary Normal ${CLOUD_SNAPSHOT.normal} · Alert ${CLOUD_SNAPSHOT.alert} (per-unit location pins and the account phone number have been blurred)`,
    caption: "AED map in satellite view — an overview of every installation point (per-unit locations blurred)",
  },
  {
    alt: "PRIMEDIC CLOUD unit installation records page, with installation date and time (customer names, addresses and unit numbers have been blurred)",
    caption: "Device installation — the installation record of every unit (customer name, address and serial number blurred)",
  },
];

export const APP_NAME_EN = "myAED Finder";
export const appFeaturesEn: { title: string; desc: string }[] = [
  { title: "Find a nearby AED", desc: "A map shows AED installation points, the number of units that are ready for use, and the distance from the user's location" },
  { title: "Navigate to the unit", desc: "Tap Start Navigation to open the route, and see the Location Guide for where in the building the unit is installed" },
  { title: "When the unit can be accessed", desc: "Shows the opening hours at which each installation point can be accessed" },
  { title: "A 1669 call button", desc: "Call an emergency ambulance from the app's home screen" },
];

export type GalleryEn = (Screenshot & { caption: string })[];
export const cloudGalleryLocalized = (): GalleryEn => CLOUD_GALLERY.map((g, i) => ({ ...g, ...CLOUD_GALLERY_EN[i] }));
