export type Language = 'en' | 'fr';
export type Track = 'all' | 'software' | 'ai';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  en: string;
  fr: string;
}

export interface ExperienceItem {
  id: string;
  track: 'software' | 'ai' | 'both';
  role: LocalizedText;
  type: LocalizedText;
  company: string;
  location: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  highlights: {
    en: string[];
    fr: string[];
  };
  stack: string[];
}

export interface ProjectItem {
  id: string;
  track: 'software' | 'ai';
  featured?: boolean;
  year: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  architectureNote: LocalizedText;
  highlights: {
    en: string[];
    fr: string[];
  };
  stack: string[];
  accent: 'indigo' | 'cyan' | 'emerald' | 'violet';
}

export interface SkillGroup {
  id: string;
  track: 'software' | 'ai' | 'core';
  title: LocalizedText;
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: string;
  period: string;
  badge?: LocalizedText;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  track: 'software' | 'ai' | 'cloud';
}

export interface SpokenLanguage {
  name: LocalizedText;
  level: LocalizedText;
  percent: number;
}
