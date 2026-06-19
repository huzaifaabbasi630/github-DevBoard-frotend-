export interface GithubRepo {
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
}

export interface GithubProfile {
  name: string | null;
  bio: string | null;
  avatar_url: string;
  location: string | null;
  followers: number;
  following: number;
  public_repos: number;
  created_at: string;
  html_url: string;
  login: string; // Add login field to help with contributions/activity queries
}

export interface GithubData {
  profile: GithubProfile;
  repos: GithubRepo[];
  totalStars: number;
  languages: Record<string, number>;
  totalLanguages: number;
  commitsByDay: Record<string, number>;
  commitsByHour: Record<string, number>;
  peakDay: string;
  peakHour: string;
}

export interface ContributionDay {
  contributionCount: number;
  date: string;
  color: string;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface ContributionData {
  totalContributions: number;
  weeks: ContributionWeek[];
}

export interface ActivityItem {
  type: string;
  repoName: string;
  description: string;
  createdAt: string;
}
