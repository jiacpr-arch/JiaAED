// AED-related YouTube Shorts from the Jia1669 channel (mostly the "ไอ้กล่อง เฝ้าตู้" series).
// Titles stay in Thai in every locale because the clips themselves are in Thai.
// First-aid episodes and the "ไอ้กล่องรีวิวเว็บ" course clips belong to firstaid/cpr.morroo.com, not here.
import type { Locale } from "@/lib/i18n/config";

export type AedVideo = { id: string; title: string; uploaded: string };

const NOV18 = "2026-11-18T12:00:00+07:00";
const NOV19 = "2026-11-19T12:00:00+07:00";
const DEC18 = "2026-12-18T12:00:00+07:00";

export const AED_VIDEOS = {
  ep01: { id: "ZWAGj2FBYGA", title: "ไอ้กล่อง EP.01 | เฝ้าตู้ AED 10 ชั่วโมง ใช้จริง 3 นาที", uploaded: DEC18 },
  ep02: { id: "0SPGBdTAJWI", title: "ไอ้กล่อง EP.02 | แผ่น AED หมดอายุ…มันหมดได้ด้วยเหรอครับ", uploaded: DEC18 },
  ep03: { id: "znzuXr8KIlY", title: "ไอ้กล่อง EP.03 | หลับทั้งคาบ แต่ปั๊มหัวใจได้!", uploaded: NOV19 },
  ep04: { id: "Plp1HJBVWNM", title: "ไอ้กล่อง EP.04 | ตู้ AED อยู่ชั้น 12 แต่คนล้มที่ล็อบบี้!", uploaded: NOV19 },
  ep05: { id: "_bF9mKVykrk", title: "ไอ้กล่อง EP.05 | AED ซื้อหรือเช่าดี?", uploaded: NOV18 },
  ep06: { id: "fWNzia-4qP0", title: "ไอ้กล่อง EP.06 | กลัว AED ช็อตผิดคน? เครื่องมันคิดเองครับ", uploaded: NOV19 },
  ep10: { id: "wfa8TWgI7i8", title: "ไอ้กล่อง EP.10 | ซ้อมแผนฉุกเฉิน…ผู้ป่วยหลับจริง", uploaded: DEC18 },
  ep13: { id: "Z_LXg_nCEf4", title: "ไอ้กล่อง EP.13 | เสี่ยล็อก AED ไว้ในห้อง…แล้วคนล้ม!", uploaded: NOV19 },
  ep15: { id: "p6CU9pdZYvs", title: "ไอ้กล่อง EP.15 | งานวิ่ง ลุงล้มกลางทาง! สองก้าวที่ถึงตู้ AED", uploaded: NOV19 },
  ep18: { id: "HkBUgech11w", title: "ไอ้กล่อง EP.18 | AED ช็อตผิดคนไหม? ต้องเป็นหมอไหม?", uploaded: DEC18 },
  ep19: { id: "DISrggeygPM", title: "ไอ้กล่อง EP.19 | ไอ้กล่องลาป่วย…ลุงยามล้มหน้าตู้ AED", uploaded: DEC18 },
  ep30: { id: "9m14AbnS7Bo", title: "ไอ้กล่อง EP.30 | หายใจเฮือก ไม่ใช่หายใจปกติ กดเลย!", uploaded: DEC18 },
  abc: { id: "CLDYp3eN1T4", title: "ไอ้กล่อง ตอนพิเศษ | เจอคนล้ม ทำอะไรก่อน? A B หรือ C", uploaded: NOV19 },
  howTo: { id: "ecBmx7YUlaM", title: "ใช้ AED ไม่เป็น? เปิดเครื่อง ติดแผ่น ทำตามเสียง", uploaded: "2026-12-18T07:58:00+07:00" },
} satisfies Record<string, AedVideo>;

/** The short row on the home page. */
export const HOME_VIDEO_ROW: AedVideo[] = [AED_VIDEOS.ep05, AED_VIDEOS.ep02, AED_VIDEOS.ep04, AED_VIDEOS.ep06];

/** Clip shown under each home FAQ item, by index (null = no clip). */
export const HOME_FAQ_VIDEOS: (AedVideo | null)[] = [AED_VIDEOS.ep05, null, null, AED_VIDEOS.ep03];

type GroupKey = "rent" | "placement" | "confidence" | "emergency" | "training";

export const VIDEO_GROUPS: { key: GroupKey; videos: AedVideo[] }[] = [
  { key: "rent", videos: [AED_VIDEOS.ep05, AED_VIDEOS.ep02] },
  { key: "placement", videos: [AED_VIDEOS.ep04, AED_VIDEOS.ep13, AED_VIDEOS.ep15, AED_VIDEOS.ep01] },
  { key: "confidence", videos: [AED_VIDEOS.howTo, AED_VIDEOS.ep06, AED_VIDEOS.ep18] },
  { key: "emergency", videos: [AED_VIDEOS.abc, AED_VIDEOS.ep30, AED_VIDEOS.ep19] },
  { key: "training", videos: [AED_VIDEOS.ep03, AED_VIDEOS.ep10] },
];

export const YOUTUBE_CHANNEL = "https://www.youtube.com/channel/UC5PtLxjc-drrTA3vTMwXuoQ/shorts";

type VideoCopy = {
  homeEyebrow: string;
  homeTitle: string;
  homeText: string;
  homeAll: string;
  faqWatch: string;
  meta: { title: string; description: string };
  hero: { badge: string; title: string; subtitle: string };
  groups: Record<GroupKey, { title: string; text: string }>;
  youtube: string;
  cta: string;
  ctaButton: string;
};

export const VIDEO_COPY: Record<Locale, VideoCopy> = {
  th: {
    homeEyebrow: "ดูคลิป",
    homeTitle: "ไอ้กล่อง เฝ้าตู้ AED",
    homeText: "คลิปสั้นเรื่อง AED ที่คนในองค์กรถามบ่อย ดูจบในไม่ถึงนาที",
    homeAll: "ดูคลิปทั้งหมด ↗",
    faqWatch: "ดูคลิปตอบเรื่องนี้",
    meta: {
      title: "คลิปวิดีโอ AED | ไอ้กล่อง เฝ้าตู้ · JiaAED",
      description: "รวมคลิปสั้นเรื่องเครื่อง AED: เช่าหรือซื้อ ติดตั้งตรงไหน ใช้เครื่องยังไง และเจอคนล้มต้องทำอะไรก่อน จากช่อง Jia1669",
    },
    hero: {
      badge: "คลิปวิดีโอ",
      title: "ไอ้กล่อง เฝ้าตู้ AED",
      subtitle: "คลิปสั้นเรื่อง AED สำหรับองค์กร ตั้งแต่เลือกเช่า ติดตั้งให้หยิบถึง ไปจนถึงใช้เครื่องตอนเกิดเหตุจริง",
    },
    groups: {
      rent: { title: "เช่าหรือซื้อ และการดูแลเครื่อง", text: "เลือกแบบไหนคุ้ม และทำไมแผ่นกับแบตต้องเปลี่ยนตามอายุ" },
      placement: { title: "ติดตั้งให้หยิบถึงทันเวลา", text: "เครื่องที่อยู่ผิดที่ หรือถูกล็อกไว้ ก็ช่วยใครไม่ได้" },
      confidence: { title: "ใช้เครื่องได้ ไม่ต้องกลัว", text: "เครื่องวิเคราะห์เอง บอกทุกขั้นตอน คนทั่วไปใช้ได้" },
      emergency: { title: "เจอคนล้ม ทำอะไรก่อน", text: "ดูให้เป็นว่าเมื่อไหร่ต้องเริ่มปั๊มหัวใจและเรียก AED" },
      training: { title: "อบรมและซ้อมแผนในองค์กร", text: "ทีมที่ซ้อมไว้ จะทำได้จริงเมื่อเกิดเหตุ" },
    },
    youtube: "ดูคลิปเพิ่มเติมที่ช่อง YouTube Jia1669 ↗",
    cta: "อยากให้ทีมงานช่วยเลือกเครื่องและจุดติดตั้งที่เหมาะกับองค์กรของคุณ?",
    ctaButton: "ขอใบเสนอราคา",
  },
  en: {
    homeEyebrow: "WATCH",
    homeTitle: "AED shorts",
    homeText: "Short clips answering the AED questions organisations ask most (in Thai)",
    homeAll: "See all clips ↗",
    faqWatch: "Watch a clip on this (Thai)",
    meta: {
      title: "AED video clips · JiaAED",
      description: "Short AED clips in Thai: rent or buy, where to install, how to use the device and what to do first when someone collapses.",
    },
    hero: {
      badge: "Videos",
      title: "AED shorts",
      subtitle: "Short Thai-language clips about AEDs for organisations, from choosing a rental to using the device in a real emergency.",
    },
    groups: {
      rent: { title: "Rent or buy, and device care", text: "Which option pays off, and why pads and batteries expire" },
      placement: { title: "Install it where it can be reached in time", text: "An AED in the wrong place or locked away helps no one" },
      confidence: { title: "Use it without fear", text: "The device analyses the rhythm itself and talks you through every step" },
      emergency: { title: "Someone collapses: what first?", text: "When to start CPR and send for the AED" },
      training: { title: "Training and drills at work", text: "Teams that practise act when it counts" },
    },
    youtube: "More clips on the Jia1669 YouTube channel ↗",
    cta: "Want our team to help choose the right device and install points for your organisation?",
    ctaButton: "Request a quote",
  },
  zh: {
    homeEyebrow: "观看视频",
    homeTitle: "AED 短视频",
    homeText: "企业最常问的 AED 问题，一分钟内看完（泰语）",
    homeAll: "查看全部视频 ↗",
    faqWatch: "观看相关视频（泰语）",
    meta: {
      title: "AED 视频 · JiaAED",
      description: "泰语 AED 短视频：租还是买、装在哪里、如何使用设备，以及有人倒下时先做什么。",
    },
    hero: {
      badge: "视频",
      title: "AED 短视频",
      subtitle: "面向企业的泰语 AED 短视频，从选择租赁到真实急救时使用设备。",
    },
    groups: {
      rent: { title: "租还是买，以及设备维护", text: "哪种方式更划算，为什么电极片和电池会过期" },
      placement: { title: "装在来得及拿到的地方", text: "放错位置或被锁起来的 AED 救不了人" },
      confidence: { title: "放心使用", text: "设备会自动分析，并语音提示每一步" },
      emergency: { title: "有人倒下，先做什么", text: "何时开始心肺复苏并取来 AED" },
      training: { title: "企业培训与演练", text: "练过的团队，关键时刻才做得到" },
    },
    youtube: "在 Jia1669 YouTube 频道观看更多 ↗",
    cta: "需要我们帮您选择适合企业的设备和安装位置吗？",
    ctaButton: "获取报价",
  },
};

export function videoJsonLd(videos: AedVideo[]) {
  return videos.map((v) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.title,
    thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
    uploadDate: v.uploaded,
    contentUrl: `https://www.youtube.com/shorts/${v.id}`,
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    inLanguage: "th",
  }));
}
