// Simplified Chinese sibling of ./rent-to-own-contract.ts — a reference translation of the SAMPLE rent-to-own contract.
// The Thai text prevails. Numbers come from the same SAMPLE_CONTRACT_TERMS as the Thai; same clauses as ./rent-to-own-contract-en.ts.

import { SAMPLE_CONTRACT_TERMS, type ContractClause } from "./rent-to-own-contract";
import { sampleContractDocumentsEn } from "./rent-to-own-contract-en";
import { PACKAGE_TRAINING_PERK_ZH } from "./rental-zh";
import { money } from "@/lib/i18n/format";

const thb = (n: number) => money(n, "zh");
const BLANK = "……………………";
const s = SAMPLE_CONTRACT_TERMS;

// Chinese counterparts of the catalogue phrases the Thai contract reads from other modules.
export const SAMPLE_CONTRACT_MODEL_ZH = "鱼跃（Yuwell）PRIMEDIC HeartSave Y8（内置GPS）";

export const sampleContractClausesZh: ContractClause[] = [
  {
    title: "第1条　租购标的物",
    items: [
      `1.1出租方将下列财产出租给承租方，并承诺承租方按合同付清全部款项后，该财产的所有权归承租方所有：AED一台，型号为${SAMPLE_CONTRACT_MODEL_ZH}，配备CPR反馈传感器，设备序列号（S/N）${BLANK}，另附成人电极片1套、电池1块、便携包及泰文使用手册，安装地点：${BLANK}。`,
      "1.2如同时租购设备存放柜，该存放柜构成租购标的物的一部分，其所有权、违约及返还事宜适用与设备本身相同的条款。",
    ],
  },
  {
    title: "第2条　租购价款及支付",
    items: [
      `2.1租购总价为${thb(s.total)}，不含增值税（VAT），按以下方式支付：（一）签约当日支付首付款（即第一期租购款）${thb(s.deposit)}，该款项为租购价款的一部分，不属于押金或保证金；（二）按所附付款计划表，分${s.months}期按月支付租购款，每期${thb(s.monthly)}。`,
      "2.2承租方须在每期租购款之外，另按法定税率缴纳增值税。出租方在每期款项到期时开具税务发票，收到款项后开具收据。",
      "2.3款项须转账至合同载明的Jia Raksa Co., Ltd.账户，每次转账后须提供转账凭证。",
      "2.4承租方如代扣代缴税款，须自每期付款之日起15天内提交扣缴税款证明。",
    ],
  },
  {
    title: "第3条　所有权",
    items: [
      "3.1在承租方付清全部款项之前，标的物的所有权仍归出租方所有。",
      "3.2付清全部款项后，标的物所有权即时转归承租方，无需支付任何额外费用；出租方在15天内出具所有权转移确认函，并停止接收设备的位置数据，但承租方选择继续使用状态提醒服务的除外。",
      "3.3出租方在设备及存放柜上粘贴注明“付清全部款项前为Jia Raksa Co., Ltd.财产”字样及设备序列号的标签，并在所有权转移后予以移除。",
    ],
  },
  {
    title: "第4条　交付",
    items: [
      "4.1出租方自收到首付款之日起，在合同约定期限内将标的物交付至安装地点。",
      "4.2承租方应验收并在交付单上签字；如发现瑕疵，须在7天内书面通知。",
      "4.3出租方在交付当日向承租方代表演示设备的使用方法。",
      `4.4出租方在合同期内为承租方员工免费提供一次${PACKAGE_TRAINING_PERK_ZH}培训（曼谷以外地区的差旅费以报价单载明的为准）。`,
    ],
  },
  {
    title: "第5条　承租方义务",
    items: [
      "5.1按使用手册保管设备，并定期查看就绪状态指示灯。",
      "5.2未经事先书面通知，不得将设备永久移离安装地点（紧急情况下用于救人除外）。",
      "5.3在所有权转移之前，不得出售、质押、转租、转让标的物或在其上设定任何权利负担。",
      "5.4出租方在整个合同期内通过在线GPS系统免费监测设备的电池状态、电极片状态、就绪状态及位置；系统发出警报或出租方认为必要时，可提前不少于3个工作日通知后上门检查。",
      "5.5标的物丢失或损坏的，承租方须在3天内通知出租方。自交付之日起，风险由承租方承担，且承租方仍须继续支付租购款。",
      "5.6不得撕除、遮挡或损毁所有权标签及设备序列号；不得拆除、关闭或改动设备的GPS及状态监测系统；不得改装设备。",
    ],
  },
  {
    title: "第6条　保修、耗材及责任限制",
    items: [
      `6.1设备自交付之日起保修${s.warrantyYears}年，保修范围为正常使用下的制造缺陷。`,
      "6.2保修不包括因跌落撞击、液体、火灾、自然灾害、使用不当或未经授权人员维修造成的损坏。",
      "6.3电极片和电池属于耗材，过期或使用后由承租方自行更换。",
      "6.4设备用于实际救援，且承租方在7天内通知出租方并提供证明的，出租方免费更换电极片1套。",
      "6.5设备存放柜（如有）自交付之日起保修1年。",
      "6.6出租方不对患者的救治结果或存活情况负责，也不对违反使用手册或未保持设备就绪状态所造成的损失负责。出租方的赔偿责任总额以租购价款为限，但因出租方故意或重大过失造成的除外。",
    ],
  },
  {
    title: "第7条　违约及出租方解除合同",
    items: [
      `7.1逾期付款的，承租方须按逾期金额支付年利率${s.lateInterestPct}%的违约利息，并每次支付催收费${thb(s.collectionFee)}。`,
      "7.2承租方连续两期未付款，或违反第5.3条或第5.6条的，出租方可书面通知解除合同，并给予15天的补救期。承租方停业、被提起破产诉讼、被采取财产保全措施，或标的物被查封、扣押的，出租方可立即解除合同。",
      `7.3合同解除后，承租方须在7天内返还标的物，已付款项归出租方所有；承租方同意拆除固定在建筑物上的存放柜。逾期未返还的，承租方须按每天${thb(s.nonReturnPerDay)}支付使用损失赔偿；无法返还的，须按尚未支付的租购价款金额赔偿。`,
      "7.4返还的标的物损坏程度超出正常损耗的，由承租方按实际维修费用赔偿。",
    ],
  },
  {
    title: "第8条　承租方解除合同",
    items: ["承租方可随时解除合同，但须自费返还处于可用状态的标的物，已付款项不予退还。"],
  },
  {
    title: "第9条　提前结清",
    items: ["承租方可提前一次性付清全部剩余款项，不享受折扣。付清后，所有权按第3.2条转移。"],
  },
  {
    title: "第10–13条　一般条款",
    items: [
      "未经书面同意，承租方不得转让合同项下的权利 · 通知按合同载明的地址或电子邮箱送达 · 承租方同意出租方在合同期内收集设备的状态及位置数据（属于设备数据，并非对个人的追踪） · 个人数据仅在必要范围内依照泰国《2019年个人数据保护法》（B.E. 2562）收集和使用 · 印花税由承租方承担 · 本合同适用泰国法律",
    ],
  },
  {
    title: "第14条　担保",
    items: [
      "承租方至少一名有权签字的董事须在签约当日出具担保书，担保金额不超过含增值税的租购总价，另加违约利息及催收费。",
    ],
  },
];

export const sampleContractDocumentsZh: typeof sampleContractDocumentsEn = [
  "出具日期不超过3个月的公司注册证明（Company Affidavit）",
  "有权签字董事的身份证复印件",
  "担保董事的身份证及户籍登记证（House Registration）复印件",
  "增值税登记证（Por Por 20，如有），用于开具税务发票",
];
