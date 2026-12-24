import { describe, expect, it } from "vitest";
import { CLIP_SALES_LINE, clipFromQuery, clipLineTarget, rememberClip } from "./clip-visitor";

function memoryStore() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  };
}
const CLIP = "?utm_source=line&utm_medium=broadcast&utm_campaign=jia1669_clips&utm_content=ep05";

describe("clip visitors", () => {
  it("recognises only the clip campaign", () => {
    expect(clipFromQuery(CLIP)).toBe("ep05");
    expect(clipFromQuery("?utm_campaign=jia1669_clips")).toBe("unknown");
    expect(clipFromQuery("?utm_source=line&utm_campaign=other")).toBeNull();
    expect(clipFromQuery("")).toBeNull();
  });

  it("keeps the clip on later pages and drops it for a newer campaign", () => {
    const store = memoryStore();
    rememberClip(CLIP, store);
    rememberClip("", store);
    expect(store.getItem("jiaaed_clip")).toBe("ep05");
    rememberClip("?utm_campaign=google_brand", store);
    expect(store.getItem("jiaaed_clip")).toBeNull();
  });

  it("sends clip visitors to sales, everyone else and order pages to the OA", () => {
    expect(clipLineTarget("ep05", "/aed/rental")).toBe(CLIP_SALES_LINE);
    expect(clipLineTarget(null, "/aed/rental")).toBeNull();
    expect(clipLineTarget("ep05", "/aed/checkout/success")).toBeNull();
  });
});
