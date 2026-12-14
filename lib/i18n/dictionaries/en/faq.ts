import type { faq as ThFaq } from "../th/faq";

export const faq: typeof ThFaq = {
  home: {
    items: [
      {
        question: "Is renting or buying an AED better?",
        answer:
          "If you would rather not pay a large lump sum or look after the device yourself, we recommend renting, from an average of {price}/month. Our team replaces the battery and pads and provides a backup unit throughout the contract. If you want to own the device, you can choose rent-to-own or outright purchase. See all 3 options compared in",
        link: "AED packages",
      },
      {
        question: "Do the prices on this page include VAT?",
        answer:
          "Not yet — prices on the website are ex VAT (excluding VAT). Prices depend on the model, equipment set and purchasing terms. You can request a quote listing every item via LINE or the form.",
        link: null,
      },
      {
        question: "Are documents available for procurement?",
        answer:
          "JiaAED can issue quotations and tax invoices. Thai FDA registration documents and product specifications are available in",
        link: "Downloadable documents",
      },
      {
        question: "Will someone teach us to use the device after purchase?",
        answer:
          "We offer installation and CPR & AED training at your organisation. Our team will confirm the scope and service area in the quotation.",
        link: null,
      },
    ],
  },
};
