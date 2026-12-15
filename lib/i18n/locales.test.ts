import { describe, expect, it } from "vitest";
import {
  EN_PUBLISHED,
  LOCALE_META,
  PUBLISHED,
  contentLocale,
  defaultLocale,
  hasLocale,
  isPublished,
  localeFromPathname,
  localizePath,
  locales,
  prefixedLocales,
  publishedAlternateLocales,
  stripLocale,
} from "./config";
import { alternatesFor, robotsFor } from "./alternates";
import { formatDate, money } from "./format";
import { pick, usesEnglishContent } from "./pick";
import { deepMerge } from "./deep-merge";

describe("locale config (N locales)", () => {
  it("th is the unprefixed default; en and zh are prefixed", () => {
    expect(locales).toEqual(["th", "en", "zh"]);
    expect(defaultLocale).toBe("th");
    expect(prefixedLocales).toEqual(["en", "zh"]);
    expect(hasLocale("zh")).toBe(true);
    expect(hasLocale("zh-Hans")).toBe(false);
  });

  it("only Thai is published today; EN_PUBLISHED mirrors PUBLISHED.en", () => {
    expect(PUBLISHED).toEqual({ th: true, en: false, zh: false });
    expect(EN_PUBLISHED).toBe(PUBLISHED.en);
    expect(isPublished("th")).toBe(true);
    expect(isPublished("en")).toBe(false);
    expect(isPublished("zh")).toBe(false);
    expect(publishedAlternateLocales()).toEqual([]);
  });

  it("per-locale metadata (Thai/English values are the ones the site always emitted)", () => {
    expect(LOCALE_META.th).toMatchObject({ htmlLang: "th", ogLocale: "th_TH", hreflang: "th", stripe: "th", contentFallback: "th" });
    expect(LOCALE_META.en).toMatchObject({ htmlLang: "en", ogLocale: "en_US", hreflang: "en", stripe: "en", contentFallback: "en" });
    expect(LOCALE_META.zh).toEqual({ htmlLang: "zh-Hans", ogLocale: "zh_CN", hreflang: "zh-Hans", label: "中文", stripe: "zh", contentFallback: "en" });
  });

  it("contentLocale: zh shows English content until translated", () => {
    expect(contentLocale("th")).toBe("th");
    expect(contentLocale("en")).toBe("en");
    expect(contentLocale("zh")).toBe("en");
    expect(usesEnglishContent("th")).toBe(false);
    expect(usesEnglishContent("en")).toBe(true);
    expect(usesEnglishContent("zh")).toBe(true);
  });
});

describe("path helpers with zh", () => {
  it.each([
    ["/zh", "/"],
    ["/zh/", "/"],
    ["/zh/aed/yuwell-y2", "/aed/yuwell-y2"],
    ["/zhx", "/zhx"],
    ["/aed/zh", "/aed/zh"],
    ["/zh-Hans/aed", "/zh-Hans/aed"],
  ])("stripLocale(%s) -> %s", (input, expected) => {
    expect(stripLocale(input)).toBe(expected);
  });

  it("localeFromPathname", () => {
    expect(localeFromPathname("/zh")).toBe("zh");
    expect(localeFromPathname("/zh/quote")).toBe("zh");
    expect(localeFromPathname("/zhong")).toBe("th");
    expect(localeFromPathname("/th/quote")).toBe("th");
    expect(localeFromPathname("/en/quote")).toBe("en");
  });

  it.each([
    ["/", "zh", "/zh"],
    ["/quote", "zh", "/zh/quote"],
    ["/aed/rental#own", "zh", "/zh/aed/rental#own"],
    ["/en/quote", "zh", "/zh/quote"],
    ["/zh/quote", "en", "/en/quote"],
    ["/zh/quote", "th", "/quote"],
    ["/zh", "zh", "/zh"],
  ] as const)("localizePath(%s, %s) -> %s", (path, lang, expected) => {
    expect(localizePath(path, lang)).toBe(expected);
  });
});

describe("metadata helpers with zh", () => {
  it("canonical under /zh, noindex while unpublished, no hreflang while nothing else is published", () => {
    expect(alternatesFor("/quote", "zh")).toEqual({ canonical: "/zh/quote" });
    expect(alternatesFor("/quote", "th")).toEqual({ canonical: "/quote" });
    expect(robotsFor("zh")).toEqual({ robots: { index: false, follow: true } });
    expect(robotsFor("th")).toEqual({});
  });

  it("money/date have Chinese formats for zh (th/en unchanged)", () => {
    expect(money(39_900, "zh")).toBe("39,900 泰铢");
    expect(money(39_900, "th")).toBe("฿39,900");
    expect(money(39_900, "en")).toBe("THB 39,900");
    expect(formatDate("2031-12-31", "zh")).toBe("2031年12月31日");
    expect(formatDate("2026-11-05", "zh")).toBe("2026年11月5日");
  });
});

describe("pick", () => {
  it("own value, else the content fallback (zh → en), else Thai", () => {
    expect(pick({ th: "ก", en: "A" }, "th")).toBe("ก");
    expect(pick({ th: "ก", en: "A" }, "en")).toBe("A");
    expect(pick({ th: "ก", en: "A" }, "zh")).toBe("A");
    expect(pick({ th: "ก", en: "A", zh: "甲" }, "zh")).toBe("甲");
  });
  it("keeps falsy but defined values", () => {
    expect(pick({ th: 1, en: 2, zh: 0 }, "zh")).toBe(0);
    expect(pick({ th: "x", en: "" }, "zh")).toBe("");
  });
});

describe("deepMerge", () => {
  it("merges plain objects recursively and leaves inputs untouched", () => {
    const base = { a: { b: 1, c: 2 }, d: "x" };
    const out = deepMerge(base, { a: { c: 3 } });
    expect(out).toEqual({ a: { b: 1, c: 3 }, d: "x" });
    expect(base).toEqual({ a: { b: 1, c: 2 }, d: "x" });
  });
  it("replaces arrays wholesale (no index merge)", () => {
    expect(deepMerge({ list: [1, 2, 3] }, { list: [9] })).toEqual({ list: [9] });
    expect(deepMerge({ rows: [{ a: 1 }, { a: 2 }] }, { rows: [{ a: 5 }] })).toEqual({ rows: [{ a: 5 }] });
  });
  it("replaces functions; undefined keeps the base; empty partial returns an equal object", () => {
    const f = () => "base";
    const g = () => "zh";
    expect(deepMerge({ f }, { f: g }).f()).toBe("zh");
    expect(deepMerge({ a: 1, b: 2 }, { a: undefined })).toEqual({ a: 1, b: 2 });
    expect(deepMerge({ a: { b: 1 } }, {})).toEqual({ a: { b: 1 } });
    expect(deepMerge({ a: 1 }, undefined)).toEqual({ a: 1 });
  });
});
