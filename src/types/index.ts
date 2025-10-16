export interface Project {
  title: string;
  description: string;
  link: string;
  image: string;
  tech: string[];
  category: string;
  achievements?: string[];
}

export interface Skill {
  name: string;
  icon: string;
}