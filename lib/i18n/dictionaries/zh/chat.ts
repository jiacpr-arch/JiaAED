import type { DeepPartial } from "../../deep-merge";
import type { chat as Th } from "../th/chat";

// Simplified Chinese. Missing keys fall back to English.
export const chat: DeepPartial<typeof Th> = {
  greeting:
    "您好 🙏 我是Jia，鱼跃（Yuwell）/ PRIMEDIC HeartSave自动体外除颤器（AED）的AI销售助理。\n\n请问您想了解哪方面？价格、规格、安装，还是需要我帮您挑选合适的型号？",
  launcher: "JIA AI",
  openAria: "打开AI在线咨询",
  closeAria: "关闭对话",
  title: "Jia AI",
  subtitle: "AED销售助理 · 在线",
  resetTitle: "开始新对话",
  resetLabel: "↻ 新对话",
  typing: "Jia正在输入……",
  quote: "📨 索取报价",
  line: "💬 LINE",
  inputAria: "输入您想咨询Jia AI的问题",
  placeholder: "请输入您的问题",
  send: "发送",
  disclaimer: "AI回答可能有误 · 如需准确报价，请通过LINE联系我们或填写报价表单",
  errBusy: "当前咨询量较大，请稍后再试，或直接通过LINE联系我们。",
  errGeneric: "抱歉，系统暂时出现故障。请重试，或通过LINE联系我们。",
  errNetwork: "网络连接异常，请重试。",
};
