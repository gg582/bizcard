import { useEffect, useMemo, useState } from 'react';
import { githubAvatarUrl, githubProfileUrl, profile } from '@/lib/content';
import type { GithubProfile, GithubStatus, Project } from '@/types/content';

type GithubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  company: string | null;
};

type GithubRepository = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
};

const fallbackProfile: GithubProfile = {
  login: profile.github,
  name: profile.name,
  avatarUrl: githubAvatarUrl(profile.github),
  profileUrl: githubProfileUrl(profile.github),
  company: profile.company,
  repositories: profile.fallbackProjects,
};

export function useGithub() {
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<GithubStatus>('loading');
  const [error, setError] = useState('');
  const [liveProfile, setLiveProfile] = useState<GithubProfile | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGithub() {
      setStatus('loading');
      setError('');
      const username = encodeURIComponent(profile.github);

      try {
        const [userResponse, repositoriesResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(`https://api.github.com/users/${username}/repos?type=owner&sort=updated&per_page=12`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
        ]);

        if (!userResponse.ok || !repositoriesResponse.ok) {
          throw new Error('GitHub 공개 API에서 정보를 가져오지 못했습니다.');
        }

        const user = (await userResponse.json()) as GithubUser;
        const repositoryData = (await repositoriesResponse.json()) as GithubRepository[];
        const repositories: Project[] = repositoryData
          .filter((repository) => !repository.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 3)
          .map((repository) => ({
            name: repository.name,
            url: repository.html_url,
            description: repository.description || 'Public GitHub repository.',
            language: repository.language || undefined,
            stars: repository.stargazers_count,
          }));

        setLiveProfile({
          login: user.login,
          name: user.name || user.login,
          avatarUrl: user.avatar_url,
          profileUrl: user.html_url,
          company: user.company || profile.company,
          repositories: repositories.length > 0 ? repositories : profile.fallbackProjects,
        });
        setStatus('live');
      } catch (caughtError) {
        if (controller.signal.aborted) return;
        setLiveProfile(null);
        setStatus('fallback');
        setError(caughtError instanceof Error ? caughtError.message : 'GitHub 연결에 실패했습니다.');
      }
    }

    void loadGithub();
    return () => controller.abort();
  }, [attempt]);

  const value = useMemo(() => liveProfile ?? fallbackProfile, [liveProfile]);
  return { github: value, status, error, retry: () => setAttempt((value) => value + 1) };
}
