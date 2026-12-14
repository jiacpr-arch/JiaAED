import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import en from "./dictionaries/en";
import th from "./dictionaries/th";
import zh from "./dictionaries/zh";
import { deepMerge } from "./deep-merge";

// Covers every domain automatically: it iterates the aggregators, so a new domain
// (th/<domain>.ts + en/<domain>.ts + one line in each aggregator) is checked without touching this file.

type Leaf = string | number | boolean | null | undefined | ((...args: never[]) => unknown);

/** Every leaf path of a dictionary subtree, e.g. "common.footer.explore.buy" or "home.more.steps.0.title". */
function leaves(node: unknown, prefix = ""): [string, Leaf][] {
  if (node !== null && typeof node === "object") {
    return Object.entries(node as Record<string, unknown>).flatMap(([k, v]) => leaves(v, prefix ? `${prefix}.${k}` : k));
  }
  return [[prefix, node as Leaf]];
}

const thLeaves = leaves(th);
const enLeaves = new Map(leaves(en));

// English leaves that may contain Thai script. Native language names are the standard way to label a language switch.
const THAI_ALLOWLIST = new Set<string>(["languageSwitcher.thName"]);
const THAI = /[฀-๿]/;
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("dictionary shape", () => {
  it("th and en have the same domains", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(th).sort());
  });

  it.each(Object.keys(th))("en.%s has exactly the key paths of th.%s", (domain) => {
    const t = leaves((th as Record<string, unknown>)[domain]).map(([p]) => p);
    const e = leaves((en as Record<string, unknown>)[domain]).map(([p]) => p);
    expect(e).toEqual(t);
  });

  it("every th leaf has a same-typed en leaf, and nullable leaves are null in both or neither", () => {
    for (const [path, value] of thLeaves) {
      expect(enLeaves.has(path), path).toBe(true);
      const other = enLeaves.get(path);
      expect(typeof other, path).toBe(typeof value);
      expect(other === null, path).toBe(value === null);
    }
  });
});

describe("English copy", () => {
  const enStrings = [...enLeaves].filter((e): e is [string, string] => typeof e[1] === "string");

  it("has no empty strings", () => {
    expect(enStrings.filter(([, s]) => s.trim() === "").map(([p]) => p)).toEqual([]);
  });

  it("has no Thai characters outside the allowlist", () => {
    const offenders = enStrings.filter(([p, s]) => THAI.test(s) && !THAI_ALLOWLIST.has(p)).map(([p]) => p);
    expect(offenders).toEqual([]);
  });

  it("uses the same {placeholders} as the Thai string", () => {
    for (const [path, value] of thLeaves) {
      if (typeof value !== "string") continue;
      expect(placeholders(enLeaves.get(path) as string), path).toEqual(placeholders(value));
    }
  });

  it("records the brand transliteration", () => {
    expect(en.common.brand).toEqual({ name: "JiaAED", company: "Jia Raksa" });
  });
});

describe("public/jia-consent.js strings", () => {
  // The Thai pages rely on the script's built-in defaults, so the Thai dictionary must match them exactly.
  const script = readFileSync(join(process.cwd(), "public/jia-consent.js"), "utf8");
  it.each(Object.entries(th.common.consent).filter(([k]) => k !== "dateLocale"))("default %s matches th", (_key, value) => {
    expect(script).toContain(`'${value}'`);
  });
});

describe("Chinese partial (zh.ts)", () => {
  const zhLeaves = leaves(zh);
  const thPaths = new Set(thLeaves.map(([p]) => p));
  // Arrays are replaced wholesale, so a zh array may differ in length from Thai: compare its path with indices removed.
  const thShapes = new Set(thLeaves.map(([p]) => p.replace(/\.\d+(?=\.|$)/g, ".#")));

  it("only uses key paths that exist in th (no stray keys)", () => {
    const stray = zhLeaves
      .map(([p]) => p)
      .filter((p) => p !== "" && !thPaths.has(p) && !thShapes.has(p.replace(/\.\d+(?=\.|$)/g, ".#")));
    expect(stray).toEqual([]);
  });

  it("has no empty strings", () => {
    expect(zhLeaves.filter(([, v]) => typeof v === "string" && v.trim() === "").map(([p]) => p)).toEqual([]);
  });

  it("merged over en gives a complete dictionary with en's key paths", () => {
    const merged = deepMerge(en, zh);
    expect(leaves(merged).map(([p]) => p)).toEqual(leaves(en).map(([p]) => p));
  });
});
