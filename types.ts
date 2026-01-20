export enum StepType {
  INTRO = 'INTRO',
  THEME_COLOR = 'THEME_COLOR',
  SKILLS = 'SKILLS',
  CATALYST = 'CATALYST',
  MESSAGE = 'MESSAGE',
  MOMENT = 'MOMENT',
  RESULT = 'RESULT',
}

export interface UserData {
  themeColor: string;
  customThemeColor?: string;
  themeReason?: string;
  skills: string[];
  catalyst: string;
  messageToSelf: string;
  keywords: string;
  momentImage?: File | null;
  momentDescription: string;
}

export interface QuestionOption {
  id: string;
  label: string;
  description?: string;
  color?: string; // For theme color selection
}

export interface StepConfig {
  id: StepType;
  title: string;
  bgStyle: string; // Tailwind class or hex
  textureOpacity: number;
}
