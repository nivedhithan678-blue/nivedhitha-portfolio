/**
 * Shared TypeScript Types for the Portfolio Frontend
 */

export type ProjectCategory =
  | 'Python & Data Science'
  | 'Algorithms & Problem Solving'
  | 'Programming Practice'
  | 'Artificial Intelligence';

export interface RepositoryLink {
  name: string;
  url: string;
}

export interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  techStack: string[];
  highlights: string[];
  repositories?: RepositoryLink[];
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
  year: string;
  featured: boolean;
}

export interface ProjectsApiResponse {
  projects: ProjectItem[];
  source: 'mongodb' | 'starter-template';
  databaseConnected: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactApiResponse {
  success: boolean;
  emailSent?: boolean;
  message?: string;
  error?: string;
  fieldErrors?: Partial<Record<keyof ContactFormData, string>>;
  data?: {
    id: string;
    createdAt: string;
  };
}

export interface SkillItem {
  id: string;
  name: string;
  focus: string;
  summary: string;
  topics: string[];
}

export interface HackathonAchievement {
  id: string;
  title: string;
  recognition: string;
  track?: string;
  organizer: string;
  description?: string;
  linkedinUrl: string;
  certificateUrl: string;
  previewUrl?: string;
  previewType?: 'image' | 'pdf';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  certificateUrl: string;
  linkedinUrl: string;
  previewUrl?: string;
  previewType?: 'image' | 'pdf';
}
