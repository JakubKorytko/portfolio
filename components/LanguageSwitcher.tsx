"use client";

import Image from "next/image";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/messages";

const FLAGS: { locale: Locale; src: string; labelKey: "en" | "pl" }[] = [
  { locale: "pl", src: "/images/pl_flag.png", labelKey: "pl" },
  { locale: "en", src: "/images/usa_flag.png", labelKey: "en" },
];

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div className="fixed top-3 right-3 z-50 flex items-center gap-2 sm:top-4 sm:right-4 sm:gap-3">
      {FLAGS.map(({ locale: code, src, labelKey }) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-label={t.language[labelKey]}
            aria-pressed={active}
            className={`rounded-sm p-1 shadow-md transition ${
              active
                ? "scale-110 ring-2 ring-[var(--primary)]"
                : "opacity-70 hover:scale-105 hover:opacity-100"
            }`}
          >
            <Image
              src={src}
              alt={t.language[labelKey]}
              width={40}
              height={40}
              className="h-8 w-8 object-contain sm:h-9 sm:w-9"
            />
          </button>
        );
      })}
    </div>
  );
}
