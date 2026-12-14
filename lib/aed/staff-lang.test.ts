import { describe, expect, it } from "vitest";
import { staffLangNote, staffLangTag } from "./staff-lang";

describe("staff notification language flags", () => {
  it("Thai (or unknown) has no flag", () => {
    expect(staffLangNote("th")).toBeNull();
    expect(staffLangNote(undefined)).toBeNull();
    expect(staffLangTag("th")).toBeNull();
    expect(staffLangTag(undefined)).toBeNull();
  });
  it("English keeps the exact wording staff always saw", () => {
    expect(staffLangNote("en")).toBe("EN — ตอบเป็นภาษาอังกฤษ");
    expect(staffLangTag("en")).toBe("🌐 EN");
  });
  it("Chinese is flagged ZH", () => {
    expect(staffLangNote("zh")).toMatch(/^ZH — /);
    expect(staffLangTag("zh")).toBe("🌐 ZH");
  });
});
