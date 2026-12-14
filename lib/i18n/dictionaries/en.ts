import type { Dictionary } from "./th";

const en: Dictionary = {
  meta: {
    titleDefault: "JiaAED — AED Defibrillators for Sale and Rent · FDA Thailand Registered",
    titleTemplate: "%s · JiaAED",
    description:
      "Automated external defibrillators (AED) Yuwell / PRIMEDIC HeartSave — Y0, Y8, Y2 (recommended, colour ECG display) plus a built-in GPS Yuwell AED · Thai voice guidance",
    fdaSuffix: (fda: string) => ` · Thai FDA reg. ${fda}`,
    keywords: [
      "AED",
      "defibrillator",
      "Yuwell HeartSave Y2",
      "PRIMEDIC HeartSave",
      "PRIMEDIC Y0",
      "PRIMEDIC Y8",
      "Yuwell AED GPS",
      "AED price Thailand",
      "AED rental",
      "JiaAED",
      "Jia Raksa",
    ],
    authorName: "JiaAED by Jia Raksa",
    ogTitle: "JiaAED — Yuwell HeartSave Y2 and PRIMEDIC HeartSave AED",
    ogDescription:
      "Yuwell / PRIMEDIC HeartSave defibrillators in several models · Thai voice guidance · Thai FDA registered",
    ogImageAlt: "JiaAED — AED defibrillators for sale, rental and CPR training",
    twitterDescription:
      "Yuwell / PRIMEDIC HeartSave defibrillators · Thai voice guidance · Thai FDA registered",
  },
  languageSwitcher: {
    label: "Language",
    th: "TH",
    en: "EN",
    thName: "ภาษาไทย",
    enName: "English",
  },
};

export default en;
