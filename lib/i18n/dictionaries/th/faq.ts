// FAQ copy that lives in the dictionary. `link` is the label of an optional inline link (hrefs stay in the page).
// The long catalog-driven FAQ list (lib/aed/faqs.ts) has an English sibling in lib/aed/faqs-en.ts.
type HomeFaq = { question: string; answer: string; link: string | null };

export const faq = {
  home: {
    items: [
      {
        question: "เช่ากับซื้อ AED แบบไหนดีกว่า?",
        answer:
          "ถ้าไม่อยากจ่ายก้อนใหญ่และไม่อยากดูแลเอง แนะนำเช่า เริ่มเฉลี่ย {price}/เดือน ทีมงานเปลี่ยนแบต แผ่น และมีเครื่องสำรองให้ตลอดสัญญา ถ้าอยากเป็นเจ้าของเครื่อง เลือกเช่าซื้อหรือซื้อขาดได้ ดูเปรียบเทียบทั้ง 3 แบบในหน้า",
        link: "แพ็กเกจ AED",
      },
      {
        question: "ราคาในหน้านี้รวม VAT แล้วหรือยัง?",
        answer:
          "ยังไม่รวม — ราคาบนเว็บเป็นราคา ex VAT ราคาขึ้นอยู่กับรุ่น ชุดอุปกรณ์ และเงื่อนไขการจัดซื้อ ขอใบเสนอราคาที่ระบุรายการทั้งหมดได้ทาง LINE หรือแบบฟอร์ม",
        link: null,
      },
      {
        question: "มีเอกสารสำหรับการจัดซื้อหรือไม่?",
        answer: "JiaAED ออกใบเสนอราคาและใบกำกับภาษีได้ เอกสารทะเบียน อย. และสเปกสินค้าอยู่ในหน้า",
        link: "เอกสารดาวน์โหลด",
      },
      {
        question: "ซื้อแล้วมีการสอนใช้เครื่องไหม?",
        answer: "มีบริการติดตั้งและอบรม CPR & AED ถึงหน่วยงาน ให้ทีมงานยืนยันขอบเขตและพื้นที่ให้บริการในใบเสนอราคา",
        link: null,
      },
    ] as HomeFaq[],
  },
};
