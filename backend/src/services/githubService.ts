import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

export interface GitHubProfileSummary {
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  top_repos: Array<{
    name: string;
    description: string | null;
    language: string | null;
    stars: number;
    url: string;
  }>;
}

export async function fetchGitHubProfile(username: string): Promise<GitHubProfileSummary> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'ProofHire-AI',
  };
  if (env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  }

  const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
    headers,
  });

  if (userRes.status === 404) {
    throw new AppError(`GitHub user "${username}" not found`, 404, 'GITHUB_USER_NOT_FOUND');
  }
  if (!userRes.ok) {
    throw new AppError(`GitHub API error (${userRes.status})`, 502, 'GITHUB_API_ERROR');
  }

  const userData = (await userRes.json()) as any;

  const reposRes = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=10`,
    { headers }
  );
  const reposData = reposRes.ok ? ((await reposRes.json()) as any[]) : [];

  const topRepos = reposData
    .filter((r) => !r.fork)
    .slice(0, 6)
    .map((r) => ({
      name: r.name,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count ?? 0,
      url: r.html_url,
    }));

  return {
    full_name: userData.name || username,
    avatar_url: userData.avatar_url || null,
    bio: userData.bio || null,
    public_repos: userData.public_repos ?? 0,
    followers: userData.followers ?? 0,
    top_repos: topRepos,
  };
}
