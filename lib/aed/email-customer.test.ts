// Pins the customer-facing emails: Thai copy must stay byte-identical, English is the /en variant.
import { beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.fn();
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

import { sendLeadAutoReply, sendOrderConfirmation } from "./email";

beforeEach(() => {
  send.mockReset();
  send.mockResolvedValue({ error: null });
  process.env.RESEND_API_KEY = "test";
});

const sent = () => send.mock.calls[0][0] as { subject: string; html: string; text: string };

describe("sendLeadAutoReply", () => {
  it("Thai (default and explicit) is pinned", async () => {
    await sendLeadAutoReply({ to: "a@b.co", fullName: "สมชาย", productName: "HeartSave Y2" });
    expect(sent()).toMatchSnapshot();
    const first = sent();
    send.mockClear();
    await sendLeadAutoReply({ to: "a@b.co", fullName: "สมชาย", productName: "HeartSave Y2", lang: "th" });
    expect(sent()).toEqual(first);
  });

  it("Thai generic greeting is pinned", async () => {
    await sendLeadAutoReply({ to: "a@b.co", fullName: null, productName: null });
    expect(sent()).toMatchSnapshot();
  });

  it("English is fully English", async () => {
    await sendLeadAutoReply({ to: "a@b.co", fullName: "Alex", productName: "HeartSave Y2", lang: "en" });
    const m = sent();
    expect(m.html).toContain('<html lang="en">');
    expect(m.subject).toMatch(/JiaAED/);
    expect(`${m.subject}${m.html}${m.text}`).not.toMatch(/[฀-๿]/);
    expect(m.html).toContain("Alex");
  });

  it("English never echoes a link-looking name", async () => {
    await sendLeadAutoReply({ to: "a@b.co", fullName: "evil.com", productName: null, lang: "en" });
    expect(sent().html).not.toContain("evil.com");
  });
});

describe("sendOrderConfirmation", () => {
  const base = { to: "a@b.co", name: "สมชาย", item: "HeartSave Y2", total: "฿53,393", orderRef: "ABCDE12345" };

  it("Thai (default and explicit) is pinned", async () => {
    await sendOrderConfirmation(base);
    expect(sent()).toMatchSnapshot();
    const first = sent();
    send.mockClear();
    await sendOrderConfirmation({ ...base, lang: "th" });
    expect(sent()).toEqual(first);
  });

  it("English is fully English (apart from the data passed in)", async () => {
    await sendOrderConfirmation({ ...base, name: "Alex", total: "THB 53,393", lang: "en" });
    const m = sent();
    expect(m.html).toContain('<html lang="en">');
    expect(`${m.subject}${m.html}${m.text}`).not.toMatch(/[฀-๿]/);
    expect(m.html).toContain("THB 53,393");
  });
});

describe("Chinese visitors get the English customer mails (until a Chinese template exists)", () => {
  it("lead auto-reply", async () => {
    await sendLeadAutoReply({ to: "a@b.co", fullName: "Alex", productName: "HeartSave Y2", lang: "en" });
    const en = sent();
    send.mockClear();
    await sendLeadAutoReply({ to: "a@b.co", fullName: "Alex", productName: "HeartSave Y2", lang: "zh" });
    expect(sent()).toEqual(en);
  });

  it("order confirmation", async () => {
    const p = { to: "a@b.co", name: "Alex", item: "HeartSave Y2", total: "THB 53,393", orderRef: "ABCDE12345" };
    await sendOrderConfirmation({ ...p, lang: "en" });
    const en = sent();
    send.mockClear();
    await sendOrderConfirmation({ ...p, lang: "zh" });
    expect(sent()).toEqual(en);
  });
});
