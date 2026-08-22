"use client";

import appData from "@/appData.ts";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Ref } from "react";

export default function Stats({
  gitHubStats,
  ref,
}: {
  gitHubStats: {
    mergedPRs: number;
    totalCommits: number;
  };
  ref?: Ref<HTMLDivElement>;
}) {
  const { t } = useLocale();
  const today = new Date();

  const totalDays = Math.floor(
    (today.getTime() - appData.firstJobDate.getTime()) / (1000 * 60 * 60 * 24),
  );

  const devDays = Math.floor(
    (today.getTime() - appData.firstDevJobDate.getTime()) /
      (1000 * 60 * 60 * 24),
  );

  const nonDevDays = totalDays - devDays;
  const caffeineUnits = devDays * appData.caffeineUnitsPerDevDay;

  return (
    <div
      ref={ref}
      className="flex w-full flex-col justify-between gap-18 rounded-4xl border border-[var(--surface-border)] bg-[var(--bg-black-400)] p-8 opacity-0 shadow-[inset_0_1px_0_rgb(255_171_110_/_8%)] xl:w-auto xl:flex-row"
    >
      <div className="flex flex-col gap-4">
        <span className="border-b-1 border-white pb-3 text-white">
          {t.stats.mergedPRs}
        </span>
        <span className="counter text-2xl" data-value={gitHubStats.mergedPRs}>
          0
        </span>
      </div>
      <div className="flex flex-col gap-4">
        <span className="border-b-1 border-white pb-3 text-white">
          {t.stats.totalCommits}
        </span>
        <span
          className="counter text-2xl"
          data-value={gitHubStats.totalCommits}
        >
          0
        </span>
      </div>
      <div className="flex flex-col gap-4">
        <span className="border-b-1 border-white pb-3 text-white">
          {t.stats.commercialExperience}
        </span>
        <div className="flex flex-col gap-2">
          <span className="text-2xl">
            <span className="counter" data-value={totalDays}>
              0
            </span>
            &nbsp;{t.stats.daysInIndustry}
          </span>
          <span className="text-2xl">
            <span className="counter" data-value={devDays}>
              0
            </span>
            &nbsp;{t.stats.daysAsDeveloper}
          </span>
          <span className="text-2xl">
            <span className="counter" data-value={nonDevDays}>
              0
            </span>
            &nbsp;{t.stats.daysNonDev}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <span className="border-b-1 border-white pb-3 text-white">
          {t.stats.caffeineUnitsConsumed}
        </span>
        <span className="counter text-2xl" data-value={caffeineUnits}>
          0
        </span>
      </div>
    </div>
  );
}
