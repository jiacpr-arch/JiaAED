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

/** Footer registration line, or the pending note while the registration isn't published. */
export function footerDeviceLine(footer: Footer): string {
  const r = PRIMEDIC_REGULATORY;
  if (!r.published) return r.pendingNote;
  const adLicense = JIAAED_AD_LICENSE ? tpl(footer.adLicenseNumber, { number: JIAAED_AD_LICENSE }) : footer.adLicenseBlank;
  return tpl(footer.deviceLine, { fda: r.fda ?? "", adLicense });
}
