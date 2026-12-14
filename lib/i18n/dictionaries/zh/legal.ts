import type { DeepPartial } from "../../deep-merge";
import type { legal as Th } from "../th/legal";

// Simplified Chinese reference translation of the privacy policy. The Thai text is the authoritative version.
export const legal: DeepPartial<typeof Th> = {
  privacy: {
    meta: {
      title: "隐私政策",
      description: "JiaAED（Jia Raksa）隐私政策——我们收集哪些数据、用途、Cookie的使用，以及您依据泰国《个人数据保护法》（PDPA）享有的权利",
    },
    badge: "⚖️ PDPA",
    title: "隐私政策",
    updated: "2026年11月5日",
    subtitle: "Jia Raksa（JiaAED）· 最近更新：{date}",
    notice: "本中文版本仅供参考。如中文版本与泰文版本有任何不一致，以泰文版本为准。",
    thaiOriginal: "查看泰文原版",
    intro:
      "Jia Raksa（“JiaAED”或“我们”）依照泰国《2019年个人数据保护法》（B.E. 2562，PDPA）重视对您个人数据的保护。本政策说明我们收集哪些数据、如何使用这些数据，以及您享有哪些权利。",
    s1: {
      title: "1. 我们收集的数据",
      items: [
        {
          label: "您主动提供的数据",
          text: "当您填写报价/回电申请表，或通过LINE OA及网站聊天与我们沟通时，您提供的姓名、电话号码、电子邮箱、单位名称及需求详情（我们会保存聊天记录，以便回复和跟进）。",
        },
        {
          label: "表单中尚未提交的数据",
          text: "仅在您已接受Cookie的情况下：如您在表单中填写了电话号码，但未点击提交就离开页面，我们可能会保存您已填写的姓名和电话号码，以便团队就您咨询的事项回电联系。",
        },
        {
          label: "网站使用数据",
          text: "访问的页面、访问来源（如Google/Facebook广告）以及广告点击标识符（gclid/fbclid）；IP地址在存储前会转换为哈希值（hash）。",
        },
        {
          label: "Cookie及跟踪技术",
          text: "仅在您点击Cookie横幅上的“全部接受”后使用（见第4条）。",
        },
      ],
    },
    s2: {
      title: "2. 数据使用目的",
      items: [
        "按您的要求回电联系、制作报价单并提供售后服务",
        "改进我们的网站、产品和服务",
        "衡量和改进广告效果（仅在您同意营销类Cookie时）",
        "遵守相关法律要求，例如开具税务发票",
      ],
    },
    s3: {
      title: "3. 向第三方披露数据",
      lead: "我们不会出售您的个人数据，但在运营中使用以下服务提供商：",
      items: [
        "Supabase和Vercel——数据存储基础设施及网站托管",
        "LINE——沟通及通知渠道",
        "Anthropic（Claude）——处理网站及LINE上的聊天消息，供AI助手回答问题",
        "Resend——发送数据接收确认邮件并通知团队",
        "FlowAccount——制作报价单及会计凭证",
        "Google（Analytics / Ads）——分析网站使用情况及衡量广告效果，包括回传表单提交事件及经哈希加密的电子邮箱/电话号码（Enhanced Conversions）*",
        "Meta（Facebook/Instagram Pixel及Conversions API）——衡量广告效果，从浏览器和服务器发送点击联系/提交表单事件（含IP、浏览器信息及经哈希加密的电子邮箱/电话号码）*",
        "OpenAI Pixel——统计访问量、LINE/电话点击及成功提交的请求。我们的事件代码不附带表单详情；但Pixel的自动高级匹配功能可能会识别所支持的联系信息，在浏览器中进行格式标准化并哈希处理后发送给OpenAI，用于匹配广告效果，该匹配功能不会发送原始联系信息*",
        "PostHog——分析网站使用行为*",
      ],
      note: "* 仅在您接受Cookie后启用",
      para: "如您在提交表单前已接受Cookie，我们会将Google Analytics和Meta的Cookie标识与您的请求一并保存，以便日后从服务器端向Google Analytics和Meta回传请求进展（例如已发送报价或已签约）及金额，且仅发送经哈希加密的电子邮箱/电话号码。这些数据用于衡量广告效果，并将按效果衡量数据的保存期限予以删除。",
    },
    s4: {
      title: "4. Cookie",
      text: "首次访问网站时，您可以在Cookie横幅上选择“全部接受”或“仅使用必要Cookie”。如选择仅使用必要Cookie，分析系统及广告像素（Google、Meta、PostHog、OpenAI）将不会加载，我们也不会从服务器端向广告平台发送您的数据。您可随时通过每个页面底部的“Cookie设置”链接改变选择或撤回同意；撤回同意后，系统会从您的浏览器中删除上述工具的Cookie。",
    },
    s5: {
      title: "5. 保存期限",
      text: "在我们的系统中，网站使用数据及营销数据（访问统计、gclid/fbclid等广告参考数据，以及向广告平台发送数据的记录）最长保存13个月，包括随您的表单一并提交的广告参考数据；潜在客户（lead）数据及LINE或网站聊天记录最长保存2年，期满后系统将自动删除。第3条所列外部服务提供商（如Google、Meta、PostHog）已接收的数据，按该服务提供商的保存期限处理。交易数据、报价单及已交付设备的登记信息，我们将在整个保修及服务期内保存，并按会计和税务法规规定的期限保存。您可随时依照第6条要求删除数据。",
    },
    s6: {
      title: "6. 您依据PDPA享有的权利",
      text: "您有权随时要求访问、获取副本、更正、删除、限制使用您的数据，反对数据处理，以及撤回同意。请通过第7条所列渠道联系我们，我们将在收到请求之日起30天内处理。",
    },
    s7: {
      title: "7. 联系数据控制者",
      controller: "Jia Raksa（JiaAED）",
      email: "电子邮箱：{email}",
      line: "LINE OA：{id}",
    },
    closing: "我们可能会不时更新本政策，并在本页顶部注明最近更新日期。",
    back: "← 返回首页",
  },
};
