import type { DeepPartial } from "../../deep-merge";
import type { products as Th } from "../th/products";

// Simplified Chinese for the AED product pages (/aed, /aed/yuwell-y2, /aed/primedic, /aed/compare).
// Translated from the Thai source (authoritative), cross-checked with ../en. Regulatory / medical sentences are
// translated faithfully — do not strengthen or soften them. Brand / model names, units and spec values stay in Latin.
// Missing keys fall back to English.
export const products: DeepPartial<typeof Th> = {
  meta: {
    index: {
      title: "购买AED：鱼跃（Yuwell）HeartSave Y2与HeartSave Y0对比",
      description: "对比两款自动体外除颤器（AED）的价格与功能，专业团队协助选型并提供报价。",
    },
    y2: {
      title: "鱼跃（Yuwell）HeartSave Y2 AED，售价{price}：彩色EKG屏幕，符合政府采购规格",
      description:
        "鱼跃（Yuwell）HeartSave Y2（You Too）自动体外除颤器（AED），推荐型号：彩色EKG屏幕实时显示心肺复苏（CPR）质量，售价{price}（不含增值税），或分期{monthly}/月 × {months}个月 · 规格符合政府采购文件要求 · 已获泰国FDA注册 · CE / ISO 13485 · 电话090-979-1212或LINE {line}",
      ogTitle: "鱼跃（Yuwell）HeartSave Y2 AED，售价{price}：彩色EKG屏幕 · 可一次性购买或分期",
      ogDescription:
        "推荐型号，彩色EKG屏幕实时显示CPR质量，规格符合政府采购文件要求，已获泰国FDA注册。分期{monthly}/月 × {months}个月",
    },
    primedic: {
      title: "鱼跃（Yuwell）HeartSave Y2 / PRIMEDIC HeartSave Y0 AED：型号与价格对比",
      description:
        "半自动AED，配备泰语语音提示。推荐型号鱼跃HeartSave Y2（{y2}）配CPR反馈电极片与彩色屏幕，实时显示CPR质量；经济型号Y0（{y0}）。",
    },
    compare: {
      title: "AED Y0 / Y8 / Y8 GPS / Y2对比：该选哪一款？",
      description:
        "所有型号均可电击除颤，并配备泰语语音提示；区别在于对正确实施心肺复苏（CPR）的辅助程度。鱼跃HeartSave Y2 {y2}（反馈电极片 + 实时显示屏）· HeartSave Y0 {y0} · Y8 {y8Status}",
    },
  },
  shared: {
    exVat: "不含增值税",
    yes: "有",
    optional: "搭配兼容反馈电极片（标准套装不含）",
    y8Status: "已停售",
    years: "{n}年",
    wasPrice: "原价",
    home: "首页",
    askQuote: "获取报价",
    compareModels: "型号与价格对比",
    recommendedStar: "⭐ 推荐",
    mini: {
      subtitle24h: "Jia Raksa团队将在24小时内与您联系。",
    },
    lineMessages: {
      y2Quote: "您好，我对鱼跃HeartSave Y2 AED（彩色EKG屏幕）感兴趣，售价{price}，请提供报价。",
      y2Gov: "您好，我们拟为机构采购鱼跃HeartSave Y2 AED，请提供采购文件包（报价单 / 规格书 / 泰国FDA注册文件）。",
      y2Installment: "您好，我对鱼跃HeartSave Y2 AED的{months}个月分期方案感兴趣，请提供详情。",
    },
  },
  reg: {
    line: "泰国FDA注册号{fda} · 广告许可证（编号{adLicense}）",
    lineFdaOnly: "泰国FDA注册号{fda}",
    adLicense: "广告许可证（编号{number}）",
    distributedBy: "经销商：{advertiser}",
  },
  certs: {
    fda: "泰国FDA",
    isoSub: "医疗器械质量管理体系",
    ceSub: "欧洲安全标准",
  },
  gps: {
    keyDiff: "HeartSave Y8联网型号（GPS 4G）+ CPR反馈电极片",
    bestFor: "多网点机构 · 需要团队通过在线系统追踪设备位置与状态",
  },
  specs: {
    fdaStandards: "ISO 13485 · CE · 泰国FDA {fda}",
    shared: [
      { label: "除颤波形", value: "双相截断指数波（BTE）" },
      { label: "内置心电（ECG）", value: "单导联ECG，自动分析心律" },
      { label: "认证标准", value: "ISO 13485 · CE" },
      { label: "心肺复苏（CPR）指南", value: "符合AHA 2010/2015指南" },
      { label: "机身", value: "材质坚固，内置提手，体积小巧，便于搬运" },
      { label: "自动自检", value: "每24小时一次（可存储3,650次结果）" },
      { label: "CPR语音提示语言", value: "4种语言（泰语 / 英语 / 中文 / 德语）" },
      { label: "状态显示屏", value: "有，带背光，暗处也清晰可读" },
      { label: "CPR按压节拍提示", value: "有" },
      { label: "电击按钮（半自动）", value: "Y0 / Y8 / Y2均配备" },
      { label: "儿童模式按钮", value: "有" },
      { label: "成人能量（默认）", value: "200 → 300 → 360 J（递增）" },
      { label: "儿童能量（默认）", value: "50 → 70 → 100 J" },
      { label: "分析至200J充电就绪", value: "≤ 5秒" },
      { label: "分析至360J充电就绪", value: "≤ 12秒" },
      { label: "开盖至200J充电就绪", value: "≤ 7秒" },
      { label: "开盖至360J充电就绪", value: "≤ 14秒" },
      { label: "每块电池电击次数", value: "360J下 ≥ 200次（NRL01C）" },
      { label: "电池", value: "LiMnO₂ 12V 4.2Ah，一次性使用（不可充电）" },
      { label: "电池寿命", value: "自生产之日起不少于{battery}年" },
      {
        label: "数据存储",
        value: "16GB SD卡 · ECG 10小时 · 事件2,000条 · 录音2小时 · CPR数据10小时 · 自检3,650次",
      },
      { label: "数据传输", value: "USB 2.0" },
      { label: "电极片", value: "一次性使用，适用于成人及儿童（3岁及以上）" },
      { label: "电极片寿命", value: "自生产之日起不少于{pads}年" },
      { label: "尺寸（宽 × 深 × 高）", value: "22 × 9.7 × 29.6 cm" },
      { label: "重量", value: "约2.5 kg（含电池组和电极片）" },
      { label: "储存寿命", value: "10年" },
    ],
    diff: {
      shockVoice: "电击除颤 + 分步泰语语音提示",
      child: "适用于儿童（儿童模式按钮）",
      feedback: "提示按压力度/速度是否足够（CPR反馈电极片）",
      live: "屏幕实时显示按压速率 / 深度 / 胸廓回弹",
      ekg: "彩色屏幕显示心电波形（EKG）",
      warranty: "整机保修",
      price: "价格（不含增值税）",
      voiceOnly: "语音提示",
      voiceAndScreen: "语音 + 屏幕提示",
    },
    table: {
      feature: "功能",
      sharedHeading: "各型号通用规格",
      gpsLink: "查看GPS型号及租购方案 →",
      rentLink: "查看租赁套餐 →",
    },
  },
  chooser: {
    "primedic-y2": {
      title: "何时选鱼跃HeartSave Y2 ⭐",
      pick: [
        "使用者不常做心肺复苏，希望设备能提示按压是否正确",
        "医院、培训中心、急救队、学校、健身中心等，需要在屏幕上查看CPR与EKG数据",
        "采购时需要提供规格文件（TOR）",
      ],
      skip: ["如预算非常有限，且团队已定期接受CPR培训，则不一定需要"],
    },
    "primedic-y0": {
      title: "何时选HeartSave Y0",
      pick: ["希望以有限预算配备一台随时可用的AED", "办公室、商铺、公寓等已有人员接受过CPR培训的场所"],
      skip: ["标准电极片不提供CPR反馈；主机支持兼容的反馈电极片。套装供货请咨询；Y2另带CPR显示屏。"],
    },
    "yuwell-gps": {
      title: "何时选Y8 GPS",
      pick: [
        "拥有多个分支机构/安装点，需要掌握每台设备的位置及是否处于备用状态",
        "没有专人定期巡检设备，可由我们的团队在线代为检查",
      ],
      skip: ["无CPR显示屏，如希望在屏幕上查看按压质量，请选择Y2"],
    },
    rent: {
      title: "何时租赁比购买更合适",
      pick: ["短期使用（活动、项目）或尚未确定", "不想自行维护电池/电极片，或不想一次性投入大笔资金"],
    },
  },
  accessories: {
    "training-course": {
      name: "心肺复苏与AED培训课程（上门授课）",
      subtitle: "培训服务 · 上门授课",
      description:
        "基础生命支持（心肺复苏，CPR）及AED使用培训，由已完成BLS Instructor课程的讲师团队上门授课。按班次起价（每班最多约20人）。",
      features: [
        "讲师均已完成BLS Instructor Course（国际标准）",
        "使用训练模拟人 + AED训练机实操练习",
        "为学员颁发培训证书",
        "可开具税务发票",
      ],
    },
    "training-kit": {
      name: "AED训练套装（AED Trainer）",
      subtitle: "培训器材",
      description:
        "AED训练机（Trainer），用于演示与练习，不释放真实电流，配可重复使用的训练电极片，适合需要定期演练的机构。",
      features: ["正品，配训练电极片（可重复使用）", "安全，不释放真实电流，专为培训设计", "可开具税务发票"],
    },
    "cabinet-wall": {
      name: "壁挂式AED存放箱（带报警）",
      subtitle: "存放箱",
      description: "标准壁挂式AED存放箱，开箱即发出报警，位置醒目，紧急情况下可立即取用。",
      features: ["开箱报警", "安装简便，位置醒目", "适用于鱼跃 / PRIMEDIC AED及常见型号"],
    },
    "cabinet-floor": {
      name: "落地式AED存放箱（不锈钢）",
      subtitle: "存放箱",
      description: "不锈钢落地式支架/存放箱，适用于开放区域或无法壁挂的位置，可移动，醒目易见。",
      features: ["不锈钢材质，坚固耐用", "适用于开放区域 / 大堂 / 工厂", "可调整摆放位置"],
    },
    "primedic-pad": {
      name: "PRIMEDIC HeartSave电极片",
      subtitle: "PRIMEDIC配件 / 耗材",
      description: "PRIMEDIC HeartSave专用一次性电极片（适用于成人及儿童）",
      features: ["PRIMEDIC原装正品", "适用于成人及儿童（3岁及以上）", "请按包装袋上标注的有效期及时更换"],
    },
    "primedic-battery": {
      name: "PRIMEDIC HeartSave电池组",
      subtitle: "PRIMEDIC配件",
      description: "PRIMEDIC HeartSave备用 / 替换电池组",
      features: ["PRIMEDIC原装正品", "一次性LiMnO₂ 电池", "即装即用"],
    },
  },
  ladder: {
    cards: {
      "primedic-y0": {
        sub: "经济实惠型",
        imageAlt: "PRIMEDIC HeartSave Y0 AED",
        yes: ["可电击除颤", "泰语语音提示", "适用于儿童"],
        no: ["标准套装不含CPR反馈电极片", "无追踪功能（GPS）", "无CPR显示屏"],
        cta: "获取报价",
      },
      "primedic-y8": {
        sub: "配反馈电极片型号",
        callout: "Y8 = Y0 + 反馈",
        imageAlt: "PRIMEDIC HeartSave Y8 AED（已停售）",
        yes: ["可电击除颤", "泰语语音提示", "配CPR反馈电极片（监测按压质量）", "适用于儿童"],
        no: ["无追踪功能（GPS）", "无CPR显示屏"],
      },
      "yuwell-gps": {
        sub: "位置追踪型号（GPS）",
        callout: "Y8 GPS = Y8 + 追踪",
        imageAlt: "HeartSave Y8 GPS AED，带位置追踪功能",
        yes: [
          "可电击除颤",
          "泰语语音提示",
          "配CPR反馈电极片",
          "在线追踪设备位置与状态（备用状态 / 电池 / 电极片）",
          "适用于儿童",
        ],
        no: ["无CPR显示屏"],
        cta: "购买 / 租购 / 租赁",
      },
      "primedic-y2": {
        sub: "CPR显示屏型号",
        callout: "⭐ 推荐",
        imageAlt: "鱼跃HeartSave Y2 AED开盖状态，展示彩色屏幕与电极片",
        yes: [
          "可电击除颤",
          "泰语语音提示",
          "配CPR反馈电极片",
          "彩色屏幕显示CPR质量（深度 / 频率 / 胸廓回弹）",
          "显示心电波形（EKG）",
          "适用于儿童",
        ],
        cta: "查看详情",
      },
    },
    know: {
      title: "💡 您知道吗？Y0 · Y8 · Y8 GPS是同一款主机",
      text: "区别仅在于“随附配件”；Y2则是另一款带显示屏的机型",
      baseHeartSave: "HeartSave主机",
      baseY2: "鱼跃HeartSave Y2主机（带屏幕）",
      standardPads: "标准电极片",
      feedbackPads: "CPR反馈电极片",
      gpsTracking: "GPS追踪",
      footnote: "Y0搭配兼容电极片可支持CPR反馈（标准套装不含），套装请咨询团队。反馈电极片不单独销售，现有Y8 / Y8 GPS客户更换电极片仍按原条款办理。",
    },
    fitsTitle: "{name}适用于",
    fits: {
      y0: "预算有限、团队接受过CPR培训的小型机构",
      y8gps: "拥有多个安装点、需要远程监控状态与维护的机构，可购买、租购或租赁",
      y2: "医院、培训中心、急救队、学校、健身中心等需要在屏幕上查看CPR与EKG数据的场所",
    },
  },
  lineup: {
    guideQuestion: "如何选型？",
    guideReview: "想知道按压是否正确（反馈电极片 + 屏幕）→",
    guideBudget: "预算有限 →",
    guideMulti: "多网点 / 在线追踪 →",
    tagY2: "⭐ 推荐 · 反馈电极片 + 实时CPR屏幕",
    tagY0: "经济型",
    tagGps: "内置GPS",
    warranty: "整机保修{n}年",
    differs: "核心差异",
    fitsFor: "适用于：",
    ask: "💬 咨询此型号",
    exVat: "价格不含增值税",
  },
  index: {
    hero: {
      eyebrow: "选购 / 对比 / 决策",
      title: "选对适合您场所的AED。",
      description: "一页看清各款自动体外除颤器（AED）的差异、价格与必备功能，再与我们的团队商讨安装与采购事宜。",
      ctaCompare: "型号与价格对比",
      ctaSets: "成套方案 · 在线购买",
    },
    choose: {
      eyebrow: "选择型号",
      title: "各型号有何不同。",
      text: "所有型号均配备泰语语音提示和半自动电击按钮，主要区别在于CPR辅助功能和屏幕显示。",
      fullCompare: "查看完整对比页 ↗",
      priceNote: "价格不含增值税，可能因设备配置和采购条件而调整。请获取报价以确认价格及服务范围。",
    },
    glance: {
      eyebrow: "一览",
      title: "差异何在，该选哪款。",
      compareHead: "对比项目",
      rentLink: "查看租赁套餐",
      gpsLink: "查看GPS型号及租购方案",
      docs: "查看文件与规格 ↗",
      askLine: "通过LINE咨询团队 ↗",
    },
    accessories: {
      eyebrow: "完善配置",
      title: "配件与增值服务。",
      text: "根据安装位置和团队情况选择存放箱或培训服务 · 或",
      setsLink: "选购成套方案，比单独购买更划算 ↗",
      from: "{price}起",
      ask: "咨询并获取报价 ↗",
    },
    lead: {
      title: "不确定选哪一款？",
      description: "告诉我们场所、设备数量和大致预算，团队将协助您挑选合适的型号。",
    },
  },
  y2: {
    breadcrumb: "鱼跃HeartSave Y2 AED",
    eyebrow: "推荐型号 · 彩色EKG屏幕 · You Too",
    h1a: "鱼跃（Yuwell）HeartSave Y2",
    h1b: "自动体外除颤器",
    lead: "{keyDiff}。规格符合政府采购文件要求，报价单、规格书、泰国FDA注册文件一应俱全。",
    installment: "或选择分期：{priceLabel} × {months}个月（首付{deposit}），期满即归您所有。",
    perMonth: "{amount}/月",
    ctaAsk: "咨询 / 获取报价",
    call: "致电{phone}",
    heroAlt: "鱼跃HeartSave Y2 AED开盖状态，展示彩色EKG屏幕及电极片",
    trust: { fda: "泰国FDA {fda}", ce: "CE / ISO 13485", invoice: "可开具税务发票", gov: "支持政府采购" },
    // U+2060 (word joiner) keeps 鱼跃 on one line when the heading wraps on phones.
    why: { before: "为什么选择", name: "鱼\u2060跃HeartSave Y2" },
    keyFeatures: [
      {
        title: "彩色EKG屏幕，实时查看CPR质量",
        desc: "实时显示按压速率 / 深度 / 胸廓充分回弹（full recoil）及EKG波形，可即时调整按压动作。",
      },
      { title: "泰语语音提示", desc: "分步引导操作（可选4种语言）" },
      {
        title: "分析迅速，≤ 5秒即可电击",
        desc: "从心律分析到200J充电就绪、可实施电击，用时 ≤ 5秒（据制造商数据）",
      },
      { title: "儿童与成人均适用", desc: "内置儿童模式切换按钮：儿童50–100J / 成人200–360J" },
    ],
    gallery: {
      title: "产品实拍",
      alts: [
        "鱼跃HeartSave Y2：开盖展示EKG屏幕及电极片（推荐型号）",
        "鱼跃HeartSave Y2：电极片收纳于机盖内侧收纳仓",
        "鱼跃HeartSave Y2：开盖即用的整机",
      ],
    },
    gov: {
      eyebrow: "适用于政府机关 / 地方行政机构 / 医院",
      title1: "政府采购规格，",
      title2: "逐项对照",
      intro: "对照基础生命支持设备（AED）——自动体外除颤器采购文件中的通用技术规格要求。",
      evidencePrefix: "鱼跃HeartSave Y2：{evidence}",
      fdaPart: " · 泰国FDA {fda}",
      cta: "📋 索取采购文件包（报价单 / 规格书 / 泰国FDA注册文件）",
      rows: [
        {
          spec: "主机（含电池）采用坚固材料，内置提手，体积小巧，重量不超过3公斤",
          evidence: "重量约2.5 kg（含电池组和电极片）· 22 × 9.7 × 29.6 cm · 内置提手",
        },
        {
          spec: "可用于儿童及成人除颤",
          evidence: "儿童模式按钮：儿童50→70→100J / 成人200→300→360J · 电极片适用于3岁及以上儿童",
        },
        {
          spec: "自动分析心电并给出电击建议，配备语音操作引导系统",
          evidence: "单导联ECG自动分析心律 · 分步CPR语音引导 · 半自动电击按钮",
        },
        {
          spec: "具备每24小时自动自检（Self-Test）功能",
          evidence: "每24小时自动自检 · 可存储多达3,650次结果",
        },
        {
          spec: "以泰语语音提供操作指导",
          evidence: "泰语语音提示（可选4种语言：泰语 / 英语 / 中文 / 德语）",
        },
        {
          spec: "设备标准/注册情况及所遵循的CPR指南",
          evidence: "CE · ISO 13485{fdaPart} · CPR语音提示程序符合AHA 2010/2015指南（据制造商文件）",
        },
        {
          spec: "背光数字显示屏，暗处也便于操作",
          evidence: "背光彩色屏幕，实时显示EKG波形 + CPR质量，暗处也清晰可读",
        },
        {
          spec: "电池可更换，具备开机按钮并可查看历史运行数据",
          evidence: "电池可更换（LiMnO₂，提供原装备件）· 历史数据存储于16GB SD卡，可通过USB导出",
        },
      ],
    },
    specsTitle: "技术参数",
    showAllSpecs: "查看全部规格（共{n}项）",
    pay: {
      title: "选择适合您的付款方式",
      subtitle: "价格不含增值税 · 可开具税务发票 · 支持政府采购",
      cashBadge: "一次付清",
      cashTitle: "一次性购买",
      save: "立省",
      bullets: [
        "立即拥有，一次付清",
        "提供税务发票 / 报价单",
        "整机保修{n}年",
        "可加购上门心肺复苏与AED培训（请咨询销售团队）",
        "机构采购 / 批量采购享特别价格",
      ],
      askInstallment: "咨询分期付款",
    },
    certs: {
      title: "标准与认证",
      flyerAlt: "鱼跃HeartSave Y2官方宣传单（泰文），印有医疗器械广告许可证编号2475/2569",
      flyerCaption: "经批准的官方宣传单（泰文）· 广告许可证（编号{number}）",
      licenceLink: "📄 查看医疗器械广告许可证（编号{number}）全文（泰文，供采购部门参考）",
    },
    leadForm: {
      title: "📞 留下电话，获取鱼跃HeartSave Y2报价",
    },
    faqTitle: "常见问题",
    final: {
      title: "现货供应，文件齐全",
      text: "欢迎咨询：可提供机构采购所需的报价单 / 规格书 / 泰国FDA注册文件 · 可预约查看实机",
      line: "💬 LINE咨询{id}",
    },
  },
  primedic: {
    breadcrumb: "鱼跃 / PRIMEDIC HeartSave AED",
    hero: {
      eyebrow: "✨ 高端系列",
      title: "鱼跃（Yuwell）HeartSave Y2\n与HeartSave Y0。",
      description:
        "鱼跃HeartSave Y2配备彩色屏幕，在心肺复苏（CPR）时实时显示按压速率、深度与胸廓回弹。全系自动体外除颤器（AED）均为半自动机型，配备泰语语音提示。",
    },
    heroImageAlt: "PRIMEDIC HeartSave开盖状态，配成人及儿童电极片",
    semiBefore: "所有型号均为",
    semi: "半自动",
    semiAfter: "（配电击按钮）",
    rowY2: "⭐ 推荐型号：彩色EKG屏幕，实时查看CPR质量（速率 / 深度 / 胸廓回弹）",
    rowY0: "经济型号：电击除颤 + 泰语语音提示（标准套装不含反馈电极片；无CPR显示屏）",
    rowDetail: "查看该型号详情 →",
    ask: "💬 咨询价格 / 供货时间",
    whyTitle: "为什么选择鱼跃HeartSave Y2",
    whyPoints: [
      "AED电击仅需几秒钟，其余时间都在进行胸外按压",
      "不常做CPR的人往往在不知不觉中按压过浅或过快；Y2会立即在屏幕上显示，便于在施救过程中随时调整",
      "Y2同时配备按压监测电极片和实时显示屏，比Y0多约10,000 泰铢；按使用4年计算，每天不到7 泰铢",
      "欢迎到The Street Ratchada的JIA TRAINER CENTER亲自体验模拟人按压，查看Y2屏幕效果",
    ],
    whyLink: "查看鱼跃HeartSave Y2详情 →",
    regPrefix: "✅ PRIMEDIC HeartSave：{line}",
    flyerAlt: "鱼跃HeartSave Y2官方宣传单（泰文），印有医疗器械广告许可证编号2475/2569",
    flyerCaption: "经批准的官方宣传单（泰文）· 广告许可证（编号2475/2569）",
    permitsLink: { title: "广告许可证文件", text: "按型号查看许可证编号及文件" },
    gallery: [
      "鱼跃HeartSave Y2：开盖展示EKG屏幕及电极片（推荐型号）",
      "鱼跃HeartSave Y2：电极片收纳于机盖内侧收纳仓",
      "鱼跃HeartSave Y2：核心卖点一览——彩色屏幕、快速分析与电击、成人儿童均适用",
      "PRIMEDIC HeartSave Y0官方宣传单（泰文），印有广告许可证编号2475/2569",
    ],
    permits: {
      title: "医疗器械广告许可证原件（泰文）",
      view: "{covers} · 查看许可证全文 →",
    },
    ladder: {
      title: "各型号有何不同？",
      subtitle: "所有型号均可电击除颤并配备泰语语音提示，区别在于对正确实施CPR的辅助程度",
      link: "查看完整对比页：该买哪一款 →",
    },
    lineup: {
      title: "如何选型？",
      subtitle: "根据使用场景与预算选择，在此查看各型号的差异",
    },
    specsTitle: "详细规格对比：Y2与Y0",
    lead: {
      title: "对PRIMEDIC HeartSave感兴趣？",
      subtitle: "留下电话，团队将回电告知价格及供货时间",
      see: "查看",
      packagesLink: "AED + GPS套餐",
      or: "或",
      careLink: "AED全方位托管服务",
    },
  },
  compare: {
    breadcrumb: { buy: "购买AED", compare: "型号对比" },
    hero: {
      eyebrow: "对比 / 决策",
      title: "该选哪款AED？",
      description:
        "所有自动体外除颤器（AED）型号均可电击除颤并配备泰语语音提示，区别在于对正确实施心肺复苏（CPR）的辅助程度。一页看懂。",
      ctaQuote: "获取报价",
      ctaLine: "LINE咨询",
    },
    ladder: {
      eyebrow: "逐级对比",
      title: "4款型号，差异一目了然。",
      text: "Y0 + 反馈电极片 = Y8 · Y8 + 追踪功能 = Y8 GPS · Y2 = 带CPR与EKG显示屏的型号",
    },
    table: {
      eyebrow: "并列对比",
      title: "逐项对比。",
      head: "对比项目",
      y2Head: "鱼跃HeartSave Y2 ⭐ 推荐",
      rows: {
        body: {
          label: "主机",
          y0: "HeartSave",
          y8: "HeartSave（与Y0同一主机）",
          y2: "鱼跃HeartSave Y2（带屏幕型号）",
          gps: "HeartSave Y8 + GPS模块",
        },
        shock: "电击除颤 + 分步泰语语音提示",
        child: "适用于儿童（儿童模式按钮）",
        pads: {
          label: "随附电极片",
          y0: "标准型",
          y8: "CPR反馈型",
          y2: "CPR反馈型",
          gps: "CPR反馈型",
        },
        feedback: { label: "提示按压力度/速度是否足够", y8: "语音提示", y2: "语音 + 屏幕提示", gps: "语音提示" },
        live: "屏幕实时显示按压速率 / 深度 / 胸廓回弹",
        ekg: "彩色屏幕显示心电波形（EKG）",
        gps: "GPS位置追踪 + 在线查看设备状态",
        tor: { label: "采购规格文件（TOR）", ask: "请咨询" },
        price: "价格（不含增值税）",
      },
    },
    who: {
      eyebrow: "适合您的型号",
      title: "该买哪款，或暂不购买。",
      rentLink: "查看租赁套餐",
      detailLink: "查看详情",
    },
    whyY2: {
      eyebrow: "为什么选Y2",
      title1: "电击只需几秒钟。",
      title2: "其余全靠胸外按压。",
      text: "不常做CPR的人往往在不知不觉中按压过浅或过快。Y2会在屏幕上即时显示按压速率、深度和胸廓回弹，便于在施救中随时调整——比Y0多约10,000 泰铢，按使用4年计算，每天不到7 泰铢。",
      link: "查看鱼跃HeartSave Y2详情 ↗",
      imageAlt: "鱼跃HeartSave Y2：彩色屏幕实时指导CPR",
    },
    faq: {
      eyebrow: "FAQ",
      title: "常见问题。",
      items: [
        {
          q: "Y0、Y8与Y8 GPS有何区别？",
          a: "三者为同一款主机，区别在于所用电极片：Y0使用标准电极片；Y8使用CPR反馈电极片，可语音提示按压力度与节奏；Y8 GPS则是在Y8基础上增加了位置追踪功能。目前普通版Y8已停售：如需反馈功能，推荐选择Y2；如需追踪功能，推荐选择Y8 GPS。",
        },
        {
          q: "可以单独购买反馈电极片配合Y0使用吗？",
          a: "Y0主机支持兼容的CPR反馈电极片，但标准套装不含。反馈电极片不单独销售，现有Y8客户替换除外。套装请咨询团队；也可选择配备反馈电极片与内置显示屏的Y2。",
        },
        {
          q: "Y8 GPS与其他型号有何不同？",
          a: "Y8 GPS是在Y8（随附CPR反馈电极片）基础上加装GPS模块的型号，我们的团队可在线查看其位置及电池/电极片状态，适合多网点机构。该型号没有Y2那样的CPR显示屏 · 可一次性购买或租购。",
        },
        {
          q: "已有Y8，还能继续获得服务吗？",
          a: "可以，一切照常：保修、电极片与电池更换以及巡检服务均保持不变。",
        },
        {
          q: "还不确定是否购买，怎么办？",
          a: "可以先租赁，按日、按月或按年均可，由我们的团队负责维护电池/电极片；也可以到The Street Ratchada的JIA TRAINER CENTER亲自体验模拟人按压，查看Y2屏幕效果。",
        },
      ],
    },
    lead: {
      title: "还没决定？",
      description: "告诉我们场所、人数和大致预算，团队将协助您选型，或为您推荐租赁方案。",
    },
  },
};
