import type { DeepPartial } from "../../deep-merge";
import type { articles as Th } from "../th/articles";

// Simplified Chinese. Missing keys fall back to English. Article bodies live in lib/aed/articles-zh.ts.
export const articles: DeepPartial<typeof Th> = {
  index: {
    metaTitle: "AED知识文章——基础知识与使用方法",
    metaDescription: "介绍自动体外除颤器（AED）、使用方法、维护保养及安全标准的文章",
    ogTitle: "AED知识文章——基础知识与使用方法 | JiaAED",
    badge: "✍️ 文章",
    title: "AED知识文章",
    subtitle: "基础知识、使用方法、维护保养与安全标准",
    imageAlt: "AED Yuwell HeartSave Y2",
  },
  readTime: "阅读约{n}分钟",
  breadcrumb: {
    home: "首页",
    articles: "文章",
  },
  backAll: "← 全部文章",
  backOthers: "← 其他文章",
  quote: "获取报价 →",
};
