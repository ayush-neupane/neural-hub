export interface Project {
  id: string;
  title: string;
  stack: string[];
  accent: string;
  summary: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  level: number;
  color: string;
  blurb: string;
}
