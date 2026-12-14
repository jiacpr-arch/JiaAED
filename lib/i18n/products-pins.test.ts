import { describe, expect, it } from "vitest";
import { bundles } from "@/lib/aed/bundles";
import { packageFaqCategories } from "@/lib/aed/faqs";
import { RENT_TO_OWN_ELIGIBILITY, RENT_TO_OWN_OWNERSHIP_NOTE, acquisitionPackages } from "@/lib/aed/packages";
import {
  PRICE_ON_REQUEST,
  PRIMEDIC_REGULATORY,
  Y8_STATUS,
  modelChooser,
  primedicCertifications,
  primedicDiffSpecs,
  primedicModels,
  primedicSharedSpecs,
  yuwellGpsAed,
} from "@/lib/aed/primedic";
import { PACKAGE_TRAINING_PERK } from "@/lib/aed/promotion";
import { accessories } from "@/lib/aed/products";
import { rentVsBuy } from "@/lib/aed/subscription";
import th from "./dictionaries/th";
import en from "./dictionaries/en";
import { bundlePartLabel, certifications, diffSpecRows, packageFaqs, packageText, regLineText, rentVsBuyRows, sharedSpecs } from "./products";

// The Thai dictionaries hold literals; these tests pin the ones mirroring a data module so Thai output can't drift.
describe("Thai products / packages dictionaries mirror the data modules", () => {
  const p = th.products;
  const k = th.packages;
  const reg = PRIMEDIC_REGULATORY;

  it("shared specs, diff table and certifications", () => {
    expect(sharedSpecs(p.specs, reg)).toEqual(primedicSharedSpecs);
    expect(diffSpecRows(p.specs, p.shared, "th")).toEqual(primedicDiffSpecs);
    expect(certifications(p.certs, reg)).toEqual(primedicCertifications);
  });

  it("status words and GPS wording", () => {
    expect(p.shared.y8Status).toBe(Y8_STATUS);
    expect(th.common.catalog.priceOnRequest).toBe(PRICE_ON_REQUEST);
    expect(p.gps.keyDiff).toBe(yuwellGpsAed.keyDiff);
    expect(p.gps.bestFor).toBe(yuwellGpsAed.bestFor);
  });

  it("model chooser", () => {
    for (const c of modelChooser) {
      expect(p.chooser[c.id].title, c.id).toBe(c.title);
      expect(p.chooser[c.id].pick, c.id).toEqual(c.pick);
      expect(p.chooser[c.id].skip, c.id).toEqual(c.skip);
    }
  });

  it("accessories", () => {
    for (const a of accessories) {
      const t = (p.accessories as Record<string, { name: string; subtitle: string; description: string; features: string[] }>)[a.id];
      expect(t, a.id).toBeTruthy();
      expect(t.name, a.id).toBe(a.name);
      expect(t.subtitle, a.id).toBe(a.subtitle);
      expect(t.description, a.id).toBe(a.description);
      expect(t.features, a.id).toEqual(a.features);
    }
  });

  it("registration line", () => {
    const line = regLineText(p.reg, reg);
    if (reg.published && reg.fda) expect(line).toContain(reg.fda);
  });

  it("acquisition packages", () => {
    for (const pkg of acquisitionPackages) {
      const t = packageText(k, "th", pkg, PRICE_ON_REQUEST);
      expect(t.nameLocal, pkg.id).toBe(pkg.nameTh);
      expect(t.tagline, pkg.id).toBe(pkg.tagline);
      expect(t.priceLabel, pkg.id).toBe(pkg.priceLabel);
      expect(t.priceNote, pkg.id).toBe(pkg.priceNote);
      expect(t.deposit, pkg.id).toBe(pkg.deposit);
      expect(t.features, pkg.id).toEqual(pkg.features);
      expect(t.bestFor, pkg.id).toBe(pkg.bestFor);
      expect(t.badge, pkg.id).toBe(pkg.badge);
      expect(t.imageAlt, pkg.id).toBe(pkg.imageAlt);
    }
    expect(k.shared.training).toBe(PACKAGE_TRAINING_PERK);
    expect(k.shared.eligibility).toBe(RENT_TO_OWN_ELIGIBILITY);
    expect(k.shared.ownershipNote).toBe(RENT_TO_OWN_OWNERSHIP_NOTE);
  });

  it("rent vs buy table and package FAQ", () => {
    expect(rentVsBuyRows(k.rentVsBuy, "th")).toEqual(rentVsBuy);
    expect(packageFaqs(k, p.shared, th.common.catalog, "th")).toEqual(packageFaqCategories);
  });

  it("ready-to-use sets", () => {
    const modelName = (id: (typeof primedicModels)[number]["id"]) => primedicModels.find((m) => m.id === id)!.name;
    for (const b of bundles) {
      const t = k.sets.bundles[b.id];
      expect(t.name, b.id).toBe(b.name);
      expect(t.kicker, b.id).toBe(b.kicker);
      expect(t.bestFor, b.id).toBe(b.bestFor);
      expect(t.note, b.id).toBe(b.note);
      for (const part of b.parts) {
        expect(bundlePartLabel(part, k.sets.parts, p.accessories, modelName), `${b.id}: ${part.label}`).toBe(part.label);
      }
    }
  });
});

describe("English products / packages dictionaries", () => {
  it("English bundle parts resolve without Thai", () => {
    const modelName = (id: (typeof primedicModels)[number]["id"]) => primedicModels.find((m) => m.id === id)!.name;
    for (const b of bundles) {
      for (const part of b.parts) {
        expect(bundlePartLabel(part, en.packages.sets.parts, en.products.accessories, modelName)).not.toMatch(/[ก-๙]/);
      }
    }
  });
});
