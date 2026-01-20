import { StepType, StepConfig, QuestionOption } from './types';

export const STEPS: StepConfig[] = [
  { id: StepType.INTRO, title: "序章", bgStyle: "bg-[#8D7B68]", textureOpacity: 0.2 }, // Intro
  { id: StepType.THEME_COLOR, title: "年度色", bgStyle: "bg-[#C8B6A6]", textureOpacity: 0.15 }, // Sweet Perfume / Osmanthus vibe
  { id: StepType.SKILLS, title: "技能树", bgStyle: "bg-[#5C5045]", textureOpacity: 0.3 }, // Sacred Wood / Sandalwood vibe
  { id: StepType.CATALYST, title: "催化剂", bgStyle: "bg-[#2F3127]", textureOpacity: 0.4 }, // Root of Life / Ginseng vibe (Dark)
  { id: StepType.MESSAGE, title: "对话", bgStyle: "bg-[#E6DCC3]", textureOpacity: 0.1 }, // Reishi / Longevity vibe (Light)
  { id: StepType.MOMENT, title: "瞬间", bgStyle: "bg-[#8F9F8F]", textureOpacity: 0.2 }, // Jasmine / Moonlight vibe (Sage)
  { id: StepType.RESULT, title: "终章", bgStyle: "bg-[#1a1612]", textureOpacity: 0.5 },
];

export const THEME_COLORS: QuestionOption[] = [
  { id: 'A', label: '探索蓝', description: '尝试了全新领域/项目', color: '#4A6FA5' },
  { id: 'B', label: '突破红', description: '攻克了某个重大挑战', color: '#B85C5C' },
  { id: 'C', label: '协作绿', description: '在团队合作中找到了新节奏', color: '#6B8E23' },
  { id: 'D', label: '沉淀金', description: '将经验转化为扎实的方法', color: '#DAA520' },
  { id: 'E', label: '自定义', description: '定义属于你的颜色', color: '#888888' },
];

export const SKILL_OPTIONS: QuestionOption[] = [
  { id: 'A', label: '硬核专业力', description: '掌握新技能或业务理解上新台阶' },
  { id: 'B', label: '跨界连接力', description: '跨部门深度合作，解锁新视角' },
  { id: 'C', label: '内心领导力', description: '从容主导项目，成为引路人' },
  { id: 'D', label: '幸福续航力', description: '找到工作节奏，滋养身心' },
];

export const CATALYST_OPTIONS: QuestionOption[] = [
  { id: 'A', label: '挑战任务', description: '一个有挑战性的项目任务' },
  { id: 'B', label: '启发交流', description: '一位导师或同事的启发式交流' },
  { id: 'C', label: '自主探索', description: '一次自主的学习或探索' },
  { id: 'D', label: '团队氛围', description: '团队并肩作战的氛围' },
];

// Placeholder SVG patterns for background texture
export const NOISE_TEXTURE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")`;
