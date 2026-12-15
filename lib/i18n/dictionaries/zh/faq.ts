import type { DeepPartial } from "../../deep-merge";
import type { faq as Th } from "../th/faq";

// Simplified Chinese. Translated from the Thai (authoritative), cross-checked with English.
// Each answer is followed on the page by its `link` label (when not null), so answers that lead into a link end
// with "请参阅" and no full stop.
export const faq: DeepPartial<typeof Th> = {
  home: {
    items: [
      {
        question: "租赁和购买AED，哪种方式更合适？",
        answer:
          "如果不想一次性大额投入，也不想自行维护，建议选择租赁，平均每月{price}起。合同期内由我们的团队更换电池和电极片，并提供备用机。如果希望拥有设备，可选择租购或一次性购买。三种方式的详细对比请参阅",
        link: "AED套餐",
      },
      {
        question: "页面上的价格是否含增值税？",
        answer:
          "不含。网站所示价格均不含增值税（VAT），具体价格取决于型号、设备配置和采购条件。如需列明全部项目的报价单，可通过LINE或表单索取。",
        link: null,
      },
      {
        question: "能否提供采购所需的文件？",
        answer: "JiaAED可开具报价单和税务发票。泰国FDA注册文件及产品规格资料请参阅",
        link: "资料下载",
      },
      {
        question: "购买后是否提供设备使用培训？",
        answer: "我们提供上门安装及心肺复苏与AED培训服务，具体服务范围和服务区域将由团队在报价单中确认。",
        link: null,
      },
    ],
  },
};
