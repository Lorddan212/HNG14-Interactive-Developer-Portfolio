export type ProjectCategory =
  | 'Automotive'
  | 'Corporate'
  | 'E-commerce'
  | 'Education'
  | 'Weather'
  | 'Analytics'
  | 'Services'
  | 'Security'
  | 'Finance';

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  role: string;
  status: string;
  scope: string[];
  challenge: string;
  approach: string;
  outcome: string;
  technologies: string[];
  category: ProjectCategory;
  featured: boolean;
  accent: string;
  gradient: string;
  metrics: {
    label: string;
    value: string;
  }[];
  liveUrl: string;
  githubUrl: string;
  screenshotUrl?: string;
  imageAlt: string;
}
