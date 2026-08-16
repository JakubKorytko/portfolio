import { getGitHubStats } from "@/libs/githubStats.server";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const stats = await getGitHubStats();

  return NextResponse.json(stats, {
    headers: {
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
