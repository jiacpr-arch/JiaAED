import type { DeepPartial } from "../../deep-merge";
import type { monitoring as Th } from "../th/monitoring";

// Simplified Chinese. Missing keys fall back to English.
export const monitoring: DeepPartial<typeof Th> = {
  meta: {
    title: "AED在线检查系统——我们的团队如何保障设备随时可用",
    description:
      "由Jia Raksa维护的自动体外除颤器（AED）{interval}自动进行一次自检（Self-test），并将结果上传至PRIMEDIC CLOUD系统。我们的团队可查看每台设备的电池、电极片状态及检查结果，在需要使用之前联系处理。",
    ogTitle: "Jia Raksa的AED在线检查系统",
    ogDescription: "查看我们团队用于检查每台AED就绪状态的实际系统界面",
  },
  snapshotBadge: "截图日期{date} · 非实时数据",
  breadcrumb: {
    home: "首页",
    rental: "AED租赁",
    monitoring: "在线设备检查系统",
  },
  stats: {
    total: "设备总数",
    normal: "正常（Normal）",
    alert: "有提醒（Alert）",
  },
  hero: {
    eyebrow: "PRIMEDIC CLOUD · 在线设备检查系统",
    title1: "您的AED",
    title2: "每天自检，我们都看得到",
    description: "本页将带您了解Jia Raksa团队维护客户AED所用的实际系统：设备自检、结果上传至在线系统，在设备可能无法使用之前，由我们的团队联系处理。",
    how: "查看检查流程",
    screens: "查看实际系统界面",
  },
  how: {
    eyebrow: "流程",
    title: "我们如何检查您的设备",
  },
  screens: {
    eyebrow: "实际系统界面",
    title: "哪台设备就绪，哪台需要维护，一目了然",
    description: "以下为Jia Raksa所维护设备在PRIMEDIC CLOUD系统中的截图，客户名称、地址、设备序列号及单机位置均已模糊处理。",
    mapTitle: "全部设备总览（AED map）",
    mapCaption: "数字截至所示日期，不会自动更新——显示Alert的设备即为我们的团队需要跟进处理的设备",
    deviceTitle: "单机数据",
    deviceCaption: "每台设备的型号、生产日期及电极片/电池到期日期——我们的团队据此提前预约更换",
    gallerySnapshot: "截图日期{date}",
  },
  items: {
    eyebrow: "系统查看内容",
    title: "每台设备，团队可见的数据",
    description: "无需等客户走到设备前查看状态指示灯，我们的团队即可通过系统看到这些数据，需要处理时主动联系您。",
  },
  app: {
    eyebrow: "{app}手机应用",
    title: "真正需要时，周围的人也能找到设备",
    description: "除了我们的团队在后台查看设备状态外，向公众开放的安装点还会显示在PRIMEDIC的{app}应用中，方便附近的人查找最近的AED，并查看前往设备的路线。",
  },
  contact: {
    title: "希望我们的团队也这样维护您的设备？",
    pre: "该服务适用于Jia Raksa租赁方案及维护服务中的GPS款AED，方案详情请见",
    rentalLink: "AED租赁",
    mid: "和",
    careLink: "AED维护服务",
    post: "，也可请我们的团队为您演示实际系统。",
    line: "LINE咨询{id}",
    phone: "致电{phone}",
  },
  form: {
    title: "预约系统演示",
    subtitle: "我们的团队将在24小时内回电",
    submit: "提交",
  },
  footnote: {
    device: "AED HeartSave Y8 (With networking function) · {fda} · 进口商：{importer} · 广告许可证{licence}",
    provider: " · 设备维护服务由Jia Raksa Co., Ltd.提供",
  },
};
