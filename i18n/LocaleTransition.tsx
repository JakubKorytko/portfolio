"use client";

import { useLocale } from "./LocaleProvider";
import type { ReactNode } from "react";

export default function LocaleTransition({ children }: { children: ReactNode }) {
  const { localePhase } = useLocale();

  return (
    <div className="locale-transition" data-locale-phase={localePhase}>
      {children}
    </div>
  );
}
