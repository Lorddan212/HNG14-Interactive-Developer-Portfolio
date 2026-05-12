export interface Skill {
  name: string;
  level: number;
  signal: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  accent: 'electric' | 'violet' | 'neon' | 'gold';
  skills: Skill[];
}
