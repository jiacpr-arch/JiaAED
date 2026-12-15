import { describe, expect, it } from "vitest";
import { findBundle } from "./bundles";
import { findCheckoutItem } from "./checkout";
import { checkoutReturnUrls, langFromMetadata, langMetadata, orderLineCopy, parseCheckoutLang, stripeLocale, totalLabel } from "./checkout-locale";
import { createHash } from "node:crypto";
import { WEB_CHAT_CHINESE_INSTRUCTION, WEB_CHAT_ENGLISH_INSTRUCTION, WEB_CHAT_SYSTEM_PROMPT, webChatSystemBlocks } from "./web-chat-prompt";

const SITE = "https://www.jiaaed.com";

describe("checkout language", () => {
  it("only the literal 'en' is English; missing or junk is Thai", () => {
    expect(parseCheckoutLang("en")).toBe("en");
    for (const v of [undefined, null, "th", "EN", "fr", 1, {}]) expect(parseCheckoutLang(v)).toBe("th");
  });

  it("Stripe locale: Thai stays 'th' (as before), English is 'en'", () => {
    expect(stripeLocale("th")).toBe("th");
    expect(stripeLocale("en")).toBe("en");
  });

  it("Thai return URLs are byte-identical to the old unprefixed ones", () => {
    const y2 = findCheckoutItem("primedic-y2")!;
    expect(checkoutReturnUrls(SITE, y2.returnPath, "th")).toEqual({
      success: "https://www.jiaaed.com/aed/checkout/success?session_id={CHECKOUT_SESSION_ID}",
      cancel: "https://www.jiaaed.com/aed/yuwell-y2?checkout=cancelled",
    });
    expect(checkoutReturnUrls(`${SITE}/`, "/aed/sets", "th").cancel).toBe("https://www.jiaaed.com/aed/sets?checkout=cancelled");
  });

  it("English return URLs live under /en", () => {
    expect(checkoutReturnUrls(SITE, "/aed/yuwell-y2", "en")).toEqual({
      success: "https://www.jiaaed.com/en/aed/checkout/success?session_id={CHECKOUT_SESSION_ID}",
      cancel: "https://www.jiaaed.com/en/aed/yuwell-y2?checkout=cancelled",
    });
  });

  it("round-trips the language through Stripe metadata (absent = Thai)", () => {
    expect(langMetadata("en")).toEqual({ lang: "en" });
    expect(langFromMetadata(langMetadata("en"))).toBe("en");
    expect(langFromMetadata(langMetadata("th"))).toBe("th");
    expect(langFromMetadata({ product_id: "primedic-y2" })).toBe("th");
    expect(langFromMetadata(null)).toBe("th");
  });

  it("Thai Stripe line copy is pinned to what the checkout always sent", () => {
    const y2 = findCheckoutItem("primedic-y2")!;
    expect(orderLineCopy("th", y2, null)).toEqual({
      name: `AED ${y2.name}`,
      description: "ราคา ex VAT ต่อเครื่อง",
      vat: "ภาษีมูลค่าเพิ่ม 7%",
      branchLabel: "สาขา (สำหรับใบกำกับภาษี)",
    });
    const set = findBundle("set-y2-ready") ?? findBundle(findCheckoutItem("primedic-y2")!.id);
    const b = set ?? { name: "ชุด", parts: [{ label: "A" }, { label: "B" }] };
    expect(orderLineCopy("th", { name: b.name }, b)).toMatchObject({
      name: `ชุด AED — ${b.name}`,
      description: `ราคา ex VAT · ในชุด: ${b.parts.map((p) => p.label).join(" · ")}`.slice(0, 500),
    });
  });

  it("English Stripe line copy has no Thai script except a set's catalogue name", () => {
    const y2 = findCheckoutItem("primedic-y2")!;
    const c = orderLineCopy("en", y2, null);
    expect(JSON.stringify(c)).not.toMatch(/[฀-๿]/);
    expect(c.name).toBe(`AED ${y2.name}`);
    expect(orderLineCopy("en", { name: "x" }, { name: "x", parts: [{ label: "ไทย" }] }).description).toBe("Price ex VAT");
  });

  it("formats totals per language", () => {
    expect(totalLabel(53_393, "th")).toBe("฿53,393");
    expect(totalLabel(42_798.93, "th")).toBe("฿42,798.93");
    expect(totalLabel(53_393, "en")).toBe("THB 53,393");
    expect(totalLabel(42_798.93, "en")).toBe("THB 42,798.93");
  });
});

describe("web chat system prompt by language", () => {
  it("Thai request is the unchanged cached Thai prompt only", () => {
    expect(webChatSystemBlocks("th")).toEqual([{ type: "text", text: WEB_CHAT_SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }]);
  });

  it("English adds a second block that asks for English and keeps the rules", () => {
    const blocks = webChatSystemBlocks("en");
    expect(blocks).toHaveLength(2);
    expect(blocks[0]).toEqual(webChatSystemBlocks("th")[0]);
    expect(blocks[1].text).toMatch(/English/);
    expect(blocks[1].text).toMatch(/ex VAT/);
    expect(blocks[1].text).toMatch(/Thai FDA/);
    expect(blocks[1].text).toMatch(/Jia Raksa/);
  });
});

describe("checkout language: Chinese", () => {
  it("parses 'zh'; Stripe locale is 'zh'", () => {
    expect(parseCheckoutLang("zh")).toBe("zh");
    expect(parseCheckoutLang("ZH")).toBe("th");
    expect(parseCheckoutLang("zh-Hans")).toBe("th");
    expect(stripeLocale("zh")).toBe("zh");
  });

  it("return URLs live under /zh and the language round-trips through metadata", () => {
    expect(checkoutReturnUrls(SITE, "/aed/yuwell-y2", "zh")).toEqual({
      success: "https://www.jiaaed.com/zh/aed/checkout/success?session_id={CHECKOUT_SESSION_ID}",
      cancel: "https://www.jiaaed.com/zh/aed/yuwell-y2?checkout=cancelled",
    });
    expect(langFromMetadata(langMetadata("zh"))).toBe("zh");
  });

  it("Chinese line copy: no Thai script, catalogue model name, 泰铢 totals", () => {
    const y2 = findCheckoutItem("primedic-y2")!;
    const c = orderLineCopy("zh", y2, null);
    expect(c).toEqual({
      name: `AED ${y2.name}`,
      description: "单台价格，不含增值税",
      vat: "增值税 7%",
      branchLabel: "分支机构（用于开具税务发票）",
    });
    expect(totalLabel(53_393, "zh")).toBe("53,393 泰铢");
    expect(totalLabel(42_798.93, "zh")).toBe("42,798.93 泰铢");
  });

  it("Chinese set name comes from the packages dictionary, never the Thai catalogue name", () => {
    for (const id of ["set-y0-start", "set-y2-ready", "set-y2-org"]) {
      const b = findBundle(id)!;
      const c = orderLineCopy("zh", { name: b.name }, b);
      expect(JSON.stringify(c)).not.toMatch(/[฀-๿]/);
      expect(c.name).toMatch(/^AED /);
      expect(c.description).toBe("套装价格，不含增值税");
    }
  });

  it("Thai and English line copy ignore the set id (unchanged output)", () => {
    const b = findBundle("set-y2-ready")!;
    const { id: _id, ...noId } = b;
    void _id;
    expect(orderLineCopy("th", { name: b.name }, b)).toEqual(orderLineCopy("th", { name: b.name }, noId));
    expect(orderLineCopy("en", { name: b.name }, b)).toEqual(orderLineCopy("en", { name: b.name }, noId));
    expect(orderLineCopy("en", { name: b.name }, b).name).toBe(`AED set — ${b.name}`);
  });
});

describe("web chat system prompt: Chinese block, Thai/English pinned", () => {
  const sha = (s: string) => createHash("sha256").update(s).digest("hex");

  it("English instruction text is unchanged (pin)", () => {
    expect(sha(WEB_CHAT_ENGLISH_INSTRUCTION)).toBe("05fd6177b366963ad65a7770e63b203844181ac33d6472c5ee72f92e013a1267");
    expect(webChatSystemBlocks("en")).toEqual([
      { type: "text", text: WEB_CHAT_SYSTEM_PROMPT, cache_control: { type: "ephemeral" } },
      { type: "text", text: WEB_CHAT_ENGLISH_INSTRUCTION },
    ]);
  });

  it("Chinese adds a Simplified Chinese block after the same cached Thai prompt", () => {
    const blocks = webChatSystemBlocks("zh");
    expect(blocks).toHaveLength(2);
    expect(blocks[0]).toEqual(webChatSystemBlocks("th")[0]);
    expect(blocks[1]).toEqual({ type: "text", text: WEB_CHAT_CHINESE_INSTRUCTION });
    expect(blocks[1].text).toMatch(/Simplified Chinese/);
    expect(blocks[1].text).toMatch(/简体中文/);
    expect(blocks[1].text).toMatch(/Thai FDA/);
    expect(blocks[1].text).not.toBe(WEB_CHAT_ENGLISH_INSTRUCTION);
  });
});
