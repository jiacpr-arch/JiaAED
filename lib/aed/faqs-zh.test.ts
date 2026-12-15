import { describe, expect, it } from "vitest";
import { faqs, getFaqs } from "./faqs";
import { faqsZh } from "./faqs-zh";
import { primedicModels } from "./primedic";
import { PRIMEDIC_REGULATORY } from "./regulatory";

describe("Chinese FAQ mirrors the Thai FAQ", () => {
  it("same length, no Thai script, getFaqs picks it for zh", () => {
    expect(faqsZh).toHaveLength(faqs.length);
    expect(getFaqs("zh")).toBe(faqsZh);
    for (const f of faqsZh) {
      expect(f.question.trim()).not.toBe("");
      expect(f.answer.trim()).not.toBe("");
      expect(`${f.question} ${f.answer}`).not.toMatch(/[฀-๿]/);
    }
  });

  it("quotes the same catalog prices as the Thai FAQ #1 (Y2 and the cheaper Y0)", () => {
    for (const id of ["primedic-y0", "primedic-y2"]) {
      expect(faqsZh[0].answer).toContain(`${primedicModels.find((m) => m.id === id)!.price.toLocaleString("en-US")} 泰铢`);
    }
  });

  it("carries the registration number and never calls Jia Raksa the importer", () => {
    if (PRIMEDIC_REGULATORY.published) expect(faqsZh[1].answer).toContain(PRIMEDIC_REGULATORY.fda!);
    for (const f of faqsZh) expect(f.answer).not.toMatch(/由 Jia Raksa[^，。]* 进口/);
  });
});
