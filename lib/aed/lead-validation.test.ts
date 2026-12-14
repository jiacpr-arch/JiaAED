import { describe, it, expect } from "vitest";
import { isValidPhone, isValidEmail, clean, hashIp, isMissingLangColumn, parseLang } from "./lead-validation";

describe("isValidPhone", () => {
  it("accepts a normal Thai mobile number", () => {
    expect(isValidPhone("0812345678", 8)).toBe(true);
  });

  it("accepts numbers with separators and a country code", () => {
    expect(isValidPhone("+66 81-234-5678", 8)).toBe(true);
    expect(isValidPhone("(02) 123 4567", 8)).toBe(true);
  });

  it("rejects letters and stray symbols", () => {
    expect(isValidPhone("0812abc678", 8)).toBe(false);
    expect(isValidPhone("0812345678; DROP TABLE", 8)).toBe(false);
  });

  it("enforces the route-specific minimum length", () => {
    // full lead form requires 8+, partial capture allows 6+
    expect(isValidPhone("12345", 8)).toBe(false);
    expect(isValidPhone("123456", 6)).toBe(true);
    expect(isValidPhone("12345", 6)).toBe(false);
  });

  it("rejects anything past the max length", () => {
    expect(isValidPhone("1".repeat(21), 8)).toBe(false);
  });
});

describe("isValidEmail", () => {
  it("accepts well-formed addresses", () => {
    expect(isValidEmail("a@b.co")).toBe(true);
    expect(isValidEmail("first.last@example.co.th")).toBe(true);
  });

  it("rejects malformed addresses", () => {
    expect(isValidEmail("nope")).toBe(false);
    expect(isValidEmail("a@b")).toBe(false);
    expect(isValidEmail("a b@c.com")).toBe(false);
    expect(isValidEmail("@b.com")).toBe(false);
  });
});

describe("clean", () => {
  it("trims and returns the value", () => {
    expect(clean("  hi  ")).toBe("hi");
  });

  it("returns null for blank, whitespace, or non-strings", () => {
    expect(clean("")).toBeNull();
    expect(clean("   ")).toBeNull();
    expect(clean(null)).toBeNull();
    expect(clean(undefined)).toBeNull();
    expect(clean(12345)).toBeNull();
  });

  it("caps length at the max", () => {
    expect(clean("abcdef", 3)).toBe("abc");
  });
});

describe("hashIp", () => {
  it("returns null for a null ip", () => {
    expect(hashIp(null)).toBeNull();
  });

  it("produces a stable, truncated hash for the same ip", () => {
    const a = hashIp("1.2.3.4");
    const b = hashIp("1.2.3.4");
    expect(a).toBe(b);
    expect(a).toHaveLength(32);
  });

  it("produces different hashes for different ips", () => {
    expect(hashIp("1.2.3.4")).not.toBe(hashIp("5.6.7.8"));
  });
});

describe("parseLang (lead language)", () => {
  it('accepts "en" and defaults everything else to th', () => {
    expect(parseLang("en")).toBe("en");
    expect(parseLang("th")).toBe("th");
    for (const v of [undefined, null, "", "EN", "fr", 1, true, {}, ["en"]]) expect(parseLang(v)).toBe("th");
  });
  it('accepts "zh" (stored as-is); other Chinese spellings default to th', () => {
    expect(parseLang("zh")).toBe("zh");
    for (const v of ["ZH", "zh-Hans", "zh-CN", "cn", ["zh"]]) expect(parseLang(v)).toBe("th");
  });
});

describe("isMissingLangColumn (insert falls back before aed_leads_lang.sql is run)", () => {
  it("recognises Postgres and PostgREST missing-column errors that name lang", () => {
    expect(isMissingLangColumn({ code: "42703", message: 'column "lang" of relation "aed_leads" does not exist' })).toBe(true);
    expect(isMissingLangColumn({ code: "PGRST204", message: "Could not find the 'lang' column of 'aed_leads' in the schema cache" })).toBe(true);
  });
  it("ignores other errors, including a missing column that isn't lang", () => {
    expect(isMissingLangColumn(null)).toBe(false);
    expect(isMissingLangColumn({ code: "23505", message: "duplicate key value" })).toBe(false);
    expect(isMissingLangColumn({ code: "42703", message: 'column "fbclid" of relation "aed_leads" does not exist' })).toBe(false);
    expect(isMissingLangColumn({ code: "PGRST204", message: "Could not find the 'translang' column" })).toBe(false);
  });
});

describe("foreign phone numbers pass the existing validator", () => {
  it("accepts international formats within the length window", () => {
    expect(isValidPhone("+44 20 7946 0958", 8)).toBe(true);
    expect(isValidPhone("+1 (415) 555-0132", 8)).toBe(true);
    expect(isValidPhone("0812345678", 8)).toBe(true);
    expect(isValidPhone("not a number", 8)).toBe(false);
  });
});
