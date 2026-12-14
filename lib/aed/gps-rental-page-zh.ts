// Simplified Chinese sibling of ./gps-rental-page.ts (the /aed/gps-rental landing copy). Same structure and order as
// ./gps-rental-page-en.ts, numbers read from the same price/terms/tier modules. Thai remains the source of truth.
//
// The brief the Thai module enforces applies equally here: nothing promises live GPS tracking, the patient's exact
// position, an automatic 1669 link, 24-hour service beyond what a tier offers, free training on every plan, or
// unproven site/rescue counts; no government body is named.
import type { FAQ } from "./faqs";
import { yuwellGpsAed, primedicSharedSpecs } from "./primedic";
import { RENTAL_DEPOSITS } from "./rental";
import { RENTAL_LATE_RETURN_PER_DAY, RENTAL_PRICES, STANDARD_MONTHLY, THREE_YEAR_DISCOUNT } from "./rental-prices";
import { subscriptionMatrix, tiersWith } from "./subscription";
import { FROM_MONTHLY, type Photo, type Pkg, type QuoteNeed } from "./gps-rental-page";
import { SELF_TEST_INTERVAL_ZH } from "./monitoring-page-zh";
import { subscriptionMatrixZh } from "./rental-zh";
import { money } from "@/lib/i18n/format";

const thb = (n: number) => money(n, "zh");
const pct = (n: number) => `${Math.round(n * 100)}%`;
const spec = (label: string) => primedicSharedSpecs.find((s) => s.label === label)?.value ?? "";
// Tier values from the Chinese matrix (same row order as the Thai one).
const matrixZh = (thaiFeature: string) => subscriptionMatrixZh[subscriptionMatrix.findIndex((r) => r.feature === thaiFeature)]?.values;
// "ทุก 24 ชั่วโมง (บันทึกผลได้ 3,650 ครั้ง)" → the log size, language-neutral digits.
const selfTestLog = spec("Self-test อัตโนมัติ").match(/\(.*?([\d,]{3,}).*?\)/)?.[1] ?? "";

export const PRICE_FROM_ZH = thb(FROM_MONTHLY);
export const PRICE_NOTE_ZH =
  `可选择按月付费${thb(RENTAL_PRICES.annualMonthly)}/月（合同期${RENTAL_PRICES.annualMonthlyMinMonths}个月），或按年付费${thb(RENTAL_PRICES.annual)}/年 · 不含7%增值税 · ` +
  `押金：按月方案${thb(RENTAL_DEPOSITS.flex)} / 按年方案${thb(RENTAL_DEPOSITS.annual)}（按年方案如有采购订单，可酌情免除）· ` +
  "配送、预付款及增值服务以报价单和租赁合同为准";

export const PRODUCT_PHOTOS_ZH: Pick<Photo, "alt" | "caption">[] = [
  { alt: "红色Yuwell HeartSave Y8 GPS自动体外除颤器，顶部为OK状态指示灯", caption: "斜侧视图" },
  { alt: "HeartSave AED正面，机盖闭合", caption: "正面" },
  { alt: "开盖状态的HeartSave Y8，可见电极片及按压传感器（CPR反馈）", caption: "开盖" },
  { alt: "HeartSave Y8电极片", caption: "电极片" },
];

export const RENT_AUDIENCES_ZH = [
  "住宅小区 / 物业管理法人",
  "公寓 / 共管公寓楼",
  "工厂 / 工业园区",
  "企业 / 办公楼",
  "酒店、度假村、高尔夫球场",
  "中小学、大学、公共场所",
  "活动主办方（短期/长期）",
];

export const PAIN_POINTS_ZH: { title: string; desc: string }[] = [
  { title: "电池电量耗尽或即将到期", desc: "负责人可能直到需要使用时才发现" },
  { title: "电极片（Electrode Pad）已过期", desc: "电极片有有效期，须按时更换" },
  { title: "设备异常却无人检查", desc: "未按周期进行检查" },
  { title: "AED分布多处，难以跟踪", desc: "设备的跟踪与管理成为工作人员的负担" },
];
export const PAIN_NOTE_ZH =
  "监控系统可以减轻跟踪负担，但不能完全取代现场检查——所有方案仍按合同周期进行现场检查";

export const PRODUCT_FEATURES_ZH: { title: string; desc: string }[] = [
  { title: "成人和儿童均可使用", desc: `设有儿童模式按钮，按使用手册，儿童能量为${spec("พลังงานเด็ก (ค่าเริ่มต้น)")}` },
  { title: "语音操作指导", desc: "心肺复苏语音指导支持4种语言（泰语 / 英语 / 中文 / 德语）· 半自动电击（Shock）按钮" },
  { title: "自动自检（Self-test）", desc: `${SELF_TEST_INTERVAL_ZH}自检一次（最多可记录${selfTestLog}次结果）` },
  { title: "按压传感器（CPR反馈）", desc: "随HeartSave Y8附带，通过语音提示按压节奏和力度" },
  { title: "通过4G网络传输数据", desc: "视机型和设置而定，可通过支持的系统远程查看设备状态" },
  { title: "事件报告及GPS位置", desc: "在系统收到设备数据时提供（并非持续实时追踪）" },
];

export const CLOUD_CAPABILITIES_ZH: { title: string; desc: string }[] = [
  { title: "云端监控", desc: "通过在线系统查看多个地点的设备状态" },
  { title: "电池/电极片监测", desc: "按设备和系统上报的数据显示电池及电极片信息" },
  { title: "自检结果", desc: "按收到的数据周期显示设备自检结果" },
  { title: "设备告警", desc: "系统支持的事件及异常提醒" },
  { title: "GPS定位", desc: "按系统收到的坐标和时间显示设备位置" },
  { title: "事件记录", desc: "设备开机事件及已记录活动的历史" },
];

export const GPS_SCENARIO_ZH = [
  "AED安装在A点",
  "300–500米外有人倒地",
  "施救者将AED带到现场",
  "在患者身旁打开AED",
  "设备通过4G网络发送事件数据及检测到的坐标",
  "系统按收到的数据显示最新位置",
];
export const GPS_LIMITS_ZH = [
  "AED的坐标并不能在所有情况下确认患者的位置",
  "定位精度取决于信号和周边环境",
  "并非持续实时的GPS追踪系统",
  "系统未与1669急救中心自动连接",
];
export const EMERGENCY_REMINDER_ZH = "发现有人意识丧失且无呼吸：拨打1669 · 立即开始心肺复苏 · 尽快取得并使用AED";

const monthMin = RENTAL_PRICES.flexMinMonths;
export const PACKAGES_ZH: Pkg[] = [
  {
    id: "gps-monthly",
    name: "AED GPS——按月付费",
    price: `${PRICE_FROM_ZH}/月`,
    priceNote: `按月付费 · 合同期${RENTAL_PRICES.annualMonthlyMinMonths}个月 · 不含增值税`,
    points: [
      `${yuwellGpsAed.name}，配电极片和电池`,
      "按所支持的服务，通过监控系统查看设备状态",
      `押金${thb(RENTAL_DEPOSITS.flex)} · 按合同预付`,
      "适合希望按月分期付款的机构",
    ],
    cta: "获取按月方案报价",
    need: "rent",
    featured: true,
  },
  {
    id: "gps-annual",
    name: "AED GPS——按年付费",
    price: `${thb(RENTAL_PRICES.annual)}/年`,
    priceNote: `按年付费 · 平均${thb(STANDARD_MONTHLY)}/月 · 不含增值税`,
    points: [
      `${yuwellGpsAed.name}，配监控系统`,
      `与按月付费12次相比，每年节省${thb(RENTAL_PRICES.annualMonthly * 12 - RENTAL_PRICES.annual)}`,
      `押金${thb(RENTAL_DEPOSITS.annual)}（如有采购订单，可酌情免除）`,
      `3年合同优惠${pct(THREE_YEAR_DISCOUNT)}（以条款为准）`,
    ],
    cta: "获取按年方案报价",
    need: "rent",
  },
  {
    id: "gps-cabinet",
    name: "AED GPS + 存放柜",
    price: "以报价单为准",
    priceNote: "视存放柜类型及合同而定",
    points: ["AED GPS配壁挂式或落地式存放柜（可选）", "监控系统", "按指定地点安装"],
    cta: "获取含存放柜报价",
    need: "rent",
  },
  {
    id: "corporate",
    name: "企业 / 政府机构",
    price: "按项目单独报价",
    priceNote: `多台年租：2–4台${thb(RENTAL_PRICES.annual2to4Units)} · 5台及以上${thb(RENTAL_PRICES.annual5PlusUnits)}，每台/年`,
    points: ["租赁或采购多台设备", "在一个系统中跟踪多个地点的状态", "安装及维护保养", "心肺复苏/AED培训计划"],
    cta: "获取项目报价",
    need: "project",
  },
];
export const PACKAGE_FINE_PRINT_ZH =
  `${thb(RENTAL_PRICES.annualMonthly)}/月方案为${RENTAL_PRICES.annualMonthlyMinMonths}个月合同、按月付费；${thb(RENTAL_PRICES.annual)}/年方案按年付费 · 不含增值税 · ` +
  `存放柜、曼谷以外地区的运输/安装费及增值服务以报价单为准 · 逾期归还按每天${thb(RENTAL_LATE_RETURN_PER_DAY)}计费 · ` +
  `短期租赁另有按天、按周及FLEX方案（FLEX ${thb(RENTAL_PRICES.flexMonthly)}/月，最短${RENTAL_PRICES.flexMinMonths}个月）`;

const sla = matrixZh("เปลี่ยนเครื่องเมื่อเสีย (SLA)");
const visits = matrixZh("ตรวจเช็กหน้างาน (ครั้ง/ปี)");
export const SERVICE_ITEMS_ZH: { title: string; desc: string }[] = [
  { title: "定期检查设备数据", desc: "我们的团队在系统中查看设备状态" },
  { title: "发现异常及时提醒", desc: `我们的团队会联系设备负责人 · ${tiersWith("แจ้งเตือนทางอีเมล (Email Alert)")}等级提供电子邮件提醒` },
  { title: "跟踪耗材更换日期", desc: "年度方案及弹性方案中，出租方在整个合同期内保持电池和电极片处于可用状态" },
  { title: "设备故障时提供备用机", desc: `正常使用下发生故障，按合同在${sla?.["managed-basic"]}（STANDARD/PRO）· ${sla?.["managed-elite"]}（ELITE）内提供` },
  { title: "现场检查", desc: `STANDARD/PRO ${visits?.["managed-basic"]} · ELITE ${visits?.["managed-elite"]}` },
  { title: "按套餐安装及培训", desc: "年度方案含送货及安装 · 培训视所选服务等级而定" },
];

const trainingRow = matrixZh("อบรมพนักงาน (ครั้ง/ปี)");
export const TRAINING_COURSES_ZH = ["心肺复苏（CPR）/AED", "基础生命支持（BLS）", "急救（First Aid）", "在JIA TRAINER CENTER培训", "在贵单位现场培训", "在线课程及复训"];
export const TRAINING_NOTE_ZH =
  `租赁方案所含培训：STANDARD ${trainingRow?.["managed-basic"]} · PRO ${trainingRow?.["managed-pro"]} · ELITE ${trainingRow?.["managed-elite"]}——` +
  "如需增加培训或设备加培训套餐，欢迎索取报价";

export const SURVIVOR_ZH = {
  title: "JIA支持每一位挺身救人的施救者",
  body: `我们对自己的设备和培训充满信心——如使用JIA CPR的AED成功救人（患者存活），我们将奖励${thb(10_000)}，共同庆祝每一个被挽救的生命。`,
  note: "条件以公司规定为准 · 须为紧急情况下的实际使用且可核实 · 详情请通过LINE咨询 · 不构成对救治结果的保证 · 不披露患者信息",
};

export const ENTERPRISE_GROUPS_ZH = [
  "急救医疗服务机构",
  "地方政府组织",
  "医院及公共卫生机构",
  "管理数十至数千个AED点位的项目方",
  "需要系统及长期维护服务的机构",
];
export const ENTERPRISE_ITEMS_ZH = [
  "通过云端管理大批量设备",
  "GPS 4G及事件数据",
  "为各点位负责人提供培训",
  "按合同SLA进行维护保养",
  "面向机构的报告",
  "评估项目全生命周期总成本，对比一次性购买与长期租赁",
];

export const QUOTE_NEEDS_ZH: { id: QuoteNeed; label: string }[] = [
  { id: "rent", label: "租赁" },
  { id: "buy", label: "购买" },
  { id: "consult", label: "咨询" },
  { id: "demo", label: "预约系统演示" },
  { id: "proposal", label: "机构方案书" },
  { id: "project", label: "项目报价" },
];

export const GPS_RENTAL_FAQS_ZH: FAQ[] = [
  {
    question: "租用AED需要多少钱？",
    answer: `可选择按月付费${thb(RENTAL_PRICES.annualMonthly)}/月（合同期${RENTAL_PRICES.annualMonthlyMinMonths}个月），或按年付费${thb(RENTAL_PRICES.annual)}/年（平均约${thb(STANDARD_MONTHLY)}/月），均不含增值税 · 2–4台${thb(RENTAL_PRICES.annual2to4Units)}，5台及以上${thb(RENTAL_PRICES.annual5PlusUnits)}，每台/年 · 最终价格以报价单为准`,
  },
  {
    question: "需要缴纳押金吗？",
    answer: `${RENTAL_PRICES.annualMonthlyMinMonths}个月合同的按月付费方案押金为${thb(RENTAL_DEPOSITS.flex)} · 按年付费方案押金为${thb(RENTAL_DEPOSITS.annual)}（如有采购订单，可酌情免除）· 预付条件及押金退还以合同约定为准`,
  },
  {
    question: "最短租期是几个月？",
    answer: `按月付费${thb(RENTAL_PRICES.annualMonthly)}的方案合同期为${RENTAL_PRICES.annualMonthlyMinMonths}个月（并非仅租1个月的价格）· 按年付费方案最短合同期为1年 · FLEX最短${monthMin}个月，另有单独的短期租赁方案`,
  },
  {
    question: "GPS 4G系统如何运作？",
    answer:
      "视机型和设置而定，设备通过4G网络将自检结果、电池/电极片状态以及事件数据和检测到的坐标发送至PRIMEDIC CLOUD系统。我们的团队看到的是系统最近一次收到的数据，并非持续实时的位置追踪",
  },
  {
    question: "如果设备被从存放柜中取出，系统会知道吗？",
    answer:
      "设备开机使用时会记录事件，并在有信号时发送至系统。开柜门即时提醒功能取决于所选存放柜的类型，具体请按柜型咨询我们的团队",
  },
  {
    question: "如果设备没有4G信号会怎样？",
    answer:
      "AED仍可正常电击并提供语音指导，因为救援本身不需要信号。设备恢复连接后数据会上传至系统，此外仍按合同周期进行现场检查",
  },
  {
    question: "电池或电极片即将到期时由谁负责？",
    answer:
      "年度方案及弹性方案中，出租方在整个合同期内保持电池和电极片处于可用状态，我们的团队会在系统中跟踪到期日期并预约更换",
  },
  {
    question: "AED用于实际救援后，是否有额外费用？",
    answer: `按年付费的STANDARD方案及FLEX方案，按合同约定在实际救援后更换电极片 · 12个月合同的按月付费方案及活动方案，请按套餐与我们的团队确认费用 · 患者存活且符合规定条件的，可参加${thb(10_000)}奖励计划`,
  },
  {
    question: "是否提供曼谷以外地区的安装和培训？",
    answer: "提供。曼谷以外地区的运输、安装及培训差旅费用以报价单为准，请在表单中注明所在府，以便我们的团队为您报价",
  },
  {
    question: "可以租用多台设备并在同一个Dashboard中查看吗？",
    answer: `可以。我们的团队在同一系统中查看所有设备 · ${tiersWith("ระบบควบคุม Cloud Dashboard")}等级的机构可自行登录查看Dashboard · 租用台数越多，单台价格越低`,
  },
];
