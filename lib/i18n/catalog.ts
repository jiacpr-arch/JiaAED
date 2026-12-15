import { subscriptionMatrix, type SubscriptionTier } from "@/lib/aed/subscription";
import type { Dictionary } from "./dictionaries/th";
import { tpl } from "./format";

type Catalog = Dictionary["common"]["catalog"];

/** Label of a tier in the page language (text from the dictionary; name/price stay in the data module). */
export function tierText(catalog: Catalog, tier: SubscriptionTier, annualLabel: string) {
  const t = catalog.tiers[tier.id];
  return {
    bestFor: t.bestFor,
    badge: t.badge,
    specialNote: t.specialNote ? tpl(t.specialNote, { annual: annualLabel }) : null,
  };
}

/** Up to six feature bullets for a tier, e.g. "On-site check: 1 visit/year" (same selection rule as the Thai page). */
export function tierBullets(catalog: Catalog, id: SubscriptionTier["id"]): string[] {
  return subscriptionMatrix
    .filter((row) => row.values[id] !== false)
    .slice(0, 6)
    .map((row) => {
      const label = catalog.matrixFeatures[row.feature as keyof Catalog["matrixFeatures"]] ?? row.feature;
      const v = row.values[id];
      if (v === true) return label;
      const value = catalog.matrixValues[v as keyof Catalog["matrixValues"]] ?? (v as string);
      const suffix = catalog.perYearSuffix;
      // Chinese labels take a full-width colon; Thai/English keep ": ".
      const sep = /[一-鿿]/.test(label) ? "：" : ": ";
      return `${label.endsWith(suffix) ? label.slice(0, -suffix.length) : label}${sep}${value}`;
    });
}
