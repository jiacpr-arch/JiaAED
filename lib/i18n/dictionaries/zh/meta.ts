import type { DeepPartial } from "../../deep-merge";
import type { languageSwitcher as ThSwitcher, meta as ThMeta } from "../th/meta";

// Simplified Chinese. Missing keys fall back to English.
export const meta: DeepPartial<typeof ThMeta> = {
  titleDefault: "JiaAED — 自动体外除颤器（AED）销售与租赁 · 已获泰国FDA注册",
  titleTemplate: "%s · JiaAED",
  description:
    "鱼跃（Yuwell）/PRIMEDIC HeartSave自动体外除颤器（AED）——Y0、Y8、Y2（推荐型号，彩色心电显示屏），另有内置GPS的鱼跃AED · 泰语语音提示",
  fdaSuffix: (fda: string) => ` · 泰国FDA注册号：${fda}`,
  keywords: [
    "AED",
    "自动体外除颤器",
    "除颤仪",
    "鱼跃AED",
    "Yuwell HeartSave Y2",
    "PRIMEDIC HeartSave",
    "PRIMEDIC Y0",
    "PRIMEDIC Y8",
    "Yuwell AED GPS",
    "泰国AED价格",
    "JiaAED",
    "Jia Raksa",
  ],
  authorName: "JiaAED（Jia Raksa）",
  ogTitle: "JiaAED — Yuwell HeartSave Y2与PRIMEDIC HeartSave自动体外除颤器",
  ogDescription: "鱼跃（Yuwell）/PRIMEDIC HeartSave自动体外除颤器，多款型号可选 · 泰语语音提示 · 已获泰国FDA注册",
  ogImageAlt: "JiaAED — AED销售、租赁及心肺复苏（CPR）培训",
  twitterDescription: "鱼跃（Yuwell）/PRIMEDIC HeartSave自动体外除颤器 · 泰语语音提示 · 已获泰国FDA注册",
};

export const languageSwitcher: DeepPartial<typeof ThSwitcher> = {
  label: "语言",
  th: "TH",
  en: "EN",
  thName: "ภาษาไทย",
  enName: "English",
};
