import type { DeepPartial } from "../../deep-merge";
import type { misc as Th } from "../th/misc";

// Simplified Chinese. Missing keys fall back to English. News items themselves come from the database (Thai).
export const misc: DeepPartial<typeof Th> = {
  training: {
    meta: {
      title: "心肺复苏与AED培训——上门服务机构客户",
      description: "由完成{course}的讲师上门为机构开展心肺复苏（CPR）与AED实操培训",
    },
    hero: {
      eyebrow: "心肺复苏与AED培训",
      title: "有了设备，更要有人敢用",
      description: "由完成{course}的讲师上门开展心肺复苏（CPR）与自动体外除颤器（AED）实操培训",
      course: "查看课程",
      quote: "获取培训报价",
    },
    course: {
      eyebrow: "实操练就准备",
      title: "让团队随时能出手",
      description: "理论学习结合实际操作，让机构人员熟悉流程，在遇到紧急情况时更有信心",
    },
    instructor: {
      eyebrow: "授课讲师",
      title: "经验丰富的讲师",
      imageAlt: "完成BLS Instructor Course的讲师",
      text: "已完成{issuer}的{course}课程",
    },
    plan: {
      eyebrow: "安排培训",
      title1: "为您的团队",
      title2: "量身安排培训",
      description: "告诉我们参训人数、地点和期望时间，我们的团队将为您梳理培训范围和报价",
      formTitle: "留下电话，沟通培训事宜",
    },
    lead: {
      title: "准备让团队学会使用AED了吗？",
      description: "发送场地信息和参训人数，即可获取课程详情及报价",
    },
  },
  docs: {
    meta: {
      title: "AED采购及核查文件",
      description: "下载Yuwell HeartSave Y2 AED规格书及泰国FDA注册文件，供采购使用",
    },
    hero: {
      eyebrow: "文件中心",
      title: "采购文件，即取即用",
      description: "下载在售机型的产品规格书及泰国FDA注册文件；如项目需要专门的文件包，请联系我们的团队",
      view: "查看文件",
      quote: "获取报价",
    },
    downloads: {
      eyebrow: "可直接下载",
      title: "常用文件",
      description: "用于招标文件（TOR）或报价单前，请核对文件中的机型名称和日期。",
      meta: "{type} · {size} · 下载 ↗",
      thaiNote: "文件为泰文版本。",
    },
    items: {
      "aed-y2-specification-2026": {
        title: "Y2型AED技术规格（用于TOR/报价单）",
        description: "Yuwell/PRIMEDIC HeartSave Y2（彩色EKG屏）详细技术规格书，可附于政府部门及机构的报价单/招标文件（TOR）",
      },
      "fda-yuwell-aed": {
        title: "泰国FDA详细清单注册通知{fda}（Yuwell AED）",
        description: "泰国食品药品监督管理局（Thai FDA）出具的进口医疗器械详细清单注册通知——Yuwell/PRIMEDIC HeartSave自动体外除颤器，由{importer}进口{validity}",
        validity: " · 有效期至{date}",
      },
    },
    more: {
      eyebrow: "需要更多文件？",
      title: "需要其他文件？",
      description: "请告知机型、单位名称及所需文件清单，例如完整规格书、证书或配件清单，我们的团队将按项目整理文件包",
      request: "提交文件申请 ↗",
      compare: "对比AED机型",
    },
    lead: {
      title: "文件已备齐，欢迎索取报价",
      description: "我们的团队可协助将规格和配件清单与您的采购项目逐项匹配",
    },
  },
  news: {
    meta: {
      title: "心脏骤停相关新闻与知识",
      description: "与心脏骤停、心肺复苏（CPR）及AED相关的新闻，附JiaAED的科普解读",
      ogTitle: "心脏骤停相关新闻与知识 | JiaAED",
      ogDescription: "心脏骤停、心肺复苏（CPR）及AED相关新闻，附JiaAED的科普解读",
      imageAlt: "AED Yuwell HeartSave Y2",
    },
    hero: {
      badge: "📰 新闻与知识",
      title: "心脏骤停与急救复苏相关新闻",
      subtitle: "我们汇集与心脏骤停、心肺复苏（CPR）及AED使用相关的新闻，并附上科普解读，帮助大家认识到黄金第一分钟施救的重要性。",
    },
    empty: "暂无新闻——系统每天会自动更新相关新闻",
    reference: "新闻来源：",
    readOriginal: "阅读新闻原文",
    cta: "关注AED新闻与知识——如有意在工作场所或公共场所安装AED，欢迎咨询我们的团队",
    ctaButton: "查看AED",
    note: "注：摘要为JiaAED的科普解读，新闻原文版权归所引用的新闻机构所有，请点击链接直接阅读原始报道。",
    thaiNote: "以下新闻及摘要均为泰文。",
  },
};
