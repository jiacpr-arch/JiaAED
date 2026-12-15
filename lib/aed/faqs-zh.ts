import { LINE_OA_ID } from "./line";
import { CONSUMABLE_LIFETIME_YEARS, primedicModels, yuwellGpsAed } from "./primedic";
import { products } from "./products";
import { PRIMEDIC_REGULATORY } from "./regulatory";
import { common as enCommon } from "@/lib/i18n/dictionaries/en/common";
import { formatDate, money } from "@/lib/i18n/format";
import type { FAQ } from "./faqs";

// Simplified Chinese sibling of `faqs` (lib/aed/faqs.ts). Same questions, same order, same catalog-driven
// numbers — only the wording is translated. Thai remains the source of truth; keep the three in step.

const price = (n: number) => money(n, "zh");
const modelPrice = (id: string) => primedicModels.find((m) => m.id === id)!.price;
const productPrice = (id: string) => products.find((p) => p.id === id)!.price;

const reg = PRIMEDIC_REGULATORY;
// Legal company names stay in their Latin/English form (same as the English site).
const importer = enCommon.regulatory.importer;
const advertiser = enCommon.regulatory.advertiser;

// Chinese counterparts of the Thai catalog phrases (TRAINING_POLICY, consumableLifetimeText, warrantyLine, fdaLine, adLicensesLine).
const trainingPolicy =
  "Safety Premium套餐及Safety Start租购方案包含曼谷地区上门授课的心肺复苏与AED迷你课程（Mini Course，5–7人，2小时）· 单独购买设备不含课程（可另行加购培训课程，请咨询销售团队）";
const consumableLifetime = `电极片自生产日期起有效期不少于${CONSUMABLE_LIFETIME_YEARS.pads}年，电池不少于${CONSUMABLE_LIFETIME_YEARS.battery}年（请按包装袋/电池上标注的有效期更换）`;
const warranty = `设备保修：${[
  ...primedicModels.map((m) => `${m.id.replace("primedic-", "").toUpperCase()} ${m.warrantyYears}年`),
  `GPS型号${yuwellGpsAed.warrantyYears}年`,
].join(" · ")}`;
const fdaLineZh = reg.fda
  ? `泰国FDA注册号：${reg.fda}${reg.fdaValidUntil ? `（有效期至${formatDate(reg.fdaValidUntil, "zh")}）` : ""}`
  : "";
const adLicensesZh = reg.adLicenses.map((l) => `编号${l.number}（${l.covers.replace(/^HeartSave\s+/, "")}）`).join("及");

export const faqsZh: FAQ[] = [
  {
    question: "鱼跃HeartSave Y2 AED价格是多少？",
    answer: `鱼跃（Yuwell）HeartSave Y2（推荐型号，彩色心电显示屏）售价${price(productPrice("i7"))}（不含增值税），带壁挂箱款${price(productPrice("i7-cabinet"))}，带落地支架款${price(productPrice("i7-floor"))}。如需起价更低的型号，可选择PRIMEDIC HeartSave Y0，售价${price(modelPrice("primedic-y0"))}。${trainingPolicy}。可开具税务发票，企业、医院及政府机构可享专属价格，欢迎通过LINE ${LINE_OA_ID}咨询。`,
  },
  {
    question: "鱼跃HeartSave Y2 AED是否已获泰国FDA注册？",
    answer: reg.published
      ? `已获注册，${fdaLineZh}，涵盖HeartSave Y0/Y8/Y2系列，由${importer}进口；并持有医疗器械广告许可证${adLicensesZh}，由${advertiser}经销。`
      : `本产品为由${importer}进口的医疗器械——${reg.pendingNote}`,
  },
  {
    question: "操作难吗？从未用过的人会使用吗？",
    answer:
      "设备提供分步泰语语音提示，并在屏幕上显示静态图示，使用者按3个步骤操作即可（建议完成心肺复苏与AED培训）：开机 → 贴上电极片 → 按语音提示按下电击（Shock）按钮。",
  },
  {
    question: "AED可以用于儿童吗？",
    answer:
      "可以，成人和儿童（3岁及以上）均可使用——通过机身上的儿童模式按钮切换模式。成人模式采用递增式电击能量200 → 300 → 360 J，儿童模式为50 → 70 → 100 J，设备会自动分析心律并选择能量等级。",
  },
  {
    question: "鱼跃HeartSave Y2 AED能否手动设定电击能量？",
    answer:
      "使用者无法自行设定能量。设备采用依据国际指南（ILCOR/AHA）预设的递增式方案，从较低能量开始逐级递增（成人200→300→360J）。Y2的亮点在于彩色心电显示屏，可实时显示CPR质量（按压频率/深度/胸廓完全回弹），帮助施救者即时调整按压动作。",
  },
  {
    question: "鱼跃HeartSave Y2 AED需要连接互联网吗？",
    answer:
      "不需要。设备无需任何连接即可实现全部功能，无需订阅服务，也无需登录管理平台（dashboard），只需开机 → 贴上电极片 → 按语音引导按下电击按钮。使用数据保存在设备内（SD卡），需要核查时可通过USB导出。如需通过GPS实时追踪设备位置和状态，可另选内置GPS的鱼跃AED（Yuwell AED）。",
  },
  {
    question: "电击准备需要几秒？",
    answer: "在200J能量下，设备可在≤5秒内完成心律分析并充电就绪（需充满360J时≤12秒）。",
  },
  {
    question: "电池可以使用多久？",
    answer: `电池为一次性LiMnO₂ 12V 4.2Ah电池（不可充电），在360J能量下可电击≥200次，并具备自动自检功能（最多3,650次），确保设备随时处于可用状态，且数据完整记录——心电10小时 · 事件2,000条 · 音频2小时 · CPR数据10小时 · 使用期限：${consumableLifetime}`,
  },
  {
    question: "鱼跃HeartSave Y2 AED防水防尘吗？",
    answer: "防水防尘。设备符合IP55标准，可防溅水和防尘，适合室内及半户外等多种安装场所。",
  },
  {
    question: "能否开具税务发票和报价单？",
    answer: `可以。我们支持政府、医院及私营企业采购，文件齐全——报价单、税务发票、送货单以及泰国FDA注册文件和广告许可证文件。欢迎通过LINE ${LINE_OA_ID}咨询。`,
  },
  {
    question: "是否提供售后服务？",
    answer: `提供。我们的泰国技术团队在设备整个使用寿命期内提供咨询与维护服务，全国配送，并提供安装及使用演示。${warranty}。具体条款请通过LINE ${LINE_OA_ID}咨询销售团队。`,
  },
  {
    question: "AED应安装在哪些地方？",
    answer:
      "应安装在人员聚集的场所，如办公室、学校、工厂、商场、健身房、体育场、住宅小区、公寓、政府机关和医院等，并安装在3分钟内可取用的位置。Jia Raksa团队免费提供安装位置选择建议。",
  },
];
