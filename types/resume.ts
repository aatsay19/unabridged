export interface Bullet {
  id: string;
  text: string;
  tags: string[];
}

export interface Position {
  id: string;
  company: string;
  title: string;
  startDate: string; // "2022-03"
  endDate: string | null; // null = current
  location: string;
  bullets: Bullet[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  url?: string;
  repoUrl?: string;
}
