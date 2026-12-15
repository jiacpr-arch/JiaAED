import type { DeepPartial } from "../../deep-merge";
import type { packages as Th } from "../th/packages";

// Simplified Chinese for /aed/packages, /aed/sets, package cards and the rent-vs-buy table.
// Translated from the Thai source (authoritative), cross-checked with ../en. Contract wording (ownership,
// cancellation, warranty) is translated faithfully — owner review recommended. Package / tier names stay in Latin.
// Missing keys fall back to English.
export const packages: DeepPartial<typeof Th> = {
  meta: {
    packages: {
      title: "AED + GPS套餐：一次性购买 / 租购 / 托管租赁",
      description:
        "机构配备自动体外除颤器（AED）的3种方式：Safety Premium（一次性购买）、Safety Start（租购）、Safety Care（一站式托管租赁），含GPS追踪、存放箱及培训，免费咨询。",
      ogTitle: "面向机构的AED + GPS套餐 | JiaAED",
      ogDescription: "选择适合贵机构的AED安全套餐：一次性购买、租购或一站式托管租赁",
    },
    sets: {
      title: "AED成套方案：主机 + 存放箱 + 培训课程，支持在线订购",
      description:
        "3种AED成套方案，{from}起（不含增值税）：鱼跃主机配壁挂式存放箱、心肺复苏与AED在线课程及上门培训。可在线下单并即时付款，可开具税务发票。",
    },
  },
  shared: {
    training: "曼谷上门心肺复苏与AED迷你课程（Mini Course，5–7人，2小时）",
    eligibility: "此首付标准适用于法人机构 · 个人及商户请咨询具体条件",
    ownershipNote: "设备在付清全部款项前归本公司所有；如连续2期未付款，本公司有权解除合同并收回设备",
    perMonth: "{amount}/月",
    rentToOwnNote: "首付{deposit}（法人机构）+ 每月{monthly} × {months}个月，期满即归您所有",
    depositNote: "{deposit}（计入设备价款）——{eligibility}",
    gpsUnit: "GPS主机{price}",
    kind: { buy: "一次性购买", "rent-to-own": "租购", "managed-rental": "托管租赁" },
    ownerBadge: "拥有产权",
    bestFor: "适用于：",
    ask: "💬 咨询 / 获取报价",
    details: "查看详情 →",
  },
  items: {
    "pkg-care": {
      nameLocal: "一站式托管租赁",
      tagline: "合同期内由专业团队全程保障设备随时可用",
      priceLabel: "{amount}/月",
      priceNote: "月租起价 · 押金{deposit}（可退）· 合同期1年 · 可选STANDARD/PRO/ELITE服务等级",
      deposit: "{deposit}（合同期满并完好归还设备后全额退还）",
      features: [
        "一站式服务，无需自行维护设备",
        "团队负责电池 / 电极片 / 报告，设备故障时提供备用机",
        "停用即可归还",
      ],
      bestFor: "希望由专业团队负责设备随时可用的机构 / 短期项目",
      badge: "租赁 · 推荐",
      imageAlt: "AED一站式托管租赁：PRIMEDIC HeartSave",
    },
    "pkg-start-y8": {
      nameLocal: "租购",
      tagline: "轻松分期，设备最终归您所有，配CPR反馈传感器",
      features: [
        "CPR反馈电极片：施救时以语音提示按压节奏与力度",
        "联网功能（GPS 4G）：团队可根据设备上报的数据，在线查看位置及电池/电极片状态",
        "月供低，分摊投入",
        "含{training}（曼谷以外地区请咨询）",
        "满{months}个月后设备归您所有，无需额外费用",
      ],
      bestFor: "希望拥有设备但现金流有限的中小企业 / 新设办公室",
      imageAlt: "租购鱼跃/PRIMEDIC HeartSave Y8 AED，内置GPS型号",
    },
    "pkg-start-y2": {
      nameLocal: "租购 · 推荐型号",
      tagline: "按月分期，即可拥有带CPR质量显示屏的型号",
      features: [
        "彩色EKG屏幕：实时查看CPR质量（速率 / 深度 / 胸廓回弹）",
        "月供低，分摊投入",
        "含{training}（曼谷以外地区请咨询）",
        "满{months}个月后设备归您所有，无需额外费用",
      ],
      bestFor: "希望以轻松分期获得推荐型号的急救队 / 诊所 / 机构",
      badge: "推荐型号分期",
      imageAlt: "鱼跃/PRIMEDIC HeartSave Y2开盖展示EKG屏幕",
    },
    "pkg-premium": {
      nameLocal: "一次性购买",
      tagline: "完整拥有设备产权，一次付清",
      priceLabel: "{cash}",
      priceNote:
        "现金价{cash}（HeartSave Y0，不含存放箱）/ 含存放箱{cabinet} · 信用账期/政府采购价{credit}（适用于较长账期）· 可升级为内置GPS型号（{gps}）· 可开具税务发票",
      features: [
        "HeartSave Y0 AED归贵机构所有",
        "可加选壁挂式 / 落地式存放箱（含存放箱{cabinet}）",
        "可升级为内置GPS型号，在线追踪位置/状态（{gps}）",
        "含{training}，由BLS Instructor团队授课（曼谷以外地区请咨询）",
        "训练套装 + 售后服务",
      ],
      bestFor: "有资本性支出（CAPEX）预算、希望拥有设备产权的机构",
      imageAlt: "HeartSave Y0 AED",
    },
  },
  rentVsBuy: {
    dimensionHead: "对比项",
    rentHead: "租赁AED（订阅制）",
    buyHead: "一次性购买AED",
    rentShort: "租赁AED",
    buyShort: "一次性购买",
    rows: [
      {
        dimension: "初始投入",
        buy: "需立即全额付款（现金价{cash} / 信用账期或政府采购价{credit}）",
        subscribe: "无需一次性投入大笔资金",
      },
      { dimension: "维护保养", buy: "由机构自行管理", subscribe: "团队定期维护" },
      {
        dimension: "电池 / 电极片到期提醒",
        buy: "需自行跟进",
        subscribe: "团队负责跟进与更换 · {emailTiers}等级提供电子邮件提醒",
      },
      {
        dimension: "员工培训",
        buy: "一次性购买套餐（Safety Premium）含首次培训，后续需自行安排 / 另购课程",
        subscribe: "各等级均含培训：STANDARD参加The Street的迷你课程 · PRO/ELITE每年上门授课",
      },
      {
        dimension: "适合哪类机构",
        buy: "有能力自行维护设备的机构",
        subscribe: "注重持续保障、希望由专业团队维护的机构",
      },
    ],
  },
  faq: {
    title: "常见问题",
    categories: [
      {
        category: "产品与服务",
        items: [
          {
            question: "套餐包含哪些内容？",
            answer:
              "所有套餐均包含AED主机及相应的售后服务，并可加选标准存放箱。培训方面：Safety Premium与Safety Start包含上门心肺复苏与AED培训；Safety Care按服务等级提供员工培训（{trainingByTier}）。GPS追踪包含在Safety Care托管租赁套餐的{gpsTiers}等级中；Safety Premium一次性购买套餐可选择升级为内置GPS型号（价格请咨询）。选择Safety Premium和Safety Start，您将拥有设备产权；Safety Care则为一站式托管租赁服务。",
          },
          {
            question: "为什么AED要搭配GPS？",
            answer:
              "HeartSave Y8联网型号会根据设备上报的数据，将位置、自检结果及电池/电极片状态发送至PRIMEDIC CLOUD系统。因此，我们的团队可在同一系统中查看贵机构各个安装点的设备，并在电池/电极片到期前安排更换。该系统并非持续实时追踪，也不会自动连接1669急救中心。",
          },
          {
            question: "使用AED需要接受培训吗？",
            answer:
              "建议接受培训。根据设备随附文件，使用者应接受基础生命支持及AED使用培训。设备会提供分步语音引导，而培训有助于在使用设备的同时正确实施心肺复苏。因此，Safety Premium一次性购买套餐与Safety Start租购套餐均包含上门培训，Safety Care托管租赁套餐的各等级也都包含培训：{trainingByTier}",
          },
        ],
      },
      {
        category: "价格与付款",
        items: [
          {
            question: "租购套餐（Safety Start）与普通租赁有何不同？",
            answer:
              "普通租赁需持续支付租金，设备始终归我们所有；而“租购”是以拥有为目的的分期付款：按合同付清全部款项（例如18个月）后，设备即成为贵机构的资产，无需额外费用。既能分摊投入，付清后又能拥有设备。",
          },
          {
            question: "是否有隐性费用或额外维护费？",
            answer:
              "公布价格已包含基础服务：Safety Premium与Safety Start包含初步检查及原厂保修，但在后续年份中，电池/电极片等耗材到期时可能产生费用。Safety Care则全部包含，涵盖维护保养、耗材更换及软件更新，合同期内无任何额外费用。",
          },
          {
            question: "是否提供金融机构分期付款服务？",
            answer:
              "提供。对于Safety Premium（一次性购买）套餐，我们可与合作金融机构协调，为您提供分期付款服务。请联系销售团队了解详情及适用利率。",
          },
        ],
      },
      {
        category: "安装、使用与服务",
        items: [
          {
            question: "多久可以开始使用服务？",
            answer:
              "达成协议并付款后，可在3–5个工作日内安排设备交付和基础培训。存放箱安装或较复杂的系统将视具体情况而定。",
          },
          {
            question: "设备出现问题时如何获得服务？",
            answer:
              "我们提供多种服务渠道：一般问题可通过电话支持解决；需技术人员检查的问题提供上门服务；紧急情况下可更换备用机（限Safety Care套餐）。保修详情在合同中明确约定。",
          },
          {
            question: "能否在决定前试用或测试设备？",
            answer:
              "可以。我们提供产品演示与试用服务（Product Demonstration），可在我们的办公室进行，也可预约上门，让您在决定前充分了解产品质量与适用性。",
          },
        ],
      },
      {
        category: "合同条款及其他",
        items: [
          {
            question: "如需中途解除合同（Safety Start / Care），如何处理？",
            answer:
              "Safety Start（租购）：如中途解约，已付首付款及各期款项不予退还，设备须完好归还——{ownershipNote} · Safety Care（托管租赁）：可在年度合同期满时申请解约，押金在设备经验收齐全且状况完好后退还。",
          },
          {
            question: "提供哪些保险或保修？",
            answer: "每台全新AED均享有{warranty}。安装、培训及部分套餐中的其他保障，以合同约定为准。",
          },
          {
            question: "将来可以更换套餐吗？",
            answer:
              "可以。例如，希望拥有设备时可从Safety Care升级为Safety Start，或在现有套餐中增加AED和GPS设备数量。欢迎随时联系销售团队获取新报价。",
          },
        ],
      },
    ],
    warrantyLine: "整机保修：{models}；GPS型号{gps}年",
  },
  page: {
    breadcrumb: "AED套餐",
    hero: {
      eyebrow: "标准套餐",
      title: "为贵机构配备AED的\n3种方式。",
      description:
        "一次性购买、租购（Rent-to-Own）或一站式托管租赁，自动体外除颤器（AED）与GPS追踪系统尽在同一套餐。",
      ctaCompare: "型号与价格对比",
    },
    priceNote: "价格不含增值税 · 可开具税务发票",
    footnote: "* 以上为起价，可能根据设备数量和服务形式调整，可为贵机构单独提供报价",
    rentVsBuyTitle: "租赁还是一次性购买，哪种更划算？",
    careLink: "查看全方位托管套餐（STANDARD / PRO / ELITE）→",
    photos: [
      { alt: "上门为机构提供心肺复苏与AED培训", caption: "由BLS Instructor团队上门授课" },
      { alt: "HeartSave Y8 GPS AED", caption: "HeartSave Y8 GPS：将位置与状态上传至系统" },
      {
        alt: "PRIMEDIC CLOUD系统界面：AED状态总览（客户及位置信息已模糊处理）",
        caption: "真实系统界面：团队可查看每台设备的状态",
      },
    ],
    equipment: {
      title: "这些套餐使用哪款设备？",
      subtitle:
        "租赁与租购采用HeartSave Y8 GPS（HeartSave Y8联网型号 + CPR反馈电极片）· 如需带屏幕的型号，可选择HeartSave Y2租购方案",
      link: "查看所有型号的详细对比 →",
    },
    lead: {
      title: "获取报价 / 免费专家咨询",
      subtitle: "团队将在24小时内与您联系。",
      fullQuestion: "需要填写机构详细信息？",
      fullLink: "获取完整报价 →",
    },
    final: {
      text: "对哪个套餐感兴趣，或需要协助选择？欢迎随时咨询",
      line: "💬 LINE免费咨询{id}",
    },
  },
  sets: {
    hero: {
      eyebrow: "成套方案",
      title: "不只卖设备，更让您随时能施救。",
      description:
        "自动体外除颤器（AED）+ 壁挂式存放箱 + 会操作的人员，一套配齐，比单独购买更划算，可在线下单并即时付款。",
      ctaSets: "查看方案与价格",
      ctaQuote: "批量采购报价",
    },
    section: {
      eyebrow: "选择方案",
      title: "选择合适的方案。",
      text: "每套方案均含配备泰语语音提示的AED、电极片和电池 · 价格不含7%增值税 · 可开具税务发票",
    },
    card: {
      recommended: "⭐ 推荐",
      fitsFor: "适用于：{bestFor}",
      separately: "单独购买",
      setPrice: "套装价",
      save: "节省{amount}",
      free: "免费赠送",
      lineOnline: "购买前通过LINE咨询",
      lineOffline: "通过LINE订购 / 获取报价",
      lineMessage: "您好，我对{name}（{price}，不含增值税）感兴趣，请提供详情/报价。",
    },
    note: "价格不含增值税 · 付款时系统将自动加收7%增值税 · “单独购买”指本网站上主机及各配件正常售价之和（不含赠品）· 采购多套 / 政府机构请",
    noteLink: "获取报价 ↗",
    lead: {
      title: "想先租用，或按月分期？",
      description: "提供按日、按月、按年租赁及租购方案，团队将协助您选择最适合预算的方式。",
    },
    parts: {
      machine: "{model} AED主机（含电极片 + 电池）",
      online: "心肺复苏与AED在线课程{n}人（cpr.morroo.com）",
      sign: "AED安装位置标识牌",
    },
    bundles: {
      "set-y0-start": {
        name: "Y0入门套装",
        kicker: "预算有限",
        bestFor: "希望配备随时可用AED的商铺 · 小型办公室",
      },
      "set-y2-ready": {
        name: "Y2即用套装",
        kicker: "推荐",
        bestFor: "办公室 · 学校 · 健身中心 · 公寓：壁挂安装，随手可取",
      },
      "set-y2-org": {
        name: "Y2机构套装",
        kicker: "设备与人员一步到位",
        bestFor: "需要员工真正掌握使用方法的工厂 · 企业 · 机构",
        note: "曼谷及周边府提供上门培训 · 其他府另收差旅费",
      },
    },
  },
};
