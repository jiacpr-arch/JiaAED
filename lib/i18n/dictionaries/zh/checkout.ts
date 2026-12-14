import type { DeepPartial } from "../../deep-merge";
import type { checkout as Th } from "../th/checkout";

// Simplified Chinese. Missing keys fall back to English.
export const checkout: DeepPartial<typeof Th> = {
  buy: {
    label: "在线购买 · 立即付款",
    note: "{methods} · 含增值税{price} · 可开具税务发票",
    methodCard: "信用卡/借记卡",
    methodPromptPay: "PromptPay",
    methodJoiner: " / ",
  },
  success: {
    metaTitle: "感谢您的订购",
    eyebrowPaid: "付款成功",
    eyebrowReceived: "订单已收到",
    titleHold: "信用卡预授权已完成，感谢您！",
    titlePaid: "付款已完成，感谢您！",
    titlePending: "订单已收到，等待付款确认",
    titleDefault: "感谢您的订购",
    holdProductFallback: "AED活动租赁",
    holdFallback: "信用卡预授权已完成",
    holdProduct: "{label}（{days}天）",
    paidToday: "今日已付",
    inclVat: "（含增值税）",
    holdFollowUp: "我们的团队将与您联系，安排设备送达",
    rentalLinked: "信用卡已绑定 —",
    rentalReceipts: "每期付款后系统将通过电子邮件发送收据，税务发票由我们的团队另行提供",
    orderLine: "付款金额",
    nextSteps: "我们的团队将致电确认订单，预约配送或安装时间，并为您开具税务发票",
    stripeReceipt: "Stripe付款收据已发送至{email}",
    reference: "参考编号：{ref}",
    lineButton: "通过LINE联系我们",
    callButton: "致电{phone}",
    lineMessage: "您好，我已在线订购AED{ref}，想查询配送进度。",
    lineMessageRef: "（参考编号{ref}）",
  },
};
