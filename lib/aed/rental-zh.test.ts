import { describe, expect, it } from "vitest";
import { subscriptionMatrix } from "./subscription";
import { rentalTermsTable, rentalContractClauses } from "./rental-terms";
import { sampleContractClauses, sampleContractDocuments } from "./rent-to-own-contract";
import { rentalAdvantages } from "./ecosystem";
import { gpsFeatures, dashboardFeatures } from "./gps";
import { monitoringSteps, monitoredItems, appFeatures } from "./monitoring-page";
import { PACKAGES, GPS_RENTAL_FAQS, QUOTE_NEEDS } from "./gps-rental-page";
import { subscriptionFaqCategories } from "./faqs";
import { rentalAdvantagesZh, subscriptionFaqCategoriesZh, subscriptionMatrixZh } from "./rental-zh";
import { rentalContractClausesZh, rentalTermsTableZh } from "./rental-terms-zh";
import { sampleContractClausesZh, sampleContractDocumentsZh } from "./rent-to-own-contract-zh";
import { dashboardFeaturesZh, gpsFeaturesZh } from "./gps-zh";
import { appFeaturesZh, monitoredItemsZh, monitoringStepsZh } from "./monitoring-page-zh";
import * as gpsZh from "./gps-rental-page-zh";

const THAI = /[฀-๿]/;

describe("Chinese rental / GPS / monitoring catalogue copy", () => {
  it("keeps the Thai matrix order and the same ✓ / – pattern", () => {
    expect(subscriptionMatrixZh.length).toBe(subscriptionMatrix.length);
    subscriptionMatrixZh.forEach((row, i) => {
      for (const id of Object.keys(row.values) as (keyof typeof row.values)[]) {
        expect(typeof row.values[id], `${row.feature} ${id}`).toBe(typeof subscriptionMatrix[i].values[id]);
        if (typeof row.values[id] === "boolean") expect(row.values[id]).toBe(subscriptionMatrix[i].values[id]);
      }
    });
  });

  it("mirrors the Thai lists item for item", () => {
    expect(rentalTermsTableZh.length).toBe(rentalTermsTable.length);
    expect(rentalContractClausesZh.map((c) => c.items.length)).toEqual(rentalContractClauses.map((c) => c.items.length));
    expect(sampleContractClausesZh.map((c) => c.items.length)).toEqual(sampleContractClauses.map((c) => c.items.length));
    expect(sampleContractDocumentsZh.length).toBe(sampleContractDocuments.length);
    expect(rentalAdvantagesZh.length).toBe(rentalAdvantages.length);
    expect(gpsFeaturesZh.length).toBe(gpsFeatures.length);
    expect(dashboardFeaturesZh.length).toBe(dashboardFeatures.length);
    expect(monitoringStepsZh.length).toBe(monitoringSteps.length);
    expect(monitoredItemsZh.length).toBe(monitoredItems.length);
    expect(appFeaturesZh.length).toBe(appFeatures.length);
    expect(gpsZh.PACKAGES_ZH.map((p) => [p.id, p.need, p.points.length])).toEqual(PACKAGES.map((p) => [p.id, p.need, p.points.length]));
    expect(gpsZh.GPS_RENTAL_FAQS_ZH.length).toBe(GPS_RENTAL_FAQS.length);
    expect(gpsZh.QUOTE_NEEDS_ZH.map((n) => n.id)).toEqual(QUOTE_NEEDS.map((n) => n.id));
    expect(subscriptionFaqCategoriesZh.length).toBe(subscriptionFaqCategories.length);
  });

  it("contains no Thai text", () => {
    const all = [
      subscriptionMatrixZh, rentalAdvantagesZh, subscriptionFaqCategoriesZh, rentalTermsTableZh, rentalContractClausesZh,
      sampleContractClausesZh, sampleContractDocumentsZh, gpsFeaturesZh, dashboardFeaturesZh, monitoringStepsZh,
      monitoredItemsZh, appFeaturesZh, gpsZh,
    ];
    for (const x of all) expect(THAI.test(JSON.stringify(x)), JSON.stringify(x).slice(0, 80)).toBe(false);
  });
});
