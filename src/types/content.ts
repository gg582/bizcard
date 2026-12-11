export interface Project {
  name: string;
  url: string;
  description: string;
  language?: string;
  stars?: number;
}

export interface ProfileContent {
  github: string;
  name: string;
  role: string;
  location: string;
  company: string;
  email: string;
  skills: string[];
  fallbackProjects: Project[];
}

export interface AboutContent {
  title: string;
  aside: string;
  body: string;
}

export interface InterestsContent {
  title: string;
  items: string[];
}

export interface ContactContent {
  title: string;
  label: string;
  body: string;
}

export interface GithubProfile {
  login: string;
  name: string;
  avatarUrl: string;
  profileUrl: string;
  company: string;
  repositories: Project[];
}

export type GithubStatus = 'loading' | 'live' | 'fallback';
