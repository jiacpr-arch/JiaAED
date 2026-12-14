// The checkout and chat domains are fully translated into Chinese: every Thai key has a zh value (nothing falls
// back to English), placeholders survive, and no Thai script leaks into the Chinese UI.
import { describe, expect, it } from "vitest";
import { chat as thChat } from "./dictionaries/th/chat";
import { checkout as thCheckout } from "./dictionaries/th/checkout";
import { chat as zhChat } from "./dictionaries/zh/chat";
import { checkout as zhCheckout } from "./dictionaries/zh/checkout";

function leaves(node: unknown, prefix = ""): [string, unknown][] {
  if (node !== null && typeof node === "object") {
    return Object.entries(node as Record<string, unknown>).flatMap(([k, v]) => leaves(v, prefix ? `${prefix}.${k}` : k));
  }
  return [[prefix, node]];
}
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe.each([
  ["chat", thChat, zhChat],
  ["checkout", thCheckout, zhCheckout],
])("zh %s dictionary", (_name, th, zh) => {
  const zhMap = new Map(leaves(zh));

  it("covers every Thai key", () => {
    expect(leaves(zh).map(([p]) => p)).toEqual(leaves(th).map(([p]) => p));
  });

  it("keeps placeholders, has no Thai script and is not empty", () => {
    for (const [path, thValue] of leaves(th)) {
      const v = zhMap.get(path);
      expect(typeof v, path).toBe("string");
      expect(placeholders(v as string), path).toEqual(placeholders(thValue as string));
      expect(v as string, path).not.toMatch(/[฀-๿]/);
      expect((v as string).trim(), path).not.toBe("");
    }
  });
});

describe("zh chat copy", () => {
  it("speaks Chinese and names the brands per the style guide", () => {
    expect(zhChat.greeting).toMatch(/鱼跃（Yuwell）/);
    expect(zhChat.greeting).toMatch(/PRIMEDIC HeartSave/);
    expect(zhChat.send).toBe("发送");
  });
});
