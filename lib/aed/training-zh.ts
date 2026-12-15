// Simplified Chinese sibling of the display copy in ./training.ts (training page + GPS-rental training block).
// Same order, same meaning as the Thai (mirrors ./training-en.ts). The course title stays in its official English name,
// and the issuing college keeps its English name (no invented Chinese name).

import type { instructorCredentialEn, trainingValuePropsEn } from "./training-en";

export const instructorCredentialZh: typeof instructorCredentialEn = {
  title: "经正式认证的授课讲师",
  course: "Basic Life Support Instructor Course for Healthcare Provider",
  issuer: "Phramongkutklao医学院军事医学模拟中心（Phramongkutklao College of Medicine）",
  points: [
    "已正式完成讲师（Instructor）培训",
    "持有认证证书，且仍在有效期内",
    "具有政府部门和企业的授课经验",
    "心肺复苏与AED使用同步教学，增强团队信心",
  ],
};

export const trainingValuePropsZh: typeof trainingValuePropsEn = [
  { icon: "🎓", title: "实战化培训", desc: "减少慌乱，遇到紧急情况更有信心" },
  { icon: "❤️", title: "心肺复苏 + AED同步训练", desc: "按步骤练习心肺复苏（CPR），同时练习使用AED" },
  { icon: "🏅", title: "讲师均完成Instructor Course", desc: "与培训医务人员相同的标准" },
];

export const trainingImageAltZh: string = "JIA团队开展的心肺复苏与AED培训";
