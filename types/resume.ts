export interface Bullet {
  id: string;
  text: string;
  tags: string[];
}

export type LocationType = "On-Site" | "Hybrid" | "Remote";

export type EmploymentType =
  | "Full-time"
  | "Part-time"
  | "Self-employed"
  | "Freelance"
  | "Contract"
  | "Internship"
  | "Apprenticeship"
  | "Seasonal";

export interface Position {
  id: string;
  company: string;
  title: string;
  startDate: string; // "2022-03"
  endDate: string | null; // null = current
  location: string;
  locationType: LocationType;
  employmentType: EmploymentType;
  skills: string[];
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
