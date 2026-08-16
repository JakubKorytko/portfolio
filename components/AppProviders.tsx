"use client";

import { LocaleProvider } from "@/i18n/LocaleProvider";
import LocaleTransition from "@/i18n/LocaleTransition";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { type ReactNode } from "react";

export default function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <LanguageSwitcher />
      <LocaleTransition>{children}</LocaleTransition>
    </LocaleProvider>
  );
}
