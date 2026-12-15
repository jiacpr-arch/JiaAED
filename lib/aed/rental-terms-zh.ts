// Simplified Chinese sibling of ./rental-terms.ts (rental terms table + contract clauses).
// A reference translation: the Thai text prevails (the page says so). Numbers come from the same constants as the Thai.
// Same rows, same order, same clause numbering as ./rental-terms.ts and ./rental-terms-en.ts — keep them in step.

import {
  ANNUAL_EARLY_TERMINATION_SHARE,
  RENEWAL_REMINDER_DAYS,
  RENTAL_LATE_RETURN_PER_DAY,
  RENTAL_PRICES,
  RENTAL_REPLACEMENT_VALUE,
  THREE_YEAR_DISCOUNT,
} from "./rental-prices";
import { RENTAL_DEPOSITS } from "./rental";
import { subscriptionTiers } from "./subscription";
import type { RentalClause, RentalTermsRow } from "./rental-terms";
import { money } from "@/lib/i18n/format";

const thb = (n: number) => money(n, "zh");
const pct = (n: number) => `${Math.round(n * 100)}%`;
const tierNames = subscriptionTiers.map((t) => t.name).join(" / ");

export const rentalTermsTableZh: RentalTermsRow[] = [
  {
    topic: "租期",
    short: "按天、按周、14天或1个月",
    flex: `连续租用${RENTAL_PRICES.flexMinMonths}–11个月`,
    annual: `1年或3年（优惠${pct(THREE_YEAR_DISCOUNT)}）· ${tierNames}`,
  },
  {
    topic: "押金（可退还）",
    short: `活动：信用卡预授权${thb(RENTAL_DEPOSITS.eventCardHold)}（6天内释放）或现金${thb(RENTAL_DEPOSITS.eventCash)}；7天及以上仅收现金 · 1个月：${thb(RENTAL_DEPOSITS.flex)}（企业${thb(RENTAL_DEPOSITS.flexCorporate)}）`,
    flex: `${thb(RENTAL_DEPOSITS.flex)}（企业${thb(RENTAL_DEPOSITS.flexCorporate)}）`,
    annual: `${thb(RENTAL_DEPOSITS.annual)}（凭采购订单可免）`,
  },
  {
    topic: "所有权",
    short: "合同期内设备归出租方所有",
    flex: "合同期内设备归出租方所有",
    annual: "合同期内设备归出租方所有",
  },
  {
    topic: "逾期归还",
    short: `按每天${thb(RENTAL_LATE_RETURN_PER_DAY)}计收租金，直至归还`,
    flex: `合同到期后按每天${thb(RENTAL_LATE_RETURN_PER_DAY)}计收租金`,
    annual: `合同到期后按每天${thb(RENTAL_LATE_RETURN_PER_DAY)}计收租金`,
  },
  {
    topic: "提前解约",
    short: "已预订期间的租金不予退还",
    flex: `须付满最低${RENTAL_PRICES.flexMinMonths}个月租金，此后可在下一个账单周期前通知解约`,
    annual: `支付剩余月份租金的${pct(ANNUAL_EARLY_TERMINATION_SHARE)}`,
  },
  {
    topic: "续约",
    short: "不自动续约",
    flex: "不自动续约，可转为年度方案",
    annual: `不自动续约，到期前${RENEWAL_REMINDER_DAYS}天发出提醒`,
  },
  {
    topic: "正常使用下设备故障",
    short: "提供备用机",
    flex: "24–48小时内更换备用机",
    annual: "24–48小时内更换备用机，另每年检查1次",
  },
  {
    topic: "用于实际救援",
    short: "电极片按实际费用收取",
    flex: "免费更换电极片",
    annual: "免费更换电极片",
  },
  {
    topic: "设备丢失或因使用不当损坏",
    short: "按重置价值赔偿，优先从押金中扣除",
    flex: "按重置价值赔偿，优先从押金中扣除",
    annual: "按重置价值赔偿，优先从押金中扣除",
  },
];

export const replacementValueLineZh = `重置价值：设备${thb(RENTAL_REPLACEMENT_VALUE.unit)} · 电极片${thb(RENTAL_REPLACEMENT_VALUE.pads)} · 电池${thb(RENTAL_REPLACEMENT_VALUE.battery)}`;

export const rentalContractClausesZh: RentalClause[] = [
  {
    title: "第1条　租赁物及租赁方案",
    items: [
      "1.1出租方按合同载明的数量、设备序列号及使用地点，出租AED及配套电极片、电池、便携包和使用手册。",
      "1.2租赁方案、租期、租金及押金以合同和报价单载明的为准。",
    ],
  },
  {
    title: "第2条　租金及支付",
    items: [
      "2.1租金不含增值税（VAT），须按约定周期（按天 / 按月 / 按年）在交付前或周期开始前预付。",
      "2.2出租方按付款周期开具税务发票。承租方如代扣代缴税款，须在15天内提交扣缴税款证明。",
    ],
  },
  {
    title: "第3条　押金",
    items: [
      "3.1承租方应于签约当日或交付前按所选方案缴纳押金。",
      "3.2设备完整且状况正常归还后，出租方在15天内全额退还押金；如有损坏赔偿、欠付租金或逾期费用，先行扣除后退还余额。",
      "3.3以信用卡预授权作为押金的，如承租方在预授权到期前仍未归还设备，出租方有权扣收全部预授权金额，并在收回设备后退还余额；退款时扣除租金、逾期费用、损坏赔偿以及退还部分对应的刷卡手续费（支付服务商不退还该手续费）。该手续费由承租方承担。",
    ],
  },
  {
    title: "第4条　所有权及使用",
    items: [
      "4.1合同期内设备归出租方所有。未经通知，承租方不得出售、质押、转租设备，或将其移出约定使用地点（紧急情况下用于救人除外）。",
      "4.2承租方应按使用手册保管设备、查看就绪状态指示灯；设备发出警示、出现故障、丢失或已被使用时，须在24小时内通知出租方。",
      "4.3不得撕除、遮挡或损毁设备标签及序列号，不得拆除或关闭设备的定位追踪系统。",
    ],
  },
  {
    title: "第5条　维护及备用机",
    items: [
      "5.1设备在正常使用下发生故障的，出租方在24–48小时内免费维修或提供备用机。",
      "5.2年度方案及弹性方案：出租方在整个合同期内保持电池和电极片处于可用状态，设备用于实际救援后免费更换电极片。活动方案及月租方案的电极片按实际费用收取。",
    ],
  },
  {
    title: "第6条　损坏及丢失",
    items: [
      `6.1设备或配件丢失，或因使用不当、跌落、撞击、液体或火灾而损坏的，承租方按重置价值赔偿（${replacementValueLineZh}），优先从押金中扣除。`,
      "6.2出租方不对患者的救治结果或存活情况负责，也不对违反使用手册造成的损失负责。出租方的赔偿责任总额以其依合同收取的租金为限，但因出租方故意或重大过失造成的除外。",
    ],
  },
  {
    title: "第7条　归还及逾期归还",
    items: [
      `7.1承租方须在合同到期当日归还设备及全部配件。逾期归还的，按每天${thb(RENTAL_LATE_RETURN_PER_DAY)}计收租金，直至归还。`,
      "7.2设备取送费用以报价单载明的为准。",
    ],
  },
  {
    title: "第8条　提前解约",
    items: [
      "8.1活动方案及月租方案：已预订期间的租金不予退还。",
      `8.2弹性方案：承租方须付满最低${RENTAL_PRICES.flexMinMonths}个月租金，此后可在下一个账单周期前通知解约。`,
      `8.3年度方案：承租方可提前解约，但须按合同租金标准支付剩余月份租金的${pct(ANNUAL_EARLY_TERMINATION_SHARE)}作为解约费。`,
      "8.4承租方欠付租金超过30天或违反第4条的，出租方可解除合同并立即收回设备。",
    ],
  },
  {
    title: "第9条　续约",
    items: [`合同不自动续约。出租方在到期前${RENEWAL_REMINDER_DAYS}天发出提醒；如需续约，须另行签订新合同或采购订单。`],
  },
  {
    title: "第10条　一般条款",
    items: [
      "未经书面同意，承租方不得转让合同项下的权利 · 个人数据仅在必要范围内依照泰国《2019年个人数据保护法》（B.E. 2562）收集和使用 · 本合同适用泰国法律",
    ],
  },
];
