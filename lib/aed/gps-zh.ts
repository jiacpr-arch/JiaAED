// Simplified Chinese sibling of the display copy in ./gps.ts (gpsFeatures, dashboardFeatures). Same order, same meaning as the Thai.
// Only what the registered device and PRIMEDIC CLOUD actually do — no vehicle/asset tracking, no "real-time 24h" promises.

import type { dashboardFeaturesEn, gpsFeaturesEn } from "./gps-en";

export const gpsFeaturesZh: typeof gpsFeaturesEn = [
  {
    icon: "📍",
    title: "地图显示AED位置",
    desc: "按系统最近一次收到的数据显示设备坐标，适合多分支机构（并非持续实时追踪）",
  },
  {
    icon: "🔋",
    title: "电池及电极片状态",
    desc: "可查看每台设备电池/电极片的到期日期，我们的团队会在到期前预约更换",
  },
  {
    icon: "🗂️",
    title: "机构所有设备，一个系统统一查看",
    desc: "记录每台设备的安装点及安装信息，适合在多个地点配置AED的机构",
  },
  {
    icon: "🔔",
    title: "事件记录与提醒",
    desc: "记录设备开机情况，并在系统支持的范围内发出异常提醒（开柜提醒取决于存放柜类型）",
  },
];

export const dashboardFeaturesZh: typeof dashboardFeaturesEn = [
  "在同一界面查看多个地点的设备状态（Multi-location）",
  "在线查看电池及电极片状态",
  "部件即将到期时自动提醒",
  "按系统收到的数据周期查看设备自检（Self-test）结果",
  "出现提醒时，由我们的团队联系设备负责人",
];
