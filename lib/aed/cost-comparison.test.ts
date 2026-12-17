import { describe, expect, it } from "vitest";
import { comparisonCosts } from "./cost-comparison";
import { RENTAL_PRICES } from "./rental-prices";
import { primedicModels } from "./primedic";
import { sectorIds, sectorCopy, sectorPath, isSector } from "./home-sectors";

describe("published rate comparison",()=>{
  it("uses annual billing, not the rounded monthly rate",()=>{
    expect(comparisonCosts(3,1).rental).toBe(3*RENTAL_PRICES.annual);
  });
  it("applies documented quantity tiers and leaves purchase price fixed over years",()=>{
    expect(comparisonCosts(5,4).rental).toBe(5*4*RENTAL_PRICES.annual2to4Units);
    expect(comparisonCosts(1,5).annualRent).toBe(5*RENTAL_PRICES.annual5PlusUnits);
    expect(comparisonCosts(5,2).buyY0).toBe(2*primedicModels.find(m=>m.id==="primedic-y0")!.price);
    expect(comparisonCosts(2,10).buyY2).toBe(comparisonCosts(5,10).buyY2);
  });
  it("rejects non-whole and out-of-range inputs",()=>{
    for(const [y,n] of [[0,1],[6,1],[3,0],[1,101],[1,1.5],[NaN,1]]) expect(()=>comparisonCosts(y,n)).toThrow(RangeError);
  });
});
describe("sector routes",()=>{
  it("has unique paths, content in every locale and rejects unknown segments",()=>{
    expect(new Set(sectorIds.map(sectorPath)).size).toBe(sectorIds.length);
    expect(isSector("unknown")).toBe(false);
    for(const id of sectorIds) for(const lang of ["th","en","zh"] as const) {
      expect(isSector(id)).toBe(true);
      expect(sectorCopy(lang,id).checks).toHaveLength(3);
      expect(sectorCopy(lang,id).description.length).toBeGreaterThan(20);
    }
  });
});
