import { RENTAL_PRICES } from "./rental-prices";
import { primedicModels } from "./primedic";

// The calculator compares published entry prices, not identical hardware or
// a binding offer. Standard rentals include GPS and managed services and are
// billed annually. Do not multiply the rounded monthly display price by 12.
export function comparisonCosts(years: number, units: number) {
  if (!Number.isInteger(years) || years < 1 || years > 5 || !Number.isInteger(units) || units < 1 || units > 100) {
    throw new RangeError("Expected 1–5 whole years and 1–100 whole units");
  }
  const rentPerUnit = units >= 5 ? RENTAL_PRICES.annual5PlusUnits : units >= 2 ? RENTAL_PRICES.annual2to4Units : RENTAL_PRICES.annual;
  const y0 = primedicModels.find(m => m.id === "primedic-y0")!.price;
  const y2 = primedicModels.find(m => m.id === "primedic-y2")!.price;
  return { annualRent: rentPerUnit * units, rental: rentPerUnit * units * years, buyY0: y0 * units, buyY2: y2 * units };
}
