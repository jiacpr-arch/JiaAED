// Simplified Chinese counterparts of the hand-written articles in ./articles.ts — same slugs, same order, same figures
// (taken from the same catalogue modules). Thai is the source of truth; this is a faithful translation, not new copy.
// Medical and regulatory statements are translated conservatively; do not add claims the Thai article does not make.
// An article without an entry here has no Chinese page (`findArticle(slug, "zh")` → undefined → 404 under /zh).

import { LINE_OA_ID } from "./line";
import { CONSUMABLE_LIFETIME_YEARS, primedicModels } from "./primedic";
import { RENTAL_PRICES, STANDARD_MONTHLY, THREE_YEAR_DISCOUNT, rentToOwnBreakdowns, rentToOwnTotal } from "./rental";
import { PRIMEDIC_REGULATORY } from "./regulatory";
import type { Article } from "./articles";
import { formatDate, money } from "@/lib/i18n/format";

const thb = (n: number) => money(n, "zh");
const modelPrice = (id: string) => primedicModels.find((m) => m.id === id)!.price;
const reg = PRIMEDIC_REGULATORY;
// Thai legal names stay in their registered English form (no invented Chinese company names).
const IMPORTER = "Yuwell Medical (Thailand) Co., Ltd.";
const ADVERTISER = "Jia Raksa Co., Ltd.";

const regulatoryQuote = reg.published
  ? `> 我们销售的设备（Yuwell / PRIMEDIC HeartSave）——泰国FDA注册号**${reg.fda}**
> （有效期至${formatDate(reg.fdaValidUntil!, "zh")}），由${IMPORTER}进口 ·
> 广告许可证${reg.adLicenses.map((l) => `**编号${l.number}**（${l.covers}）`).join("及")}
> 持证方：${ADVERTISER}`
  : "> 注册信息将在注册确认后公布。";

const rtoPremiums = rentToOwnBreakdowns.map((b) => Math.round((rentToOwnTotal(b) / b.cashPrice - 1) * 100));
const rtoPremiumLabel =
  Math.min(...rtoPremiums) === Math.max(...rtoPremiums)
    ? `${rtoPremiums[0]}%`
    : `${Math.min(...rtoPremiums)}–${Math.max(...rtoPremiums)}%`;

// Same wording as the rental page (RENTAL_TRAINING in ./rental.ts).
const TRAINING_INCLUDED = "在The Street Ratchada免费参加心肺复苏与AED迷你课程（Mini Course），5–7人（颁发电子证书）";
const TRAINING_ON_SITE = `外出上门培训${thb(4_000)}，另加差旅费`;

export const articlesZh: Article[] = [
  {
    slug: "what-is-aed",
    title: "什么是AED？为什么每个工作场所都应配备",
    description:
      "认识AED（Automated External Defibrillator，自动体外除颤器）：谁可以使用，以及它为何是重要的救命设备",
    publishedAt: "2025-09-15",
    readMinutes: 4,
    tags: ["AED", "基础知识"],
    content: `## 什么是AED

AED（Automated External Defibrillator）即自动体外除颤器，专为普通公众在有人发生心脏骤停（Sudden Cardiac Arrest）时使用而设计。设备会自动分析心电节律，并通过语音和图示指导施救。

## 工作原理

1. 设备通过电极片自动分析患者的心电节律
2. 如检测到可电击的异常心律（室颤/室速，VF/VT），设备会提示按下电击（Shock）按钮
3. 释放的电流可使心脏恢复正常节律

现代AED采用双相波（Biphasic），可根据患者阻抗自动调整能量——我们销售的设备成人能量为200–360焦耳，儿童模式为50–100焦耳

## 为什么需要AED

- 每延误1分钟未获救治，存活机会下降7–10%
- 救援人员到达现场通常需要8–10分钟以上
- 现场配有AED并在3–5分钟内使用，存活机会最高可提升至70%

## 谁可以使用

任何人——AED设计简单易用，开机后按泰语语音提示操作即可，无需医学知识；设备会自行判断是否需要电击，因此普通使用者也能安全使用

## 哪些场所应配备AED

- 办公室、商业楼宇
- 中小学、大学
- 工厂、仓库
- 健身房、体育场馆、游泳池
- 酒店、大型餐厅
- 购物中心、机场

如需咨询适合您场所的机型，请查看[产品页面](/aed)或[填写报价申请表](/quote)`,
  },
  {
    slug: "how-to-use-aed",
    title: "AED使用5步法（分步详解）",
    description: "简明的AED五步操作指南，附注意事项及电击后的后续处置",
    publishedAt: "2025-10-01",
    readMinutes: 3,
    tags: ["AED", "使用方法", "CPR"],
    content: `## AED使用5步法

### 1. 确认环境安全并呼救
- 确认现场环境安全
- 立即拨打1669
- 大声呼叫，请人取来最近的AED

### 2. 检查反应
- 轻拍患者双肩并大声呼唤
- 检查呼吸，时间不超过10秒
- 如无反应且无呼吸 → 立即开始心肺复苏（CPR）

### 3. 打开AED
- 打开机盖/按下电源（Power）键
- 按泰语语音提示操作
- 按电极片上的图示，将电极片贴在患者胸部

### 4. 让设备分析
- 设备分析时，切勿触碰患者
- 如设备提示电击 → 大声喊“离开！”，然后按下电击（Shock）按钮（设备就绪时会自行提示）
- 如设备未提示电击 → 继续心肺复苏

### 5. 立即继续心肺复苏
- 胸外按压30次 + 人工呼吸2次
- 持续进行，直到医疗团队到达，或设备每2分钟提示重新分析

## 注意事项

- 贴电极片前先擦干胸部
- 将患者移离潮湿地面/金属表面
- 我们销售的设备适用于成人及3岁及以上儿童——用于儿童时，请按下设备上的儿童模式按钮
- 电击能量出厂预设并自动递增（成人200 → 300 → 360J · 儿童50 → 70 → 100J），使用者无需自行调节
- 3岁以下儿童，请进行心肺复苏并听从1669急救人员的指导

[查看设备规格及泰国FDA文件](/docs)`,
  },
  {
    slug: "aed-maintenance-checklist",
    title: "AED维护检查清单：让设备时刻处于就绪状态",
    description: "AED每周/每月/每年检查项目，确保发生紧急情况时设备可以正常使用",
    publishedAt: "2025-10-20",
    readMinutes: 3,
    tags: ["AED", "维护保养"],
    content: `## 每日检查（自动自检）

我们销售的AED每24小时自动进行一次自检（Self-test），请查看设备正面的状态显示：
- 显示就绪状态 = 正常
- 出现提示音/警示信号或显示错误 = 需要检查（各符号含义请参阅随机附带的使用手册）

## 每周检查

- [ ] 状态显示为就绪，无警示信号
- [ ] 设备位于指定位置，标识清晰
- [ ] 便携包/存放柜未上锁，或备有备用钥匙

## 每月检查

- [ ] 打开机盖检查电极片状况（无鼓胀、未过期）
- [ ] **检查电极片有效期**（以包装袋上标注的日期为准）
- [ ] 在维护记录本上登记检查结果

## 每年检查

- [ ] 在电极片过期前更换（我们销售的设备：自生产日期起有效期不少于${CONSUMABLE_LIFETIME_YEARS.pads}年，以包装袋上的日期为准）
- [ ] 检查电池状况，并在到期前更换（自生产日期起有效期不少于${CONSUMABLE_LIFETIME_YEARS.battery}年）
- [ ] 通过USB导出ECG记录
- [ ] 进行一次完整自检

## 实际电击使用后

- 立即更换电极片（一次性使用）
- 导出ECG记录，提交给医疗团队
- 全面检查设备状况

需要维护服务？[联系我们的团队](/#contact)`,
  },
  {
    slug: "aed-standards-certifications",
    title: "购买AED前应核查的标准与认证",
    description:
      "在泰国合法销售的AED须具备哪些资质：泰国FDA注册、广告许可证、ISO 13485及CE——附采购前的核查方法",
    publishedAt: "2025-11-05",
    readMinutes: 4,
    tags: ["标准", "采购"],
    content: `## 为什么要关注标准

对于AED这类IIb类医疗器械，认证齐全并非品牌形象问题，而是法律和质量要求——它表明设备已通过独立实验室测试，能够在紧急情况下可靠使用。

## 必须具备的两项资质，否则违反泰国法律

### 1. 泰国FDA注册（医疗器械注册通知）
所有进口到泰国销售的AED，都必须在泰国食品药品监督管理局（Thai FDA）注册。
随时可以向销售方索取注册号——如对方无法提供，不建议购买。

### 2. 广告许可证
**与泰国FDA注册是两份不同的文件。** 发布医疗器械广告的销售方须另行取得广告许可证，
许可证上还会注明获准使用的“媒介”，例如网站名称。

${regulatoryQuote}

## 应关注的国际标准

### ISO 13485——医疗器械质量管理体系
证明工厂在整个生产及售后服务环节均建立了质量控制体系

### CE标志——欧洲安全标准
已通过欧盟医疗器械法规的符合性评估

### 设备遵循的复苏指南
应明确标注设备遵循哪一版美国心脏协会（AHA）指南——我们销售的设备遵循
AHA Guideline 2010/2015

## 政府采购

我们提供**技术规格书（TOR-ready spec）**，可在[/docs](/docs)下载——修改后即可直接附于招标文件中使用

需要其他文件或报价？[联系销售团队](/#contact)`,
  },
  {
    slug: "aed-price-guide",
    title: "2026年AED价格指南：购买、租赁还是租购，哪种适合贵机构",
    description:
      "比较拥有AED的三种方式——一次性购买、按月/按年租赁及租购，附实际价格及判断哪种方式更划算的思路",
    publishedAt: "2026-07-04",
    readMinutes: 6,
    tags: ["AED价格", "AED租赁", "选购指南"],
    content: `## AED起价多少

2026年泰国AED价格约为每台40,000–90,000 泰铢，视品牌和功能而定，例如CPR反馈传感器、GPS或在线状态报告系统。我们的一次性购买价格示例（不含增值税）：

- PRIMEDIC HeartSave Y0基础款——${thb(modelPrice("primedic-y0"))}
- Yuwell HeartSave Y2推荐款（彩色EKG屏）——${thb(modelPrice("primedic-y2"))}

但购机费用只是第一部分——许多机构容易忽略的是“设备全生命周期的维护费用”：电极片和电池须按有效期更换（我们销售的设备自生产日期起有效期不少于${CONSUMABLE_LIFETIME_YEARS.pads}年），另有年度检查。

## 方案一：一次性购买

适合有一次性采购预算、并有团队自行维护的机构。优点是长期总成本最低；需要注意的是，必须自行制定设备检查计划并按时更换耗材——电极片过期的设备，是无法救命的设备。

## 方案二：租赁（按月/按年）

适合不想大额投入，或希望有人代为维护设备的机构：

- 活动按天租——首日${thb(RENTAL_PRICES.eventFirstDay)}起 · 按周${thb(RENTAL_PRICES.eventWeekly)}
- 按月——1个月${thb(RENTAL_PRICES.oneMonth)}，无最低租期 · 连续租用${RENTAL_PRICES.flexMinMonths}–11个月${thb(RENTAL_PRICES.flexMonthly)}/月，适合临时工地或试用
- 按年——${thb(RENTAL_PRICES.annual)}/年（平均约${thb(STANDARD_MONTHLY)}/月），含安装、年度检查及故障备用机 · 3年合同优惠${Math.round(THREE_YEAR_DISCOUNT * 100)}%
- 按月及按年方案：${TRAINING_INCLUDED} · ${TRAINING_ON_SITE}

租赁的优势在于，设备就绪由出租方负责——电极片/电池到期有人更换，用于实际救援后免费更换电极片。

## 方案三：租购（分期付清后拥有设备）

按月付款，类似租赁，但合同到期后设备归机构所有。适合月度预算比资本预算更容易审批的单位。由于分期付款的性质，总费用比一次性现金购买高约${rtoPremiumLabel}。

## 快速选择

- 有整笔预算 + 有人维护 → 一次性购买
- 不想自行维护 / 希望24小时随时就绪 → 按年租赁
- 临时工程 / 活动 → 按天至按月租赁
- 资本预算难以通过，但月度预算可行 → 租购

查看全部套餐，请访问[AED套餐页面](/aed/packages)或[租赁方案](/aed/rental)——如需机构报价，请[在此填写表单](/quote)`,
  },
  {
    slug: "aed-rental-running-events",
    title: "路跑及活动租用AED：需要几台、放在哪里、费用多少",
    description:
      "写给路跑、演唱会及各类活动主办方的指南——为何规范的活动须在各点位配备AED、如何计算所需数量，以及无需购买的按天租赁选择",
    publishedAt: "2026-07-04",
    readMinutes: 5,
    tags: ["AED租赁", "路跑", "活动"],
    content: `## 为什么活动需要配备AED

心脏骤停也可能发生在看似健康的人身上——在全球范围内，路跑是经常有心脏骤停事件报告的活动，尤其是在接近终点、身体全力冲刺的阶段。每延误一分钟除颤，存活机会约下降7–10%；而由于道路封闭，救护车到达赛道中途事发地点的时间往往比平时更长。

因此，按国际标准办赛的主办方会规划AED布点，确保沿赛道全程可在3–5分钟内到达倒地者身边，包括固定点位和机动救援队（自行车/摩托车急救队）。

## 需要几台

普遍采用的思路是“到达时间”，而不仅是人数：

- 起点/终点——至少配备1台（风险最高的位置）
- 赛道沿线——设置点位或机动队，确保3–5分钟内到达倒地者身边
- 室内场馆/演唱会——每个主要区域1台，靠近急救点

因此，中等规模的10公里路跑通常需要3–6台，具体视赛道情况而定。

## 偶尔办活动，租比买更划算

一年只办几次活动，买设备存放并不划算（还需在全年确保电极片/电池不过期）。我们的按天租赁方案：

- 首日每台${thb(RENTAL_PRICES.eventFirstDay)} · 之后每天${thb(RENTAL_PRICES.eventNextDay)}
- 多日、多台活动可享打包套餐
- 送达及取回活动现场，电极片和电池均可直接使用
- 免费根据活动平面图建议布点位置

## 主办方检查清单

- 至少提前1–2周预订设备（路跑旺季设备很快被订满）
- 在活动地图上标注AED位置，并向所有工作人员做简报
- 在各点位安排受过心肺复苏培训的人员——我们可在活动前为您的团队提供[心肺复苏与AED培训](/training)

查看全部活动租赁方案，请访问[AED租赁页面](/aed/rental)，或通过LINE ${LINE_OA_ID}免费咨询布点方案`,
  },
  {
    slug: "aed-law-thailand",
    title: "泰国AED相关法规：哪些建筑须配备、谁可以使用、机构须做好哪些维护",
    description:
      "通俗易懂地梳理泰国与AED相关的法规和标准——建筑要求、公众使用，以及医疗器械注册",
    publishedAt: "2026-07-04",
    readMinutes: 6,
    tags: ["法规", "AED", "基础知识"],
    content: `## 普通公众可以使用AED吗

可以——根据泰国国家急救医学研究院（NIEM）的指引，泰国允许普通公众使用AED救助心脏骤停患者。AED专为没有医学背景的人安全使用而设计：设备会自行分析心律，仅在检测到可电击心律时才释放能量。

政府支持依照基础生命支持原则、出于善意的施救——担心“救了人反而惹麻烦”不应成为袖手旁观的理由，因为得不到救助的心脏骤停患者几乎没有存活机会。

## 哪些建筑被要求配备AED

依据建筑控制法颁布的部令（2021年修订版）规定，高层建筑和特大型建筑须在楼内配备AED。此外，多个政府部门鼓励在人流密集场所安装AED，例如体育场馆、客运站、购物中心和学校。

国际通行做法是将设备放置在取用后3–4分钟内可回到患者身边的位置，并配有醒目的AED标识。

相关要求会不定期更新——请查阅相关部门发布的最新公告，也可免费咨询我们的团队。

## 设备本身须具备哪些注册

- 泰国FDA注册——AED属于医疗器械，须在泰国食品药品监督管理局（Thai FDA）注册。购买前应每次向销售方索取注册号
- 广告许可证——发布医疗器械广告的销售方须持有相应的广告许可证
- 国际标准——选择通过CE / ISO 13485认证、并遵循现行AHA/ILCOR心肺复苏指南的设备

## 安装后机构的责任

“有设备”不等于“随时可用”——机构至少应建立以下维护机制：

- 定期查看设备状态指示灯，并记录检查结果
- 在电极片/电池到期前更换
- 至少每年为员工开展一次使用培训——详见[心肺复苏与AED培训课程](/training)
- 张贴位置标识，并让所有员工知道安装位置

不确定您的建筑是否在要求范围内，或应设置几个点位？[免费咨询](/quote)，或在[关于我们页面](/about)了解标准概况`,
  },
];
