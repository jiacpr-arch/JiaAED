import { describe, expect, it } from "vitest";
import { faqs, getFaqs } from "./faqs";
import { faqsEn } from "./faqs-en";
import { primedicModels } from "./primedic";
import { PRIMEDIC_REGULATORY } from "./regulatory";

describe("English FAQ mirrors the Thai FAQ", () => {
  it("same length, English only, getFaqs picks by language (Thai default)", () => {
    expect(faqsEn).toHaveLength(faqs.length);
    expect(getFaqs()).toBe(faqs);
    expect(getFaqs("th")).toBe(faqs);
    expect(getFaqs("en")).toBe(faqsEn);
    for (const f of faqsEn) {
      expect(f.question.trim()).not.toBe("");
      expect(f.answer.trim()).not.toBe("");
      expect(`${f.question} ${f.answer}`).not.toMatch(/[฀-๿]/);
    }
  });

  it("quotes the same catalog prices as the Thai FAQ #1 (Y2 and the cheaper Y0)", () => {
    for (const id of ["primedic-y0", "primedic-y2"]) {
      expect(faqsEn[0].answer).toContain(primedicModels.find((m) => m.id === id)!.price.toLocaleString("en-US"));
    }
  });

  it("carries the registration number and never calls Jia Raksa the importer", () => {
    if (PRIMEDIC_REGULATORY.published) expect(faqsEn[1].answer).toContain(PRIMEDIC_REGULATORY.fda!);
    for (const f of faqsEn) expect(f.answer.toLowerCase()).not.toContain("imported by jia");
  });
});
