import { JIAAED_AD_LICENSE, PRIMEDIC_REGULATORY } from "@/lib/aed/regulatory";
import type { Locale } from "./config";
import { formatDate, tpl } from "./format";
import type { Dictionary } from "./dictionaries/th";

type Reg = Dictionary["common"]["regulatory"];
type Footer = Dictionary["common"]["footer"];

/** Registration/importer statement in the page language (Thai output equals PRIMEDIC_REGULATORY.disclaimer). */
export function regulatoryDisclaimer(reg: Reg, lang: Locale): string {
  const r = PRIMEDIC_REGULATORY;
  if (!r.published || !r.fda) return r.pendingNote;
  const licences = r.adLicenses
    .map((l) => tpl(reg.adLicenseItem, { number: l.number, covers: l.covers }))
    .join(reg.adLicenseJoiner);
  return tpl(reg.disclaimer, {
    fda: r.fda,
    validUntil: r.fdaValidUntil ? formatDate(r.fdaValidUntil, lang) : "",
    importer: reg.importer,
    licences,
    advertiser: reg.advertiser,
  });
}

/**
 * Ad licence(s) shown for jiaaed.com in the page language: its own licence once
 * issued (JIAAED_AD_LICENSE), else the held ฆพ. licences with short covers
 * ("ฆพ.2475/2569 (Y0/Y2) และ ฆพ.287/2567 (Y8)"). Thai output equals jiaaedAdLicenseLine().
 */
export function jiaaedAdLicences(reg: Reg): string {
  if (JIAAED_AD_LICENSE) return tpl(reg.adLicenseItemBare, { number: JIAAED_AD_LICENSE });
  return PRIMEDIC_REGULATORY.adLicenses
    .map((l) => tpl(reg.adLicenseItem, { number: l.number, covers: l.covers.replace(/^HeartSave\s+/, "") }))
    .join(reg.adLicenseJoiner);
}

/** Footer registration line, or the pending note while the registration isn't published. */
export function footerDeviceLine(footer: Footer, reg: Reg): string {
  const r = PRIMEDIC_REGULATORY;
  if (!r.published) return r.pendingNote;
  const adLicense = tpl(footer.adLicense, { licences: jiaaedAdLicences(reg) });
  return tpl(footer.deviceLine, { fda: r.fda ?? "", adLicense });
}
