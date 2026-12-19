import type { DeepPartial } from "../../deep-merge";
import type { home as Th } from "../th/home";

// Simplified Chinese. Translated from the Thai (authoritative), cross-checked with English.
export const home: DeepPartial<typeof Th> = {
  meta: {
    title: "企业AED租赁，专业团队全程维护 | 租赁 · 租购 · 一次性购买 · JiaAED",
    description:
      "为企业和机构提供即用型AED租赁，合同期内由我们的团队负责电池、电极片、备用机及心肺复苏（CPR）培训；也可选择租购或一次性购买Yuwell HeartSave Y0、Y8、Y2。欢迎向JiaAED获取报价。",
  },
  hero: {
    eyebrow: "面向企业机构与公共场所的AED租赁",
    title: "租用AED\n随时可用，\n无需自行维护。",
    description:
      "无需一次性大额投入。JiaAED团队负责安装，维护电池和电极片，设备故障时提供备用机，并在合同期内为您的团队提供心肺复苏（CPR）培训。",
    ctaRental: "选择租期",
    ctaQuote: "获取报价",
    ctaLine: "LINE咨询：{id}",
    rentFrom: "租赁低至",
    perMonth: "/月",
    buyFrom: "购买低至",
    exVat: "（不含增值税）",
  },
  trust: {
    fda: "泰国FDA注册号：{fda}",
    backup: "设备故障提供备用机",
    consumables: "合同期内负责更换电池和电极片",
    taxInvoice: "可开具税务发票",
  },
  rental: {
    eyebrow: "租赁省心",
    title1: "三档租赁方案，",
    title2: "按所需保障程度选择。",
    intro:
      "各档方案均采用HeartSave Y8 GPS设备，包含安装、按使用期限更换电池和电极片、设备故障时提供备用机以及心肺复苏培训。合同期1年，押金可退。",
    tierAlt: "AED租赁{name}方案",
    bestFor: "适合{text}",
    average: "平均",
    monthly: "每月",
    perMonthExVat: "/月（不含增值税）",
    detail: "查看方案详情",
    shortcutShort: "短期使用：按日{day} · 按周{week} · 按月{month}",
    shortcutYearly: "签订3年合同优惠{pct}%",
    shortcutOwn: "希望拥有设备？租购{monthly}/月",
  },
  models: {
    eyebrow: "一次性购买",
    title1: "希望自有设备？",
    title2: "也可一次性购买。",
    intro: "适合有资本预算、能够自行维护设备的机构。各型号价格公开透明，并提供配送、安装及使用培训。",
    cardAlt: "{name}自动体外除颤器",
    recommendedTag: "推荐型号",
    wasPrice: "原价",
    from: "起价",
    exVat: "不含增值税",
    detail: "查看详情并询价",
    compareAll: "比较全部型号 ↗",
    priceNote: "起价不含增值税，实际价格取决于设备配置及采购条件。",
    specsLink: "查看型号与规格对比 ↗",
    kickers: { "primedic-y2": "推荐", "primedic-y0": "基础款", "yuwell-gps": "多网点" },
    fits: {
      "primedic-y0": "适合办公室、商铺及公共区域——半自动型号，配有语音引导",
      "yuwell-gps": "适合需要通过在线系统追踪设备位置和状态的多网点机构",
      "primedic-y8": "适合在实施CPR时需要辅助指导的学校、健身房和工厂",
      "primedic-y2": "推荐型号——配有显示屏，实施CPR时可显示按压质量",
    },
    features: {
      "primedic-y0": ["电击按钮 + 分步泰语语音提示", "标准套装不含CPR反馈电极片，无CPR显示屏；搭配兼容反馈电极片可启用反馈，供货请咨询。"],
      "yuwell-gps": ["机身内置GPS定位追踪", "我们的团队可通过在线系统查看设备状态"],
      "primedic-y8": ["半自动，配CPR反馈电极片", "Y2型号另配CPR质量显示屏"],
      "primedic-y2": ["按压监测电极片 + 实时显示按压频率、深度和胸廓回弹的屏幕", "帮助施救者在实施CPR时及时调整按压"],
    },
  },
  help: {
    title: "还在犹豫租赁还是购买？",
    text: "告诉我们场所类型和预算，我们的团队将协助您比较租赁、租购和一次性购买方案。",
    cta: "通过LINE咨询 ↗",
  },
  more: {
    eyebrow: "不只是一台设备",
    title1: "不止有设备，",
    title2: "更有万全准备。",
    body:
      "AED的设计使用者是受过培训的人员。JiaAED与JIA TRAINER CENTER培训中心、在线课程及器材商店同属一个集团，让您的团队从第一天起就做好准备。",
    photoAlt: "讲师现场教授心肺复苏实操",
    videoTitle: "不会用AED？开机、贴电极片、跟着语音提示做（泰语）",
    steps: [
      { n: "01", title: "选择合适的设备", text: "根据场所、预算和团队情况比较型号与功能" },
      { n: "02", title: "配送与安装", text: "将设备安置在醒目、便于取用的位置" },
      { n: "03", title: "心肺复苏与AED培训", text: "全员在线学习，并由专业讲师指导实操练习" },
    ],
    link: "选择我们的租赁服务，还能获得什么 ↗",
  },
  start: {
    eyebrow: "轻松起步",
    title1: "从一个问题开始：",
    title2: "装在哪里？",
    body: "告诉我们场所类型、安装点数量和大致预算，即可获得型号建议和符合需求的报价。",
    form: "填写表单 ↗",
    call: "致电：{phone}",
    compare: "比较租赁 · 租购 · 一次性购买",
  },
  faq: {
    eyebrow: "常见问题",
    title: "决策前须知。",
    text: "关于企业租赁和采购AED的简明解答",
  },
  contact: {
    eyebrow: "联系我们",
    title1: "让我们的团队",
    title2: "与您联系。",
    text: "留下电话号码，并告诉我们场所类型或感兴趣的型号，我们的团队将为您筛选合适的方案。",
    formTitle: "留下电话，我们给您回电",
    formSubtitle: "或前往表单页面获取详细报价",
  },
};
