"use client";

import { LocaleProvider } from "@/i18n/LocaleProvider";
import LocaleTransition from "@/i18n/LocaleTransition";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { configureGsap } from "@/libs/gsapConfig";
import { useEffect, type ReactNode } from "react";

export default function AppProviders({ children }: { children: ReactNode }) {
  useEffect(() => {
    configureGsap();
  }, []);

  return (
    <LocaleProvider>
      <LanguageSwitcher />
      <LocaleTransition>{children}</LocaleTransition>
    </LocaleProvider>
  );
}
