import { describe, expect, it } from "vitest";
import { hasLocale, localeFromPathname, localizePath, stripLocale } from "./config";
import { alternatesFor, robotsFor } from "./alternates";
import { formatDate } from "./format";

describe("stripLocale", () => {
  it.each([
    ["/en", "/"],
    ["/en/", "/"],
    ["/en/aed/primedic", "/aed/primedic"],
    ["/th/quote", "/quote"],
    ["/th", "/"],
    ["/aed", "/aed"],
    ["/", "/"],
    ["", "/"],
    // only a whole leading segment counts
    ["/english", "/english"],
    ["/entry/en", "/entry/en"],
    ["/aed/en", "/aed/en"],
  ])("%s -> %s", (input, expected) => {
    expect(stripLocale(input)).toBe(expected);
  });
});

describe("localizePath", () => {
  it.each([
    ["/", "th", "/"],
    ["/", "en", "/en"],
    ["/quote", "th", "/quote"],
    ["/quote", "en", "/en/quote"],
    ["/aed/rental#own", "en", "/en/aed/rental#own"],
    ["/aed/rental?x=1", "en", "/en/aed/rental?x=1"],
    // already-prefixed input is normalised, not double-prefixed
    ["/en/quote", "en", "/en/quote"],
    ["/en/quote", "th", "/quote"],
    ["/th/quote", "en", "/en/quote"],
  ] as const)("%s in %s -> %s", (path, lang, expected) => {
    expect(localizePath(path, lang)).toBe(expected);
  });
});

describe("localeFromPathname / hasLocale", () => {
  it("only a leading /en segment is English", () => {
    expect(localeFromPathname("/en")).toBe("en");
    expect(localeFromPathname("/en/about")).toBe("en");
    expect(localeFromPathname("/entry")).toBe("th");
    expect(localeFromPathname("/about/en")).toBe("th");
    expect(localeFromPathname(null)).toBe("th");
    expect(localeFromPathname(undefined)).toBe("th");
  });
  it("hasLocale", () => {
    expect(hasLocale("th")).toBe(true);
    expect(hasLocale("en")).toBe(true);
    expect(hasLocale("fr")).toBe(false);
    expect(hasLocale(undefined)).toBe(false);
  });
});

describe("page metadata helpers", () => {
  it("Thai canonical stays unprefixed; English is /en", () => {
    expect(alternatesFor("/quote", "th").canonical).toBe("/quote");
    expect(alternatesFor("/", "th").canonical).toBe("/");
    expect(alternatesFor("/quote", "en").canonical).toBe("/en/quote");
  });
  it("English pages repeat noindex while unpublished; Thai adds nothing", () => {
    expect(robotsFor("th")).toEqual({});
    expect(robotsFor("en")).toEqual({ robots: { index: false, follow: true } });
  });
});

describe("formatDate", () => {
  it("Gregorian in English, Buddhist era in Thai", () => {
    expect(formatDate("2031-12-31", "en")).toBe("31 Dec 2031");
    expect(formatDate("2031-12-31", "th")).toBe("31 ธ.ค. 2574");
  });
});
