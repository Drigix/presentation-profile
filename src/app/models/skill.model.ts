export class Skill {
  code?: string;
  label?: string;
  img?: string;
  icon?: string;
  rating?: number;
  techCategory?: string;
}

export class GroupSkill {
  label?: string;
  skills?: Skill[];
}

export type SkillLevel = 'strong' | 'good' | 'basic';

export interface SkillUsage {
  kind: 'work' | 'project' | 'publication' | 'study' | 'course';
  label: string;
  anchor: string;
}
