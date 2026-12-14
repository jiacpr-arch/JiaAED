// Pins the Thai web-chat and checkout strings to what the components hard-coded before i18n.
import { describe, expect, it } from "vitest";
import th from "./dictionaries/th";

describe("Thai chat copy is unchanged", () => {
  it("matches the previous WebChat strings", () => {
    expect(th.chat).toEqual({
      greeting:
        "สวัสดีครับ 🙏 ผมเจี่ย — AI ผู้ช่วยขาย AED Yuwell / PRIMEDIC HeartSave\n\nสนใจสอบถามเรื่องอะไรครับ? ราคา สเปค การติดตั้ง หรือคำแนะนำเลือกรุ่น?",
      launcher: "JIA AI",
      openAria: "เปิดแชท AI",
      closeAria: "ปิดแชท",
      title: "เจี่ย AI",
      subtitle: "ผู้ช่วยขาย AED · ออนไลน์",
      resetTitle: "เริ่มแชทใหม่",
      resetLabel: "↻ ใหม่",
      typing: "เจี่ยกำลังพิมพ์...",
      quote: "📨 ขอใบเสนอราคา",
      line: "💬 LINE",
      inputAria: "พิมพ์คำถามถึงเจี่ย AI",
      placeholder: "พิมพ์คำถาม...",
      send: "ส่ง",
      disclaimer: "AI อาจให้ข้อมูลคลาดเคลื่อน · สำหรับราคาแน่นอน ทัก LINE หรือกรอกฟอร์ม",
      errBusy: "ตอนนี้มีคำถามเข้ามาเยอะ รบกวนลองใหม่อีกสักครู่ หรือทักทาง LINE ได้ทันทีครับ",
      errGeneric: "ขออภัย ระบบขัดข้องชั่วคราว ลองอีกครั้งหรือทักทาง LINE",
      errNetwork: "เครือข่ายมีปัญหา ลองใหม่อีกครั้ง",
    });
  });
});

describe("Thai checkout success copy is unchanged", () => {
  it("matches the previous page strings", () => {
    const s = th.checkout.success;
    expect([s.metaTitle, s.titleHold, s.titlePaid, s.titlePending, s.titleDefault]).toEqual([
      "ขอบคุณสำหรับคำสั่งซื้อ",
      "กันวงเงินบัตรเรียบร้อย ขอบคุณครับ",
      "ชำระเงินเรียบร้อย ขอบคุณครับ",
      "รับคำสั่งซื้อแล้ว — รอยืนยันการชำระเงิน",
      "ขอบคุณสำหรับคำสั่งซื้อ",
    ]);
    expect([s.paidToday, s.inclVat, s.orderLine, s.holdFollowUp, s.rentalLinked, s.rentalReceipts]).toEqual([
      "ชำระวันนี้",
      "(รวม VAT)",
      "ยอดชำระ",
      "ทีมงานจะติดต่อนัดส่งเครื่อง",
      "ผูกบัตรเรียบร้อย —",
      "ระบบส่งใบเสร็จทางอีเมลทุกงวด และทีมงานส่งใบกำกับภาษีให้",
    ]);
    expect(s.nextSteps).toBe("ทีมงานจะโทรยืนยันคำสั่งซื้อ นัดวันจัดส่ง/ติดตั้ง และส่งใบกำกับภาษีให้");
    expect(s.lineMessage.replace("{ref}", s.lineMessageRef.replace("{ref}", "ABCD1234"))).toBe(
      "สั่งซื้อ AED ออนไลน์แล้ว (อ้างอิง ABCD1234) ขอติดตามการจัดส่งครับ",
    );
    expect(th.checkout.buy.label).toBe("ซื้อออนไลน์ · ชำระทันที");
  });
});
