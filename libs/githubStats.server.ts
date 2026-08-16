import appData from "@/appData.ts";
import type { GitHubStats } from "@/libs/githubStats.types";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

type CachedGitHubStats = GitHubStats & {
  fetchedAt: string;
};

const CACHE_DIR = path.join(process.cwd(), ".data");
const CACHE_FILE = path.join(CACHE_DIR, "github-stats.json");

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function githubHeaders(accept: string) {
  return {
    Accept: accept,
    ...(process.env.GITHUB_TOKEN
      ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
      : {}),
  };
}

async function readCache(): Promise<CachedGitHubStats | null> {
  try {
    const raw = await readFile(CACHE_FILE, "utf8");
    return JSON.parse(raw) as CachedGitHubStats;
  } catch {
    return null;
  }
}

async function writeCache(stats: GitHubStats) {
  await mkdir(CACHE_DIR, { recursive: true });
  const payload: CachedGitHubStats = {
    ...stats,
    fetchedAt: todayKey(),
  };
  await writeFile(CACHE_FILE, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
}

async function fetchFromGitHub(): Promise<GitHubStats> {
  const [mergedPRsResponse, totalCommitsResponse] = await Promise.all([
    fetch(appData.githubSearchURLs.mergedPRs, {
      headers: githubHeaders("application/vnd.github+json"),
    }),
    fetch(appData.githubSearchURLs.totalCommits, {
      headers: githubHeaders("application/vnd.github+json"),
    }),
  ]);

  if (!mergedPRsResponse.ok || !totalCommitsResponse.ok) {
    throw new Error("Failed to fetch GitHub stats");
  }

  const [mergedPRsData, totalCommitsData] = await Promise.all([
    mergedPRsResponse.json(),
    totalCommitsResponse.json(),
  ]);

  return {
    mergedPRs: mergedPRsData.total_count ?? 0,
    totalCommits: totalCommitsData.total_count ?? 0,
  };
}

export async function getGitHubStats(): Promise<GitHubStats> {
  const cached = await readCache();

  if (cached?.fetchedAt === todayKey()) {
    return {
      mergedPRs: cached.mergedPRs,
      totalCommits: cached.totalCommits,
    };
  }

  try {
    const stats = await fetchFromGitHub();
    await writeCache(stats);
    return stats;
  } catch (error) {
    console.error("Error fetching GitHub stats:", error);

    if (cached) {
      return {
        mergedPRs: cached.mergedPRs,
        totalCommits: cached.totalCommits,
      };
    }

    return { mergedPRs: 0, totalCommits: 0 };
  }
}
