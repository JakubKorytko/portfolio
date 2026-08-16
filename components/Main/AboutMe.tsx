"use client";

import Image from "next/image";
import Link from "next/link";
import appData from "@/appData.ts";
import { Fragment, type Ref } from "react";
import useBreakpoint from "@/libs/useBreakpoint.ts";
import { useLocale } from "@/i18n/LocaleProvider";

export default function AboutMe({ ref }: { ref?: Ref<HTMLDivElement> }) {
  const currentBreakpoint = useBreakpoint();
  const { t } = useLocale();

  const transformedText = t.aboutMe.map((text, mainIndex) => {
    const newText = text.split("**").map((part, index) =>
      index % 2 === 1 ? (
        <span key={`${part}-${index}`} className="text-[var(--primary)]">
          {part}
        </span>
      ) : (
        part
      ),
    );

    if (mainIndex === 0) return newText;

    return (
      <Fragment key={`divider-${mainIndex}`}>
        <div className="mx-0 my-4 h-1 w-full" />
        {newText}
      </Fragment>
    );
  });

  const iconBaseSize = ["xl", "2xl"].includes(currentBreakpoint ?? "")
    ? appData.baseIconSize
    : appData.baseMobileIconSize;

  const icons = appData.icons.map(({ name, url, icon, increaseSizeValue }) => (
    <Link key={name} href={url} target="_blank">
      <Image
        src={icon}
        alt={name}
        width={iconBaseSize + (increaseSizeValue || 0)}
        height={iconBaseSize + (increaseSizeValue || 0)}
        style={{ transition: "filter 0.3s" }}
        onMouseOver={(e) =>
          e.currentTarget.style.setProperty("filter", "brightness(5)")
        }
        onMouseOut={(e) => e.currentTarget.style.removeProperty("filter")}
      />
    </Link>
  ));

  return (
    <div className="flex max-w-4xl flex-col items-center gap-4 text-2xl text-white">
      <div
        className="relative origin-left scale-x-0 rounded-4xl border border-[var(--surface-border)] bg-[var(--bg-black-400)] leading-10 text-white shadow-[inset_0_1px_0_rgb(255_171_110_/_8%)]"
        ref={ref}
      >
        <div className="px-16 py-8">
          <div className="text-content opacity-0">{transformedText}</div>
          <div className="pointer-events-none absolute top-0 left-0 h-3/4 w-1/2 rounded-tl-xl border-t-2 border-l-2" />
          <div className="pointer-events-none absolute right-0 bottom-0 h-3/4 w-1/4 rounded-br-xl border-r-2 border-b-2" />
        </div>
      </div>
      <div className="icons flex w-full flex-row items-center justify-center gap-8 pt-4 opacity-0 xl:justify-end xl:gap-4 xl:pt-0 xl:pr-4">
        {icons}
      </div>
    </div>
  );
}
