// Simplified Chinese sibling of the rental / subscription catalogue copy (./rental-en.ts mirrors the Thai in
// ./rental.ts, ./subscription.ts, ./ecosystem.ts, the rent-to-own notes in ./packages.ts and the subscription FAQ
// in ./faqs.ts). Same ids, same order, same numbers (read from the same constants) — only the wording is translated.
// Thai remains the source of truth; keep the three in step.

import { PRIMEDIC_REGULATORY } from "./regulatory";
import { formatDate, money } from "@/lib/i18n/format";
import { SAFETY_PREMIUM_PRICING } from "./packages";
import { RENTAL_CREDIT_DAYS, RENTAL_PRICES, STANDARD_MONTHLY } from "./rental-prices";
import { subscriptionTiers, tiersWith } from "./subscription";
import type { FaqCategory } from "./faqs";
import type {
  FeatureMatrixRowEn,
  SISTER_LABELS_EN,
  rentVsBuyEn,
  rentalAdvantagesEn,
  subscriptionTierEn,
} from "./rental-en";

const thb = (n: number) => money(n, "zh");

export const RENTAL_CREDIT_NOTE_ZH = `如在${RENTAL_CREDIT_DAYS}天内签订年度合同，已付租金可抵作折扣`;
export const RENTAL_EXPENSE_NOTE_ZH = "租金可计入企业经营费用，无需作为资产入账（请与贵司财务部门确认）";

// ── Rent-to-own notes (Chinese counterparts of ./packages.ts / ./promotion.ts) ──
export const RENT_TO_OWN_ELIGIBILITY_ZH = "此首付款方案适用于企业法人 · 个人及个体商户请咨询具体条件";
export const RENT_TO_OWN_OWNERSHIP_NOTE_ZH =
  "付清全部款项前，设备所有权归本公司；如连续2期逾期未付，本公司可解除合同并收回设备";
export const PACKAGE_TRAINING_PERK_ZH = "心肺复苏与AED迷你课程（Mini Course，5–7人，2小时，曼谷地区上门授课）";

const RTO_SHORT_NAME: Record<string, string> = { "pkg-start-y8": "Y8 GPS", "pkg-start-y2": "Y2" };
/** "一次性购买Y8 GPS 44,900泰铢" — Chinese counterpart of RentToOwnBreakdown.cashPriceLabel. */
export const rtoCashPriceLabelZh = (packageId: string, cashPrice: number) => `一次性购买${RTO_SHORT_NAME[packageId]} ${thb(cashPrice)}`;

// ── Ecosystem (./ecosystem.ts) ──
export const SISTER_LABELS_ZH: Record<keyof typeof SISTER_LABELS_EN, string> = {
  onlineCpr: "在线心肺复苏与AED课程",
  onlineFirstAid: "在线急救课程（免费）",
  accessories: "AED存放柜及配件",
};

export const rentalAdvantagesZh: typeof rentalAdvantagesEn = [
  { item: "AED（含电极片和电池）", jiaaed: "✓ HeartSave Y8 GPS" },
  { item: "电池/电极片到期更换 + 备用机", jiaaed: "✓ 覆盖整个合同期" },
  { item: "员工在线学习心肺复苏与AED", jiaaed: "✓ 10人至不限人数" },
  { item: "由专业讲师现场实操培训", jiaaed: "✓ 自有培训中心" },
  { item: "在线急救课程", jiaaed: "✓ 免费，24节课" },
  { item: "存放柜、标识牌及配件", jiaaed: "✓ 集团内一站配齐" },
];

// ── Subscription tiers / matrix (./subscription.ts) ──
export const subscriptionTierZh: typeof subscriptionTierEn = {
  "managed-basic": { bestFor: "中小企业 · 商铺 · 健身房 · 公寓", badge: null, specialNote: `按年付费${thb(RENTAL_PRICES.annual)}` },
  "managed-pro": { bestFor: "学校 · 工厂 · 办公楼", badge: "推荐", specialNote: null },
  "managed-elite": { bestFor: "大型机构 / 多分支机构", badge: null, specialNote: null },
};

// Same row order and the same ✓ / – pattern as the Thai matrix (checked in rental-zh.test.ts).
export const subscriptionMatrixZh: FeatureMatrixRowEn[] = [
  { feature: "HeartSave Y8 GPS定位追踪", values: { "managed-basic": true, "managed-pro": true, "managed-elite": true } },
  { feature: "员工在线心肺复苏与AED课程（cpr.morroo.com）", values: { "managed-basic": "10人", "managed-pro": "30人", "managed-elite": "不限人数" } },
  { feature: "设备故障更换（SLA）", values: { "managed-basic": "48小时", "managed-pro": "48小时", "managed-elite": "24小时" } },
  { feature: "年度报告 + 服务热线", values: { "managed-basic": true, "managed-pro": true, "managed-elite": true } },
  { feature: "现场检查（次/年）", values: { "managed-basic": "每年1次", "managed-pro": "每年1次", "managed-elite": "每年2次" } },
  { feature: "员工培训（次/年）", values: { "managed-basic": "在The Street参加迷你课程", "managed-pro": "每年1次上门培训", "managed-elite": "每年2次上门培训" } },
  { feature: "培养机构内部讲师", values: { "managed-basic": false, "managed-pro": false, "managed-elite": true } },
  { feature: "电子邮件提醒", values: { "managed-basic": false, "managed-pro": true, "managed-elite": true } },
  { feature: "Cloud Dashboard管理系统", values: { "managed-basic": false, "managed-pro": false, "managed-elite": true } },
  { feature: "安装点标识牌", values: { "managed-basic": false, "managed-pro": false, "managed-elite": "2块（含存放柜）" } },
];

export const rentVsBuyZh: typeof rentVsBuyEn = [
  {
    dimension: "初期投入",
    buy: `需一次性全额支付（现金${thb(SAFETY_PREMIUM_PRICING.cash)} / 账期付款或政府采购${thb(SAFETY_PREMIUM_PRICING.credit)}）`,
    subscribe: "无需大额一次性支出",
  },
  { dimension: "维护保养", buy: "由机构自行管理", subscribe: "专业团队定期维护" },
  {
    dimension: "电池/电极片到期提醒",
    buy: "需自行跟踪",
    subscribe: `由我们的团队跟踪并更换 · ${tiersWith("แจ้งเตือนทางอีเมล (Email Alert)")}等级提供电子邮件提醒`,
  },
  {
    dimension: "员工培训",
    buy: "首次培训已含在一次性购买套餐（Safety Premium）中，之后需自行安排或另购课程",
    subscribe: "所有等级均含培训：STANDARD在The Street参加迷你课程 · PRO/ELITE每年上门培训",
  },
  {
    dimension: "适合的机构",
    buy: "有团队可自行维护设备的机构",
    subscribe: "需要持续保障和专业维护的机构",
  },
];

// ── Subscription page FAQ (Chinese counterpart of subscriptionFaqCategories in ./faqs.ts) ──
const trainingRow = subscriptionMatrixZh.find((r) => r.feature === "员工培训（次/年）")!;
const tierTraining = subscriptionTiers
  .filter((t) => trainingRow.values[t.id] !== false)
  .map((t) => `${t.name}${trainingRow.values[t.id]}`)
  .join(" · ");

const reg = PRIMEDIC_REGULATORY;
// Thai legal names are kept in their registered English form (no invented Chinese company names).
const IMPORTER_ZH = "Yuwell Medical (Thailand) Co., Ltd.";
const fdaLineZh = reg.fda
  ? `泰国FDA注册号${reg.fda}${reg.fdaValidUntil ? `（有效期至${formatDate(reg.fdaValidUntil, "zh")}）` : ""}`
  : "";

export const subscriptionFaqCategoriesZh: FaqCategory[] = [
  {
    category: "AED租赁服务简介",
    items: [
      {
        question: "什么是AED租赁服务？适合哪些机构？",
        answer:
          "机构以按月付费代替大额采购，即可获得一台AED及全套维护服务。适合希望设备随时可用、又不想自行维护设备的机构。",
      },
    ],
  },
  {
    category: "价格、合同与性价比",
    items: [
      {
        question: "租金起价多少？合同期多长？",
        answer: `平均每月${thb(STANDARD_MONTHLY)}起（STANDARD，按年付费${thb(RENTAL_PRICES.annual)}）。标准合同期为1年，可根据机构需要选择${subscriptionTiers.map((t) => t.name).join(" / ")}服务等级。`,
      },
    ],
  },
  {
    category: "AED的安装与维护",
    items: [
      {
        question: "由谁负责维护并检查设备是否处于就绪状态？",
        answer:
          "由我们的团队定期维护，检查电池、电极片及设备运行状况，并根据服务等级在必要时更换耗材、提供备用机。",
      },
    ],
  },
  {
    category: "紧急情况与实际使用",
    items: [
      {
        question: "设备用于实际救援后，需要做什么？",
        answer:
          "每次实际使用后都必须更换一套新的电极片。请及时通知我们的团队，以便准备替换耗材并检查设备，使其尽快恢复可用状态。",
      },
    ],
  },
  {
    category: "后台系统与提醒",
    items: [
      {
        question: "Dashboard系统和提醒功能如何运作？",
        answer:
          "Cloud Dashboard可在同一界面查看多个地点的设备状态，在线检查电池、电极片及自检结果，并在部件即将到期或出现问题时自动发送提醒（视服务等级而定）。",
      },
    ],
  },
  {
    category: "培训与人员准备",
    items: [
      {
        question: "是否提供员工培训？多久一次？",
        answer: `所有服务等级均提供培训：${tierTraining}。授课讲师均已完成BLS Instructor Course，ELITE等级还可协助机构培养内部讲师。`,
      },
    ],
  },
  {
    category: "法规与注册文件",
    items: [
      {
        question: "租赁的设备是否符合标准和法规要求？",
        answer: reg.published
          ? `我们提供的HeartSave AED已获泰国FDA注册（${fdaLineZh}），由${IMPORTER_ZH}进口。可提供注册文件及规格资料供采购使用，我们的团队也可就安装点选择提供建议。`
          : `HeartSave AED为医疗器械，由${IMPORTER_ZH}进口。${reg.pendingNote}`,
      },
    ],
  },
];
