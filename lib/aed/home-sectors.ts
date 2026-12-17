import type { Locale } from "@/lib/i18n/config";

export const sectorIds = ["workplaces", "schools", "multi-site"] as const;
export type SectorId = (typeof sectorIds)[number];
type Sector = { title: string; short: string; description: string; checks: [string, string][] };

const copy: Record<Locale, Record<SectorId, Sector>> = {
  th: {
    workplaces: { title: "AED สำหรับโรงงานและสำนักงาน", short: "โรงงาน · สำนักงาน · คอนโด", description: "วางแผนจุดติดตั้ง AED และเตรียมทีมงานในแต่ละกะ พร้อมทางเลือกซื้อหรือเช่าที่มีทีมดูแลตามสัญญา", checks: [
      ["จุดติดตั้งและการเข้าถึง", "ระบุอาคาร ชั้น จุดที่มีคนสัญจร และผู้รับผิดชอบแต่ละจุด เพื่อให้ทีมช่วยวางแผนตำแหน่งและป้าย"],
      ["การอบรมคนในพื้นที่", "ระบุจำนวนพนักงานและรอบการทำงานสำหรับจัด CPR & AED ภาคปฏิบัติและสิทธิ์เรียนออนไลน์ตามแผน"],
      ["ค่าใช้จ่ายและการดูแล", "เปรียบเทียบซื้อขาดกับ STANDARD / PRO พร้อมรายละเอียดค่าเปลี่ยนแบตเตอรี่ แผ่น และบริการตามใบเสนอราคา"],
    ] },
    schools: { title: "AED สำหรับโรงเรียนและสถานศึกษา", short: "โรงเรียน · มหาวิทยาลัย", description: "จัดทำแผน AED สำหรับพื้นที่เรียน กีฬา และส่วนกลาง โดยพิจารณาผู้ใช้งาน การอบรม และเอกสารจัดซื้อให้เหมาะสม", checks: [
      ["ประเภทผู้ใช้งาน", "แจ้งช่วงอายุและลักษณะพื้นที่ให้ทีมช่วยตรวจสอบรุ่น โหมดเด็ก และข้อกำหนดในคู่มือเครื่องก่อนเลือก"],
      ["ครูและบุคลากร", "จัดรอบอบรมให้เหมาะกับตารางเรียน จำนวนครู นักกีฬา และผู้ดูแลพื้นที่"],
      ["เอกสารประกอบ", "ขอสเปกสินค้า เอกสารทะเบียน และใบเสนอราคาที่ระบุอุปกรณ์และบริการตามจริง"],
    ] },
    "multi-site": { title: "AED สำหรับองค์กรหลายสาขา", short: "องค์กรหลายสาขา · พื้นที่สาธารณะ", description: "จัดการจุดติดตั้งหลายแห่งด้วย HeartSave Y8 GPS และบริการติดตามสถานะตามข้อมูลที่เครื่องรายงาน", checks: [
      ["ทะเบียนจุดติดตั้ง", "รวบรวมจำนวนเครื่อง ตำแหน่ง ผู้ประสานงาน และประเภทพื้นที่ของทุกสาขา"],
      ["ติดตามสถานะเครื่อง", "เปรียบเทียบข้อมูลตำแหน่งและสถานะออนไลน์ รวมถึงแผนตรวจเช็กแบตเตอรี่และแผ่นตามสัญญา"],
      ["มาตรฐานบริการเดียวกัน", "พิจารณาระดับบริการ SLA อบรม และรายงานให้ตรงกับจำนวนสาขาและความต้องการ"],
    ] },
  },
  en: {
    workplaces: { title: "AEDs for factories and workplaces", short: "Factories · offices · condominiums", description: "Plan AED locations and shift-based staff training, with outright purchase or managed rental options.", checks: [
      ["Location and access", "List buildings, floors, busy areas and local contacts so the team can help plan locations and signage."],
      ["Staff training", "Share staffing and shift schedules to plan practical CPR/AED training and eligible online course seats."],
      ["Costs and care", "Compare purchase with STANDARD / PRO, including battery, pad and service terms in your quote."],
    ] },
    schools: { title: "AEDs for schools and universities", short: "Schools · universities", description: "Plan AED coverage for classrooms, sports areas and shared spaces with appropriate training and procurement documents.", checks: [
      ["Intended users", "Tell us the age ranges and environment so the team can check device modes and instructions before selection."],
      ["Staff preparation", "Plan training around teaching schedules, sports activities and staff availability."],
      ["Procurement documents", "Request specifications, registration documents and an itemised quotation."],
    ] },
    "multi-site": { title: "AEDs for multi-site organisations", short: "Multi-site organisations · public spaces", description: "Manage multiple installation points with HeartSave Y8 GPS and online visibility based on device reports.", checks: [
      ["Installation register", "List units, locations, contacts and site types across branches."],
      ["Device monitoring", "Compare online location and status information with battery and pad checks under the service plan."],
      ["Consistent service", "Match training, replacement SLA and reporting to the number of locations."],
    ] },
  },
  zh: {
    workplaces: { title: "工厂与办公场所AED", short: "工厂 · 办公室 · 公寓", description: "规划AED安装点及轮班人员培训，并选择购买或托管租赁。", checks: [
      ["安装位置", "提供建筑、楼层、人流区域和联系人，便于规划位置及标识。"],
      ["员工培训", "提供员工人数和班次，安排CPR与AED实操培训及相应线上课程。"],
      ["费用与维护", "比较购买和STANDARD / PRO方案，并在报价中确认电池、电极片及服务条款。"],
    ] },
    schools: { title: "学校与大学AED", short: "学校 · 大学", description: "结合教学区、运动场和公共空间规划AED、培训及采购文件。", checks: [
      ["使用人群", "告知年龄范围与环境，团队将协助核对设备模式及使用说明。"],
      ["教职工培训", "根据教学时间、运动活动及人员安排制定培训计划。"],
      ["采购文件", "索取产品规格、注册资料及详细报价。"],
    ] },
    "multi-site": { title: "多网点机构AED", short: "多网点机构 · 公共空间", description: "通过HeartSave Y8 GPS及设备上报数据管理多个安装点。", checks: [
      ["安装点登记", "整理各网点设备数量、位置、联系人及场所类型。"],
      ["设备状态监测", "结合设备在线位置和状态信息，按服务方案检查电池及电极片。"],
      ["统一服务", "根据网点数量安排培训、更换SLA和服务报告。"],
    ] },
  },
};

export const isSector = (value: string): value is SectorId => (sectorIds as readonly string[]).includes(value);
export const sectorPath = (id: SectorId) => "/aed/for/" + id;
export const sectorCopy = (lang: Locale, id: SectorId) => copy[lang][id];
