import type { DeepPartial } from "../../deep-merge";
import type { about as Th } from "../th/about";

// Simplified Chinese. Translated from the Thai (authoritative), cross-checked with English.
export const about: DeepPartial<typeof Th> = {
  meta: {
    title: "关于JiaAED与Jia Raksa",
    description: "Jia Raksa团队为企业和机构提供AED维护服务，并协助选型、安装及心肺复苏（CPR）培训",
  },
  hero: {
    eyebrow: "关于JiaAED",
    title: "有人维护，\n设备随时可用。",
    description: "从选择AED和安装位置，到培训使用人员和售后维护，Jia Raksa全程为机构提供协助。",
    ctaStory: "了解我们",
    ctaTalk: "联系我们的团队",
  },
  story: {
    photoAlt: "Jia Raksa团队开展心肺复苏与AED使用培训",
    eyebrow: "我们是谁",
    title1: "从选型开始全程陪伴，",
    title2: "直到真正随时可用。",
    body: "我们帮助团队选择适合实际用途的设备，并确保他们在需要救助他人时懂得如何使用。",
    steps: [
      { n: "01", title: "选型与采购", text: "根据场所、预算和安装点数量比较型号" },
      { n: "02", title: "配送、安装与培训", text: "协助将设备安置在便于取用的位置" },
      { n: "03", title: "持续维护", text: "提供租赁方案，并按约定计划提供维护服务" },
    ],
  },
  explore: {
    eyebrow: "探索服务",
    title: "从您的需求出发。",
    buy: { title: "购买AED", text: "比较HeartSave Y0、Y8与Yuwell HeartSave Y2及各自起价", link: "查看型号与价格 ↗" },
    rental: { title: "租赁或租购", text: "根据现场情况选择租期和付费方式", link: "查看租赁方案 ↗" },
    training: { title: "心肺复苏与AED培训", text: "由我们的团队上门开展实操培训", link: "查看课程 ↗" },
  },
  lead: {
    title: "让我们的团队协助您规划AED配置。",
    description: "告诉我们场所类型和安装点数量，我们的团队将为您推荐合适的方案。",
  },
};
