// Simplified Chinese sibling of the display copy in ./monitoring-page.ts (mirrors ./monitoring-page-en.ts). Same steps,
// items and screenshots; only the wording (and the alt text / captions) is translated. Nothing here is live data.
// Thai remains the source of truth.

import { CLOUD_GALLERY, CLOUD_SNAPSHOT, SELF_TEST_INTERVAL } from "./monitoring-page";
import type { GalleryEn, CLOUD_GALLERY_EN, appFeaturesEn, monitoredItemsEn, monitoringStepsEn } from "./monitoring-page-en";
import { tiersWith } from "./subscription";

// "每24小时" — the Thai interval is "ทุก 24 ชั่วโมง", so take the number from it rather than re-typing it.
export const SELF_TEST_INTERVAL_ZH = `每${SELF_TEST_INTERVAL.match(/\d+/)?.[0] ?? "24"}小时`;

export const monitoringStepsZh: typeof monitoringStepsEn = [
  {
    title: "设备自检",
    desc: `AED${SELF_TEST_INTERVAL_ZH}自动进行一次自检（Self-test），检查电池、电极片及内部电路`,
  },
  {
    title: "结果上传至在线系统",
    desc: "配备GPS模块的机型将自检结果、电池状态和电极片状态上传至PRIMEDIC CLOUD系统",
  },
  {
    title: "团队在同一界面查看所有设备",
    desc: "按安装点区分正常设备（Normal）与有提醒的设备（Alert），并显示每台设备电池和电极片的到期日期",
  },
  {
    title: "在需要使用前联系并处理",
    desc: "出现提醒时，我们的团队会联系设备负责人，按服务条款预约更换电池或电极片，或送达备用机",
  },
];

export const monitoredItemsZh: typeof monitoredItemsEn = [
  { title: "最近一次自检结果", desc: "通过（Normal）或存在问题，可逐台查看" },
  { title: "电池", desc: "到期日期、剩余时间、容量百分比、温度及电压" },
  { title: "电极片", desc: "状态及到期日期" },
  { title: "安装点", desc: "每台设备在地图上的位置及安装日期记录" },
];

export const DASHBOARD_ACCESS_NOTE_ZH = `${tiersWith("ระบบควบคุม Cloud Dashboard")}等级的机构可自行登录查看Cloud Dashboard · 其他等级由我们的团队监控系统并通知您`;

export const CLOUD_SCREENSHOT_ALT_ZH = `PRIMEDIC CLOUD地图界面，设备总览：Normal ${CLOUD_SNAPSHOT.normal} · Alert ${CLOUD_SNAPSHOT.alert}（单机位置标记及账户电话号码已做模糊处理）`;
export const CLOUD_DEVICE_SCREENSHOT_ALT_ZH =
  "PRIMEDIC CLOUD中Y8机型的单机数据界面，显示电极片和电池的到期日期（设备序列号、电池序列号及位置已做模糊处理）";

// Same order as CLOUD_GALLERY.
export const CLOUD_GALLERY_ZH: typeof CLOUD_GALLERY_EN = [
  {
    alt: `PRIMEDIC CLOUD卫星地图，汇总Normal ${CLOUD_SNAPSHOT.normal} · Alert ${CLOUD_SNAPSHOT.alert}（单机位置标记及账户电话号码已做模糊处理）`,
    caption: "卫星视图AED地图——所有安装点总览（单机位置已模糊处理）",
  },
  {
    alt: "PRIMEDIC CLOUD设备安装记录页面，含安装日期和时间（客户名称、地址及设备序列号已做模糊处理）",
    caption: "Device installation——每台设备的安装记录（客户名称、地址及序列号已模糊处理）",
  },
];

export const appFeaturesZh: typeof appFeaturesEn = [
  { title: "查找附近的AED", desc: "地图显示AED安装点、可用设备数量以及与用户所在位置的距离" },
  { title: "导航至设备", desc: "点击Start Navigation打开路线，并通过Location Guide查看设备安装在建筑物内的具体位置" },
  { title: "设备可取用时间", desc: "显示各安装点的开放取用时间" },
  { title: "1669呼叫按钮", desc: "在应用首页即可呼叫急救车" },
];

export const cloudGalleryLocalizedZh = (): GalleryEn => CLOUD_GALLERY.map((g, i) => ({ ...g, ...CLOUD_GALLERY_ZH[i] }));
