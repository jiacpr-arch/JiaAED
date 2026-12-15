import { describe, expect, it } from "vitest";
import { PRICE_ON_REQUEST, Y8_ON_REQUEST_NOTE, primedicModels, yuwellGpsAed } from "@/lib/aed/primedic";
import {
  AED_CONTRAINDICATIONS,
  AED_INTENDED_USE,
  AED_MANUAL_REF,
  AED_WARNINGS,
  DEVICE_AD_WARNING,
  PRIMEDIC_REGULATORY,
  jiaaedAdLicenseLine,
} from "@/lib/aed/regulatory";
import { RENTAL_PRICES } from "@/lib/aed/rental-prices";
import { subscriptionMatrix, subscriptionTiers } from "@/lib/aed/subscription";
import { trustStats, trustedBy } from "@/lib/aed/trust";
import { tierBullets, tierText } from "./catalog";
import en from "./dictionaries/en";
import th from "./dictionaries/th";
import { money, tpl } from "./format";
import { footerDeviceLine, regulatoryDisclaimer } from "./regulatory-text";

// The Thai dictionary holds literals; these tests pin the ones that mirror a data module, so the two can't drift
// (and so the Thai site stays byte-identical to what it rendered before i18n).
describe("Thai dictionary mirrors the data modules", () => {
  const c = th.common;

  it("regulatory texts", () => {
    expect(c.regulatory.deviceAdWarning).toBe(DEVICE_AD_WARNING);
    expect(c.regulatory.intendedUse).toBe(AED_INTENDED_USE);
    expect(c.regulatory.contraindications).toBe(AED_CONTRAINDICATIONS);
    expect(c.regulatory.warnings).toBe(AED_WARNINGS);
    expect(c.regulatory.manualRef).toBe(AED_MANUAL_REF);
    expect(c.regulatory.importer).toBe(PRIMEDIC_REGULATORY.importer);
    expect(c.regulatory.advertiser).toBe(PRIMEDIC_REGULATORY.advertiser);
  });

  it("registration disclaimer and footer line are rebuilt exactly", () => {
    expect(regulatoryDisclaimer(c.regulatory, "th")).toBe(PRIMEDIC_REGULATORY.disclaimer);
    expect(footerDeviceLine(c.footer, c.regulatory)).toBe(
      `เครื่อง AED HeartSave Y0 / Y2 / Y8 / Y8 GPS · อย. ${PRIMEDIC_REGULATORY.fda} · ${jiaaedAdLicenseLine()}`,
    );
  });

  it("trust stats and price-on-request / Y8 notes", () => {
    expect(c.trust.stats).toEqual(trustStats);
    expect(c.trust.trustedBy).toBe(trustedBy);
    expect(c.catalog.priceOnRequest).toBe(PRICE_ON_REQUEST);
    expect(c.catalog.y8Note).toBe(Y8_ON_REQUEST_NOTE);
  });

  it("subscription tiers, matrix labels and values", () => {
    for (const t of subscriptionTiers) {
      const tt = tierText(c.catalog, t, money(RENTAL_PRICES.annual, "th"));
      expect(tt.bestFor, t.id).toBe(t.bestFor);
      expect(tt.badge, t.id).toBe(t.badge);
      expect(tt.specialNote, t.id).toBe(t.specialNote);
    }
    for (const row of subscriptionMatrix) {
      expect(Object.keys(c.catalog.matrixFeatures), row.feature).toContain(row.feature);
      for (const v of Object.values(row.values)) {
        if (typeof v === "string") expect(Object.keys(c.catalog.matrixValues), v).toContain(v);
      }
    }
  });

  it("model and GPS wording", () => {
    for (const m of primedicModels) {
      expect(c.catalog.models[m.id]).toEqual({ summary: m.summary, keyDiff: m.keyDiff, bestFor: m.bestFor });
    }
    expect(c.catalog.gps.description).toBe(yuwellGpsAed.description);
    expect(c.catalog.gps.features).toEqual(yuwellGpsAed.features);
    expect(c.catalog.recommended).toBe(primedicModels.find((m) => m.id === "primedic-y2")!.badge);
  });
});

describe("English catalog", () => {
  it("covers every matrix feature and value", () => {
    for (const row of subscriptionMatrix) {
      expect(en.common.catalog.matrixFeatures[row.feature as keyof typeof en.common.catalog.matrixFeatures], row.feature).toBeTruthy();
      for (const v of Object.values(row.values)) {
        if (typeof v === "string") expect(en.common.catalog.matrixValues[v as keyof typeof en.common.catalog.matrixValues], v).toBeTruthy();
      }
    }
  });

  it("covers every model id", () => {
    for (const m of primedicModels) expect(en.common.catalog.models[m.id].summary).toBeTruthy();
  });

  it("tier bullets read naturally and keep the Thai selection rule", () => {
    const thBullets = tierBullets(th.common.catalog, "managed-basic");
    const enBullets = tierBullets(en.common.catalog, "managed-basic");
    expect(enBullets).toHaveLength(thBullets.length);
    expect(enBullets).toContain("On-site check: 1 visit/year");
    expect(thBullets).toContain("ตรวจเช็กหน้างาน: 1 ครั้ง/ปี");
  });

  it("English disclaimer carries the same registration number and the English date", () => {
    const text = regulatoryDisclaimer(en.common.regulatory, "en");
    expect(text).toContain(PRIMEDIC_REGULATORY.fda!);
    expect(text).toContain("31 Dec 2031");
    expect(text).toMatch(/no\. 2475\/2569 \(HeartSave Y0\/Y2\) and no\. 287\/2567 \(HeartSave Y8\)/);
  });
});

describe("format helpers", () => {
  it("tpl fills named placeholders and leaves unknown ones", () => {
    expect(tpl("LINE {id} / {x}", { id: "@jiaaed" })).toBe("LINE @jiaaed / {x}");
  });
  it("money uses ฿ in Thai and THB in English", () => {
    expect(money(39999, "th")).toBe("฿39,999");
    expect(money(39999, "en")).toBe("THB 39,999");
  });
});
