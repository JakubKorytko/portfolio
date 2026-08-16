import { useEffect, useState } from "react";
import type { GitHubStats } from "@/libs/githubStats.types";

const STORAGE_KEY = "portfolio-github-stats";

type CachedGitHubStats = GitHubStats & {
  fetchedAt: string;
};

const EMPTY_STATS: GitHubStats = {
  mergedPRs: 0,
  totalCommits: 0,
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function readLocalCache(): CachedGitHubStats | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CachedGitHubStats;
  } catch {
    return null;
  }
}

function writeLocalCache(stats: GitHubStats) {
  if (typeof window === "undefined") return;

  const payload: CachedGitHubStats = {
    ...stats,
    fetchedAt: todayKey(),
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

async function fetchGitHubStats(): Promise<GitHubStats> {
  const response = await fetch("/api/github-stats");

  if (!response.ok) {
    throw new Error("Failed to fetch GitHub stats");
  }

  return response.json();
}

const useGitHubStats = () => {
  const [gitHubStats, setGitHubStats] = useState<GitHubStats>(EMPTY_STATS);

  useEffect(() => {
    const localCache = readLocalCache();
    if (localCache?.fetchedAt === todayKey()) {
      setGitHubStats({
        mergedPRs: localCache.mergedPRs,
        totalCommits: localCache.totalCommits,
      });
      return;
    }

    fetchGitHubStats()
      .then((stats) => {
        setGitHubStats(stats);
        writeLocalCache(stats);
      })
      .catch((error) => {
        console.error("Error fetching GitHub stats:", error);

        if (localCache) {
          setGitHubStats({
            mergedPRs: localCache.mergedPRs,
            totalCommits: localCache.totalCommits,
          });
        }
      });
  }, []);

  return gitHubStats;
};

export default useGitHubStats;
